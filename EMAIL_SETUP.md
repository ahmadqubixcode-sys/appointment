# Appointment Form with Email Integration

A Next.js application with a responsive appointment booking form that sends email confirmations using Nodemailer.

## Features

- ✅ Responsive appointment booking form
- ✅ Email notifications via Nodemailer
- ✅ TypeScript support
- ✅ Tailwind CSS styling
- ✅ API route for email sending

## Project Structure

```
/app
  /api
    /send-email          # API route for sending emails
  /components
    /AppointmentForm.tsx # Main form component
  layout.tsx
  page.tsx
  
.env.local              # Email configuration (create this file)
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

Dependencies included:
- `nodemailer` - For sending emails
- `@types/nodemailer` - TypeScript types

### 2. Configure Email Settings

Update the `.env.local` file with your email credentials:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=recipient@example.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
```

### 3. Gmail Setup (if using Gmail)

1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password:
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Select "App passwords"
   - Select Mail and Windows Computer
   - Use the generated 16-character password as `EMAIL_PASSWORD`

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. User fills out the appointment form with their details
2. On form submission, data is sent to `/api/send-email` endpoint
3. The server sends an email with all form details using Nodemailer
4. User receives a confirmation message

## Email Details

The email includes:
- First Name & Last Name
- Email Address
- Phone Number
- Country
- Visa Type
- Appointment Day
- Parts of the Day
- Appointment Date
- Appointment Time

## Build

```bash
npm run build
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `EMAIL_USER` | Your email address for authentication |
| `EMAIL_PASSWORD` | Email app password or account password |
| `EMAIL_FROM` | Sender email address |
| `EMAIL_TO` | Recipient email address |
| `SMTP_HOST` | SMTP server host (e.g., smtp.gmail.com) |
| `SMTP_PORT` | SMTP server port (587 for TLS, 465 for SSL) |

## Notes

- Store sensitive credentials in `.env.local` (not committed to git)
- `.env.local` is already added to `.gitignore`
- For production, use secure environment variables from your hosting provider
