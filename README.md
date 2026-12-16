# Amrita Sinha — Portfolio

A personal portfolio built with Django, HTML, CSS, and vanilla JavaScript. It showcases experience, skills, projects, education, and contact links, with a downloadable resume.

**Live site:** [amrita-portfolio.amrittasinha45.workers.dev](https://amrita-portfolio.amrittasinha45.workers.dev/)

## Run locally

Requirements: Python 3.10+ and pip.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py runserver
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser.

## Project structure

- `portfolio/data.py` — portfolio content
- `templates/portfolio/` — Django page template
- `static/portfolio/` — styles, JavaScript, resume, and education logos
- `logo/` — source resume and logo files

Cloudflare serves a static export, so Django is only needed during the build—not at runtime.

## Cloudflare deployment

Cloudflare automatically deploys pushes to `main`. `scripts/build_static.py` renders the Django template to `dist/index.html` and copies the assets to `dist/static`. Wrangler deploys the `dist/` directory using `wrangler.jsonc`.
