from datetime import datetime, timezone
from email.message import EmailMessage
import json
import logging
import os
from pathlib import Path
import re
import smtplib
import ssl
import urllib.error
import urllib.request
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")
logger = logging.getLogger("portfolio.contact")

EMAIL_REGEX = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
DEFAULT_RECIPIENT = "sahilshinde352007@gmail.com"
DEFAULT_RESEND_FROM = "Portfolio Contact <onboarding@resend.dev>"


def load_local_env() -> None:
    """Load key=value pairs from root .env locally without overriding existing env vars."""
    if not ENV_PATH.exists():
        return
    for raw_line in ENV_PATH.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = val


load_local_env()


def _clean_env(name: str, default: str = "") -> str:
    raw = os.environ.get(name)
    if raw is None:
        return default
    cleaned = raw.strip().strip('"').strip("'")
    return cleaned if cleaned else default


def _normalize_host(raw_host: str) -> str:
    host = raw_host.strip()
    for prefix in ("https://", "http://", "smtps://", "smtp://"):
        if host.lower().startswith(prefix):
            host = host[len(prefix) :]
    return host.split("/", 1)[0].strip()


def _normalize_password(host: str, password: str) -> str:
    # Google displays 16-char App Passwords with 3 spaces ("xxxx xxxx xxxx xxxx").
    if "gmail.com" in host.lower():
        compact = password.replace(" ", "")
        if len(compact) == 16 and password.count(" ") == 3:
            return compact
    return password


def _normalize_resend_key(raw_key: str) -> str:
    key = raw_key.strip()
    if key.lower().startswith("bearer "):
        key = key[7:].strip()
    if key == "re_xxxxxxxxxxxxxxxxx":
        return ""
    return key


def _sanitize_error_text(raw_text: str) -> str:
    """Redact potential API keys, emails, or control characters from diagnostic messages."""
    text = " ".join((raw_text or "").splitlines()).strip()
    text = re.sub(r"re_[A-Za-z0-9_]+", "[REDACTED_KEY]", text)
    text = re.sub(r"Bearer\s+\S+", "Bearer [REDACTED]", text, flags=re.IGNORECASE)
    text = re.sub(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", "[REDACTED_EMAIL]", text)
    return text[:180]


def get_delivery_config() -> dict:
    host = _normalize_host(_clean_env("SMTP_HOST"))
    port_raw = _clean_env("SMTP_PORT", "587")
    user = _clean_env("SMTP_USER")
    raw_password = _clean_env("SMTP_PASSWORD")
    password = _normalize_password(host, raw_password)
    recipient = _clean_env("CONTACT_RECIPIENT_EMAIL", DEFAULT_RECIPIENT)
    resend_api_key = _normalize_resend_key(_clean_env("RESEND_API_KEY"))
    resend_from = _clean_env("RESEND_FROM_EMAIL", DEFAULT_RESEND_FROM)

    try:
        port = int(port_raw)
    except ValueError:
        port = 587

    missing = []
    if not host:
        missing.append("SMTP_HOST")
    if not user:
        missing.append("SMTP_USER")
    if not password or password == "your-app-password-here":
        missing.append("SMTP_PASSWORD")
    if not recipient:
        missing.append("CONTACT_RECIPIENT_EMAIL")

    smtp_configured = len(missing) == 0
    resend_configured = bool(resend_api_key and recipient)

    return {
        "configured": smtp_configured or resend_configured,
        "smtp_configured": smtp_configured,
        "resend_configured": resend_configured,
        "missing": [] if resend_configured else missing,
        "host": host,
        "port": port,
        "user": user,
        "password": password,
        "recipient": recipient,
        "resend_api_key": resend_api_key,
        "resend_from": resend_from,
    }


class DeliveryStageError(Exception):
    """Carries a safe delivery stage label and HTTP status without exposing secrets or PII."""

    def __init__(
        self,
        stage: str,
        public_message: str,
        error_type: str,
        code: int | None = None,
        http_status: int = status.HTTP_502_BAD_GATEWAY,
        safe_detail: str = "",
    ):
        super().__init__(public_message)
        self.stage = stage
        self.public_message = public_message
        self.error_type = error_type
        self.code = code
        self.http_status = http_status
        self.safe_detail = safe_detail


def _parse_resend_error(exc: urllib.error.HTTPError) -> tuple[str, str]:
    """Extract safe error name and sanitized message from a Resend HTTPError body."""
    try:
        raw_body = exc.read().decode("utf-8", errors="ignore")
    except Exception:
        return ("", "")

    try:
        parsed = json.loads(raw_body)
        if isinstance(parsed, dict):
            err_name = _sanitize_error_text(str(parsed.get("name", "")))
            err_msg = _sanitize_error_text(str(parsed.get("message", "")))
            return (err_name, err_msg)
    except Exception:
        pass

    return ("", _sanitize_error_text(raw_body))


def send_via_resend(payload: "ContactRequest", cfg: dict) -> None:
    """Deliver contact email over HTTPS via Resend API."""
    stage = "resend_prepare"
    try:
        safe_subject = " ".join(payload.subject.splitlines()).strip()
        body = json.dumps(
            {
                "from": cfg["resend_from"],
                "to": [cfg["recipient"]],
                "reply_to": payload.email,
                "subject": f"[Portfolio Contact] {safe_subject}",
                "text": (
                    f"New message from your developer portfolio\n\n"
                    f"Name: {payload.name}\n"
                    f"Email: {payload.email}\n"
                    f"Subject: {safe_subject}\n\n"
                    f"Message:\n{payload.message}\n"
                ),
            }
        ).encode("utf-8")

        stage = "resend_request"
        req = urllib.request.Request(
            "https://api.resend.com/emails",
            data=body,
            method="POST",
            headers={
                "Authorization": f"Bearer {cfg['resend_api_key']}",
                "Content-Type": "application/json",
                "Accept": "application/json",
                # Custom User-Agent prevents Cloudflare WAF error 1010 on Python-urllib.
                "User-Agent": "sahil-portfolio/1.0",
            },
        )
        tls_context = ssl.create_default_context()
        with urllib.request.urlopen(req, timeout=12, context=tls_context) as resp:
            stage = "resend_response"
            if resp.status >= 400:
                raise DeliveryStageError(
                    stage=stage,
                    public_message=f"Resend API returned unexpected status HTTP {resp.status}.",
                    error_type="HTTPError",
                    code=resp.status,
                )
    except DeliveryStageError:
        raise
    except urllib.error.HTTPError as exc:
        err_name, err_msg = _parse_resend_error(exc)
        detail_suffix = f": {err_msg}" if err_msg else ""
        http_status = 422 if exc.code in (400, 422) else status.HTTP_502_BAD_GATEWAY
        raise DeliveryStageError(
            stage="resend_http",
            public_message=f"Resend rejected the request (HTTP {exc.code}){detail_suffix}",
            error_type=err_name or type(exc).__name__,
            code=exc.code,
            http_status=http_status,
            safe_detail=err_msg,
        ) from exc
    except (urllib.error.URLError, ssl.SSLError, TimeoutError, OSError) as exc:
        raise DeliveryStageError(
            stage=stage,
            public_message="Network or TLS error while contacting the Resend API.",
            error_type=type(exc).__name__,
            safe_detail=_sanitize_error_text(str(getattr(exc, "reason", exc))),
        ) from exc
    except Exception as exc:
        raise DeliveryStageError(
            stage=stage,
            public_message="Unexpected error while preparing or sending via Resend.",
            error_type=type(exc).__name__,
        ) from exc


def send_contact_email(payload: "ContactRequest", cfg: dict) -> None:
    """Send contact inquiry via SMTP using server environment credentials."""
    stage = "smtp_build_message"
    try:
        safe_subject = " ".join(payload.subject.splitlines()).strip()
        msg = EmailMessage()
        msg["Subject"] = f"[Portfolio Contact] {safe_subject}"
        msg["From"] = cfg["user"]
        msg["To"] = cfg["recipient"]
        msg["Reply-To"] = payload.email
        msg.set_content(
            f"New message from your developer portfolio\n\n"
            f"Name: {payload.name}\n"
            f"Email: {payload.email}\n"
            f"Subject: {safe_subject}\n\n"
            f"Message:\n{payload.message}\n",
            charset="utf-8",
        )

        tls_context = ssl.create_default_context()

        if cfg["port"] == 465:
            stage = "smtp_ssl_connect"
            with smtplib.SMTP_SSL(cfg["host"], cfg["port"], timeout=12, context=tls_context) as server:
                stage = "smtp_auth"
                server.login(cfg["user"], cfg["password"])
                stage = "smtp_send"
                server.send_message(msg)
        else:
            stage = "smtp_connect"
            with smtplib.SMTP(cfg["host"], cfg["port"], timeout=12) as server:
                stage = "smtp_ehlo"
                server.ehlo()
                stage = "smtp_starttls"
                server.starttls(context=tls_context)
                server.ehlo()
                stage = "smtp_auth"
                server.login(cfg["user"], cfg["password"])
                stage = "smtp_send"
                server.send_message(msg)
    except smtplib.SMTPAuthenticationError as exc:
        raise DeliveryStageError(
            stage="smtp_auth",
            public_message=(
                "SMTP authentication failed. Verify SMTP_USER and use a valid 16-character "
                "App Password (without spaces) for SMTP_PASSWORD."
            ),
            error_type=type(exc).__name__,
            code=getattr(exc, "smtp_code", None),
        ) from exc
    except (smtplib.SMTPConnectError, ConnectionRefusedError, TimeoutError, OSError) as exc:
        raise DeliveryStageError(
            stage=stage,
            public_message=(
                "Could not connect to the SMTP server from the serverless environment. "
                "Verify SMTP_HOST/SMTP_PORT (try port 465) or configure RESEND_API_KEY."
            ),
            error_type=type(exc).__name__,
            code=getattr(exc, "smtp_code", None),
        ) from exc
    except ssl.SSLError as exc:
        raise DeliveryStageError(
            stage=stage,
            public_message="TLS/SSL handshake with the SMTP server failed. Verify SMTP_PORT (587 or 465).",
            error_type=type(exc).__name__,
        ) from exc
    except smtplib.SMTPException as exc:
        raise DeliveryStageError(
            stage=stage,
            public_message="The SMTP server rejected the message. Please check sender and recipient settings.",
            error_type=type(exc).__name__,
            code=getattr(exc, "smtp_code", None),
        ) from exc
    except Exception as exc:
        raise DeliveryStageError(
            stage=stage,
            public_message="Unexpected error during email preparation or delivery.",
            error_type=type(exc).__name__,
        ) from exc


def _allowed_origins() -> list[str]:
    origins = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ]
    for env_key in ("VERCEL_URL", "VERCEL_BRANCH_URL", "VERCEL_PROJECT_PRODUCTION_URL"):
        val = os.environ.get(env_key, "").strip()
        if val:
            url = val if val.startswith("http") else f"https://{val}"
            if url not in origins:
                origins.append(url)
    return origins


app = FastAPI(
    title="Sahil Shinde Portfolio Contact API",
    description="Serverless-ready FastAPI endpoint for contact form validation and email delivery.",
    version="1.4.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_allowed_origins(),
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., max_length=150)
    subject: str = Field(..., min_length=2, max_length=150)
    message: str = Field(..., min_length=10, max_length=2000)

    @field_validator("name", "subject", "message", mode="before")
    @classmethod
    def strip_text(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError("Must be a text value.")
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty or whitespace only.")
        return cleaned

    @field_validator("email", mode="before")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError("Email must be a text value.")
        cleaned = value.strip().lower()
        if not EMAIL_REGEX.match(cleaned):
            raise ValueError("Please enter a valid email address.")
        return cleaned


class ContactResponse(BaseModel):
    status: str
    message: str
    received_at: str


@app.get("/api/health")
def health_check():
    """Report API availability and non-secret delivery configuration status."""
    cfg = get_delivery_config()
    logger.info(
        "health_check smtp_configured=%s resend_configured=%s smtp_port=%s",
        cfg["smtp_configured"],
        cfg["resend_configured"],
        cfg["port"],
    )
    return {
        "status": "ok",
        "email_delivery_configured": cfg["configured"],
        "smtp_configured": cfg["smtp_configured"],
        "resend_configured": cfg["resend_configured"],
        "missing_env_vars": cfg["missing"],
    }


@app.post("/api/contact", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
def submit_contact(payload: ContactRequest):
    """Validate contact inquiry and deliver via Resend HTTPS API or SMTP."""
    cfg = get_delivery_config()
    logger.info(
        "contact_submit_start smtp_configured=%s resend_configured=%s smtp_port=%s",
        cfg["smtp_configured"],
        cfg["resend_configured"],
        cfg["port"],
    )

    if not cfg["configured"]:
        missing_str = ", ".join(cfg["missing"])
        logger.warning("contact_submit_unconfigured missing_count=%d", len(cfg["missing"]))
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                f"Email delivery is not configured on the server. "
                f"Set {missing_str} (or RESEND_API_KEY) in .env or Vercel environment variables."
            ),
        )

    try:
        if cfg["resend_configured"]:
            send_via_resend(payload, cfg)
            logger.info("contact_submit_delivered transport=resend")
        else:
            send_contact_email(payload, cfg)
            logger.info("contact_submit_delivered transport=smtp port=%s", cfg["port"])
    except DeliveryStageError as exc:
        logger.error(
            "contact_submit_failed stage=%s http_status=%s error_type=%s code=%s detail=%s",
            exc.stage,
            exc.http_status,
            exc.error_type,
            exc.code,
            exc.safe_detail or "-",
        )
        raise HTTPException(
            status_code=exc.http_status,
            detail=exc.public_message,
        ) from exc

    return ContactResponse(
        status="success",
        message="Your message has been sent to Sahil's email inbox. Thank you for reaching out!",
        received_at=datetime.now(timezone.utc).isoformat(),
    )
