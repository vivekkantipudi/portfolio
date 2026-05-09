"""
K Vivek Vardhan – Developer Portfolio
Flask Backend Server
"""

from flask import Flask, render_template, send_from_directory, jsonify, request
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# ── Load .env file if present (optional convenience) ────────────
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass  # python-dotenv not installed; use system env vars directly

app = Flask(__name__)

# ── Gmail SMTP config (set these as environment variables) ───────
GMAIL_USER     = os.environ.get('GMAIL_USER', '')      # your Gmail address
GMAIL_APP_PASS = os.environ.get('GMAIL_APP_PASS', '')  # Gmail App Password
NOTIFY_EMAIL   = os.environ.get('NOTIFY_EMAIL', GMAIL_USER)  # where to receive msgs


def send_email(sender_name: str, sender_email: str, message: str) -> bool:
    """Send a contact form email via Gmail SMTP. Returns True on success."""
    if not GMAIL_USER or not GMAIL_APP_PASS:
        print("[WARNING] GMAIL_USER / GMAIL_APP_PASS env vars not set - email not sent.")
        return False

    msg = MIMEMultipart('alternative')
    msg['Subject'] = f"[Portfolio] New message from {sender_name}"
    msg['From']    = GMAIL_USER
    msg['To']      = NOTIFY_EMAIL
    msg['Reply-To'] = sender_email

    html_body = f"""
    <div style="font-family:sans-serif;max-width:560px;margin:auto;background:#0f172a;
                color:#f1f5f9;border-radius:12px;overflow:hidden;">
      <div style="background:linear-gradient(135deg,#00d4ff,#7c3aed);padding:20px 28px;">
        <h2 style="margin:0;color:#fff;">📬 New Portfolio Message</h2>
      </div>
      <div style="padding:28px;">
        <p><strong style="color:#00d4ff;">Name:</strong> {sender_name}</p>
        <p><strong style="color:#00d4ff;">Email:</strong>
           <a href="mailto:{sender_email}" style="color:#94a3b8;">{sender_email}</a></p>
        <hr style="border-color:#1e293b;margin:16px 0;">
        <p><strong style="color:#00d4ff;">Message:</strong></p>
        <p style="color:#cbd5e1;white-space:pre-wrap;">{message}</p>
      </div>
      <div style="padding:16px 28px;background:#030712;font-size:12px;color:#475569;">
        Sent from your portfolio contact form at vivekkantipudi.dev
      </div>
    </div>
    """

    msg.attach(MIMEText(html_body, 'html'))

    with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
        server.login(GMAIL_USER, GMAIL_APP_PASS)
        server.sendmail(GMAIL_USER, NOTIFY_EMAIL, msg.as_string())

    return True


@app.route('/')
def index():
    """Serve the main portfolio page."""
    return render_template('index.html')


@app.route('/download-resume')
def download_resume():
    """Allow visitors to download the resume PDF."""
    assets_dir = os.path.join(app.root_path, 'static', 'assets')
    try:
        return send_from_directory(
            assets_dir,
            'resume.pdf',
            as_attachment=True,
            download_name='KVivekVardhan_Resume.pdf'
        )
    except FileNotFoundError:
        return (
            "<h3 style='font-family:sans-serif;padding:2rem;color:#00d4ff;background:#030712;'>"
            "Resume PDF not found. Please place <code>resume.pdf</code> "
            "in <code>static/assets/</code> directory.</h3>",
            404
        )


@app.route('/api/contact', methods=['POST'])
def contact():
    """Handle contact form submissions and send email notification."""
    data = request.get_json(silent=True) or {}
    name    = data.get('name', '').strip()
    email   = data.get('email', '').strip()
    message = data.get('message', '').strip()

    if not name or not email or not message:
        return jsonify({'success': False, 'message': 'All fields are required.'}), 400

    print(f"\n[Contact] From {name} <{email}>:\n{message}\n")

    try:
        send_email(name, email, message)
    except Exception as exc:
        print(f"[ERROR] Email send failed: {exc}")
        # Still return success to visitor; log error server-side
        return jsonify({
            'success': True,
            'message': f"Thanks {name}! Message received. I'll get back to you soon."
        })

    return jsonify({
        'success': True,
        'message': f"Thanks {name}! Your message has been sent. I'll respond within 24 hours."
    })


if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')

