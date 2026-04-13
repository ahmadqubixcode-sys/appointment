import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json();

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Format the admin email body (with all details)
    const adminEmailBody = `
      <h2>New Appointment Submission</h2>
      <p><strong>First Name:</strong> ${formData.firstName}</p>
      <p><strong>Last Name:</strong> ${formData.lastName}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Phone Number:</strong> ${formData.phoneNumber}</p>
      <p><strong>Country:</strong> ${formData.country}</p>
      <p><strong>Visa Type:</strong> ${formData.visaType}</p>
      <p><strong>Appointment Day:</strong> ${formData.appointmentDay}</p>
      <p><strong>Parts of the Day:</strong> ${formData.partsOfDay}</p>
      <p><strong>Appointment Date:</strong> ${formData.appointmentDate}</p>
      <p><strong>Appointment Time:</strong> ${formData.appointmentTime}</p>
      <hr />
      <p><em>This is an automated email from the Appointment Form</em></p>
    `;

    // Format the user confirmation email body
    const userEmailBody = `
      <h2>Appointment Confirmation</h2>
      <p>Dear ${formData.firstName} ${formData.lastName},</p>
      <p>Thank you for submitting your appointment request. We have received your booking and will contact you shortly.</p>
      <hr />
      <h3>Your Appointment Details:</h3>
      <p><strong>First Name:</strong> ${formData.firstName}</p>
      <p><strong>Last Name:</strong> ${formData.lastName}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Phone Number:</strong> ${formData.phoneNumber}</p>
      <p><strong>Country:</strong> ${formData.country}</p>
      <p><strong>Visa Type:</strong> ${formData.visaType}</p>
      <p><strong>Appointment Day:</strong> ${formData.appointmentDay}</p>
      <p><strong>Parts of the Day:</strong> ${formData.partsOfDay}</p>
      <p><strong>Appointment Date:</strong> ${formData.appointmentDate}</p>
      <p><strong>Appointment Time:</strong> ${formData.appointmentTime}</p>
      <hr />
      <p>If you have any questions or need to reschedule, please feel free to contact us.</p>
      <p>Best regards,<br />Appointment Team</p>
    `;

    // Send admin email
    const adminMailOptions = {
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      replyTo: formData.email,
      subject: `New Appointment Request from ${formData.firstName} ${formData.lastName}`,
      html: adminEmailBody,
    };

    // Send user confirmation email
    const userMailOptions = {
      from: process.env.EMAIL_FROM,
      to: formData.email,
      ...(process.env.CC_EMAIL && { cc: process.env.CC_EMAIL }),
      subject: 'Appointment Confirmation - We Have Received Your Request',
      html: userEmailBody,
    };

    // Send both emails
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);

    return NextResponse.json(
      { message: 'Confirmation emails sent successfully to admin and user' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { error: 'Failed to send email', details: String(error) },
      { status: 500 }
    );
  }
}
