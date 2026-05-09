import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

load_dotenv()

GMAIL_USER = os.environ.get('GMAIL_USER', '')
GMAIL_APP_PASS = os.environ.get('GMAIL_APP_PASS', '')
NOTIFY_EMAIL = os.environ.get('NOTIFY_EMAIL', GMAIL_USER)

print(f"GMAIL_USER: {GMAIL_USER}")
print(f"GMAIL_APP_PASS length: {len(GMAIL_APP_PASS) if GMAIL_APP_PASS else 0}")
print(f"NOTIFY_EMAIL: {NOTIFY_EMAIL}")

if not GMAIL_USER or not GMAIL_APP_PASS:
    print("ERROR: Credentials not found in .env")
    exit(1)

try:
    print("Connecting to smtp.gmail.com...")
    with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
        # Enable debug output to see SMTP communication
        server.set_debuglevel(1)
        print("Logging in...")
        server.login(GMAIL_USER, GMAIL_APP_PASS)
        print("Login successful! Sending test email...")
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = "[Test] Portfolio Email System"
        msg['From'] = GMAIL_USER
        msg['To'] = NOTIFY_EMAIL
        
        html_body = "<h1>Test Email</h1><p>If you see this, the SMTP configuration is working!</p>"
        msg.attach(MIMEText(html_body, 'html'))
        
        server.sendmail(GMAIL_USER, NOTIFY_EMAIL, msg.as_string())
        print("Email sent successfully!")
except smtplib.SMTPAuthenticationError as e:
    print(f"\\n❌ Authentication Error: The App Password is incorrect, or 2-Step Verification is not enabled.")
    print(e)
except Exception as e:
    print(f"\\n❌ Other Error: {e}")
