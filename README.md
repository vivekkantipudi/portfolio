# K Vivek Vardhan – Developer Portfolio

> A world-class, modern developer portfolio built with **Python Flask**, Vanilla CSS (glassmorphism/neon), and Vanilla JS. Designed to impress technical recruiters at top companies like Amazon, Microsoft, and Google.

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip

### Installation

```bash
# 1. Clone / navigate to project
cd portfolio

# 2. Create virtual environment
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Add your resume (optional)
# Place your resume PDF at: static/assets/resume.pdf

# 5. Run the development server
python app.py
```

Open **http://localhost:5000** in your browser.

---

## 📁 Project Structure

```
portfolio/
├── app.py                   # Flask application entry point
├── requirements.txt         # Python dependencies
├── README.md
├── templates/
│   ├── base.html            # Base layout (navbar, footer, CDN scripts)
│   └── index.html           # Main portfolio page (all 10 sections)
└── static/
    ├── css/
    │   └── style.css        # Full design system (dark theme, glassmorphism, neon)
    ├── js/
    │   └── main.js          # Interactivity (typing, particles, counters, etc.)
    └── assets/
        └── resume.pdf       # Your resume (place here for download button)
```

---

## 🎨 Design Features

| Feature | Technology |
|---|---|
| Dark neon theme | Custom CSS variables |
| Glassmorphism cards | CSS backdrop-filter |
| Particle background | Particles.js (CDN) |
| Typing animation | Typed.js (CDN) |
| Scroll animations | AOS.js (CDN) |
| Coding stats chart | Chart.js (CDN) |
| Icons | Font Awesome 6 (CDN) |
| Fonts | Inter + Space Grotesk (Google Fonts) |

---

## 📄 Sections

1. **Hero** – Animated intro with typing effect, particle background, CTA buttons
2. **About** – Professional summary + animated stat counters
3. **Skills** – Cloud / DevOps / Programming / Core CS skill cards
4. **Experience** – Timeline for Technical Hub internship
5. **Projects** – HireFusion AI platform feature showcase
6. **Certifications** – AWS, RHCSA, Oracle, Python, HTML/CSS
7. **Coding Profiles** – LeetCode, GFG, HackerRank, CodeChef stats
8. **Education** – Aditya College + Narayana Junior College timeline
9. **Contact** – Glassmorphism form with Flask API
10. **Footer** – Quick links, social icons

---

## 🌐 Deployment

### Render / Railway / Heroku

Add a `Procfile`:
```
web: gunicorn app:app
```

Install gunicorn:
```bash
pip install gunicorn
pip freeze > requirements.txt
```

### AWS (EC2 + Nginx)
1. Deploy to EC2 instance
2. Configure Nginx as reverse proxy
3. Use Gunicorn as WSGI server
4. Set up SSL with Certbot

---

## 📬 Contact API

The `/api/contact` endpoint receives `POST` requests with JSON:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello!"
}
```

To add real email delivery, integrate with:
- **AWS SES** (recommended for AWS setup)
- **SendGrid**
- **SMTP** via Python's `smtplib`

---

## 👨‍💻 Author

**K Vivek Vardhan**
- 📧 [vivekkantipudi09@gmail.com](mailto:vivekkantipudi09@gmail.com)
- 💼 [LinkedIn](https://linkedin.com/in/vivek-vardhan-k-710b61290)
- 🐙 [GitHub](https://github.com/vivekkantipudi)
