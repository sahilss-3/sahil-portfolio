from datetime import datetime, timezone
from email.message import EmailMessage
import os
from pathlib import Path
import re
import smtplib
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

EMAIL_REGEX = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
ENV_PATH = Path(__file__).resolve().parent.parent / ".env"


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


def get_smtp_config() -> dict:
    host = os.environ.get("SMTP_HOST", "").strip()
    port_raw = os.environ.get("SMTP_PORT", "587").strip()
    user = os.environ.get("SMTP_USER", "").strip()
    password = os.environ.get("SMTP_PASSWORD", "").strip()
    recipient = os.environ.get("CONTACT_RECIPIENT_EMAIL", "sahilshinde352007@gmail.com").strip()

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

    return {
        "configured": len(missing) == 0,
        "missing": missing,
        "host": host,
        "port": port,
        "user": user,
        "password": password,
        "recipient": recipient,
    }


def send_contact_email(payload: "ContactRequest", cfg: dict) -> None:
    """Send contact inquiry via SMTP using server environment credentials."""
    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio Contact] {payload.subject}"
    msg["From"] = cfg["user"]
    msg["To"] = cfg["recipient"]
    msg["Reply-To"] = payload.email
    msg.set_content(
        f"New message from your developer portfolio\n\n"
        f"Name: {payload.name}\n"
        f"Email: {payload.email}\n"
        f"Subject: {payload.subject}\n\n"
        f"Message:\n{payload.message}\n"
    )

    if cfg["port"] == 465:
        with smtplib.SMTP_SSL(cfg["host"], cfg["port"], timeout=15) as server:
            server.login(cfg["user"], cfg["password"])
            server.send_message(msg)
    else:
        with smtplib.SMTP(cfg["host"], cfg["port"], timeout=15) as server:
            server.ehlo()
            server.starttls()
            server.ehlo()
            server.login(cfg["user"], cfg["password"])
            server.send_message(msg)


app = FastAPI(
    title="Sahil Shinde Portfolio Contact API",
    description="Serverless-ready FastAPI endpoint for contact form validation and SMTP delivery.",
    version="1.2.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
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
    """Report API availability and SMTP configuration status."""
    cfg = get_smtp_config()
    return {
        "status": "ok",
        "email_delivery_configured": cfg["configured"],
        "missing_env_vars": cfg["missing"],
    }


@app.post("/api/contact", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
def submit_contact(payload: ContactRequest):
    """Validate contact inquiry and deliver via configured SMTP credentials."""
    cfg = get_smtp_config()
    if not cfg["configured"]:
        missing_str = ", ".join(cfg["missing"])
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                f"Email delivery is not configured on the server. "
                f"Set {missing_str} in .env (see .env.example) or Vercel environment variables."
            ),
        )

    try:
        send_contact_email(payload, cfg)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to deliver email through SMTP right now. Please verify SMTP credentials or email Sahil directly.",
        ) from exc

    return ContactResponse(
        status="success",
        message="Your message has been sent to Sahil's email inbox. Thank you for reaching out!",
        received_at=datetime.now(timezone.utc).isoformat(),
    )
