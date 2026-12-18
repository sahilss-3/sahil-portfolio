# Sahil Shinde | Personal Portfolio

Personal developer portfolio built to showcase my software projects, academic background, technical skills, and verified credentials.

## Technologies Used

- React 19 & Vite 6
- CSS3 (custom design tokens, responsive layout)
- Lucide React
- Python & FastAPI (contact form API and SMTP email delivery)

## Key Sections & Features

- **Home**: Editorial introduction, original portrait, academic summary cards, and highlighted work.
- **About & Education**: Academic record at MIT ADT University, Pune (B.Tech CSE, CGPA 8.81) and core coursework.
- **Skills**: Categorized programming, web, backend, database, tooling, and design capabilities.
- **Featured Projects**: Filterable showcase for **AWSense**, **CareerOS**, **SkillVerify**, and **TechSaathi** (concept case study with wireframes, UI screens, and video), with interactive detail modals.
- **Certifications & Achievements**: Interactive credential previews, verification links, and Smart India Hackathon participation.
- **Contact & Resume**: Direct PDF resume download and validated contact form backed by `/api/contact`.

## Local Installation & Run

```bash
npm install
npm run dev
```

To enable the contact API locally, configure environment variables from `.env.example` into `.env`, install Python dependencies, and start FastAPI:

```bash
pip install -r requirements.txt
uvicorn api.index:app --host 127.0.0.1 --port 8000
```

Production build:

```bash
npm run build
```

## Links

- GitHub: https://github.com/sahilss-3
- LinkedIn: https://www.linkedin.com/in/sahilsunilshinde/
