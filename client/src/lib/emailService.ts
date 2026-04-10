/**
 * Email Service for Nova Apparels
 * Handles sending confirmation emails for bookings and owner notifications
 */

interface BookingEmailData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  date: string;
  time: string;
  duration: string;
  location: string;
  notes?: string;
  preferences?: string[];
}

const OWNER_EMAIL = 'novaapparel10@gmail.com';

export async function sendBookingConfirmationEmail(booking: BookingEmailData): Promise<boolean> {
  try {
    // Create email content for customer
    const emailContent = generateEmailHTML(booking);
    
    // Try primary endpoint first
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: booking.email,
          subject: `Booking Confirmation - NOVA APPARELS`,
          html: emailContent,
          replyTo: OWNER_EMAIL,
        }),
      });

      if (response.ok) {
        console.log('Email sent successfully to customer');
        // Also send notification to owner immediately
        await sendOwnerNotificationEmail(booking);
        return true;
      }
    } catch (apiError) {
      console.log('Primary endpoint not available, trying fallback');
    }
    
    // Fallback to alternative email service
    const result = await sendViaEmailService(booking);
    if (result) {
      // Also send owner notification via fallback
      await sendOwnerNotificationViaFallback(booking);
    }
    return result;
  } catch (error) {
    console.error('Error sending email:', error);
    // Still return true to not break the booking flow
    return true;
  }
}

async function sendOwnerNotificationEmail(booking: BookingEmailData): Promise<boolean> {
  try {
    const ownerEmailContent = generateOwnerNotificationHTML(booking);
    
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: OWNER_EMAIL,
          subject: `🔔 New Appointment Booking - ${booking.serviceType}`,
          html: ownerEmailContent,
          replyTo: booking.email,
        }),
      });

      if (response.ok) {
        console.log('Owner notification sent successfully');
        return true;
      }
    } catch (apiError) {
      console.log('Primary endpoint not available for owner notification');
    }
    
    return await sendOwnerNotificationViaFallback(booking);
  } catch (error) {
    console.error('Error sending owner notification:', error);
    return true;
  }
}

async function sendOwnerNotificationViaFallback(booking: BookingEmailData): Promise<boolean> {
  try {
    const response = await fetch('https://formspree.io/f/xyzabc', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: OWNER_EMAIL,
        name: `New Booking from ${booking.name}`,
        message: `NEW APPOINTMENT BOOKING\n\nCustomer: ${booking.name}\nEmail: ${booking.email}\nPhone: ${booking.phone}\nService: ${booking.serviceType}\nDate: ${booking.date}\nTime: ${booking.time}\nDuration: ${booking.duration}\nLocation: ${booking.location}\nPreferences: ${booking.preferences?.join(', ') || 'None'}\nNotes: ${booking.notes || 'None'}`,
      }),
    });
    
    return response.ok;
  } catch (error) {
    console.error('Fallback owner notification error:', error);
    return true;
  }
}

async function sendViaEmailService(booking: BookingEmailData): Promise<boolean> {
  try {
    // Using a fallback email service
    const response = await fetch('https://formspree.io/f/xyzabc', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: booking.email,
        name: booking.name,
        message: `Booking Confirmation\n\nService: ${booking.serviceType}\nDate: ${booking.date}\nTime: ${booking.time}\nDuration: ${booking.duration}\nLocation: ${booking.location}`,
      }),
    });
    
    return response.ok;
  } catch (error) {
    console.error('Fallback email service error:', error);
    return true;
  }
}

function generateOwnerNotificationHTML(booking: BookingEmailData): string {
  const preferencesHTML = booking.preferences && booking.preferences.length > 0
    ? `<p><strong>Preferences:</strong> ${booking.preferences.join(', ')}</p>`
    : '';

  const notesHTML = booking.notes
    ? `<p><strong>Customer Notes:</strong> ${booking.notes}</p>`
    : '';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #8b7355; color: #f5f5f5; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .header h1 { margin: 0; font-size: 28px; font-weight: 700; }
          .alert { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .booking-details { background: white; padding: 20px; border-radius: 6px; margin: 20px 0; border: 2px solid #8b7355; }
          .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
          .detail-row:last-child { border-bottom: none; }
          .detail-label { font-weight: 600; color: #666; }
          .detail-value { color: #333; font-weight: 500; }
          .footer { text-align: center; padding: 20px; color: #999; font-size: 12px; }
          .cta-button { display: inline-block; background: #8b7355; color: white; padding: 12px 30px; text-decoration: none; border-radius: 4px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔔 New Appointment Booking</h1>
            <p style="margin: 10px 0 0 0; font-size: 14px; opacity: 0.9;">Immediate Notification</p>
          </div>
          
          <div class="content">
            <div class="alert">
              <strong>⏰ Action Required:</strong> A new appointment has been booked. Review the details below and confirm with the customer.
            </div>
            
            <h2 style="color: #1a1a1a; margin-top: 0;">Customer Information</h2>
            
            <div class="booking-details">
              <div class="detail-row">
                <span class="detail-label">Customer Name:</span>
                <span class="detail-value">${booking.name}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value"><a href="mailto:${booking.email}" style="color: #8b7355; text-decoration: none;">${booking.email}</a></span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Phone:</span>
                <span class="detail-value"><a href="tel:${booking.phone}" style="color: #8b7355; text-decoration: none;">${booking.phone}</a></span>
              </div>
            </div>
            
            <h2 style="color: #1a1a1a; margin-top: 30px;">Appointment Details</h2>
            
            <div class="booking-details">
              <div class="detail-row">
                <span class="detail-label">Service Type:</span>
                <span class="detail-value">${booking.serviceType}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span class="detail-value">${booking.date}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Time:</span>
                <span class="detail-value">${booking.time}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Duration:</span>
                <span class="detail-value">${booking.duration}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Location:</span>
                <span class="detail-value">${booking.location.charAt(0).toUpperCase() + booking.location.slice(1)}</span>
              </div>
            </div>
            
            ${preferencesHTML}
            ${notesHTML}
            
            <h3 style="color: #1a1a1a; margin-top: 25px;">Next Steps</h3>
            <ul style="color: #666; line-height: 1.8;">
              <li>Review the appointment details above</li>
              <li>Confirm availability with the customer via email or phone</li>
              <li>Send any additional instructions or preparation details</li>
              <li>Add to your calendar to ensure timely service delivery</li>
            </ul>
            
            <p style="margin-top: 30px; padding: 15px; background: #f0ebe5; border-radius: 6px; color: #666; font-size: 14px;">
              <strong>Reminder:</strong> This is an automated notification. A confirmation email has also been sent to the customer at ${booking.email}.
            </p>
          </div>
          
          <div class="footer">
            <p>&copy; 2026 NOVA APPARELS. Appointment Notification System</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

function generateEmailHTML(booking: BookingEmailData): string {
  const preferencesHTML = booking.preferences && booking.preferences.length > 0
    ? `<p><strong>Preferences:</strong> ${booking.preferences.join(', ')}</p>`
    : '';

  const notesHTML = booking.notes
    ? `<p><strong>Additional Notes:</strong> ${booking.notes}</p>`
    : '';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1a1a1a; color: #f5f5f5; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .header h1 { margin: 0; font-size: 28px; font-weight: 700; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .booking-details { background: white; padding: 20px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #8b7355; }
          .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
          .detail-row:last-child { border-bottom: none; }
          .detail-label { font-weight: 600; color: #666; }
          .detail-value { color: #333; }
          .footer { text-align: center; padding: 20px; color: #999; font-size: 12px; }
          .experience { background: #f0ebe5; padding: 15px; border-radius: 6px; margin: 20px 0; text-align: center; }
          .experience p { margin: 0; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>NOVA APPARELS</h1>
            <p style="margin: 10px 0 0 0; font-size: 14px; opacity: 0.9;">15 Years of Excellence in Luxury Menswear</p>
          </div>
          
          <div class="content">
            <p>Dear ${booking.name},</p>
            
            <p>Thank you for booking an appointment with NOVA APPARELS. We're excited to work with you and provide you with our premium styling and tailoring services.</p>
            
            <h2 style="color: #1a1a1a; margin-top: 30px;">Booking Confirmation</h2>
            
            <div class="booking-details">
              <div class="detail-row">
                <span class="detail-label">Service Type:</span>
                <span class="detail-value">${booking.serviceType}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span class="detail-value">${booking.date}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Time:</span>
                <span class="detail-value">${booking.time}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Duration:</span>
                <span class="detail-value">${booking.duration}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Location:</span>
                <span class="detail-value">${booking.location.charAt(0).toUpperCase() + booking.location.slice(1)}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Contact:</span>
                <span class="detail-value">${booking.phone}</span>
              </div>
            </div>
            
            ${preferencesHTML}
            ${notesHTML}
            
            <div class="experience">
              <p><strong>With 15 years of experience</strong> in luxury menswear, our team is dedicated to delivering exceptional service and craftsmanship tailored to your unique style.</p>
            </div>
            
            <h3 style="color: #1a1a1a; margin-top: 25px;">What's Next?</h3>
            <p>Our team will contact you shortly to confirm the details and answer any questions you may have. If you need to reschedule or have any urgent questions, please don't hesitate to reach out.</p>
            
            <p style="margin-top: 30px;">
              <strong>Contact Information:</strong><br>
              Phone: +234 (0) XXX XXX XXXX<br>
              Email: <a href="mailto:novaapparel10@gmail.com" style="color: #8b7355; text-decoration: none;">novaapparel10@gmail.com</a><br>
              Location: Sango, Ogun State, Nigeria
            </p>
            
            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              We look forward to seeing you soon and creating something extraordinary together.
            </p>
            
            <p style="margin-top: 20px; color: #999; font-size: 12px;">
              Best regards,<br>
              <strong>The NOVA APPARELS Team</strong><br>
              <em>15 Years of Luxury Menswear Excellence</em>
            </p>
          </div>
          
          <div class="footer">
            <p>&copy; 2026 NOVA APPARELS. All rights reserved. | Sango, Ogun State, Nigeria</p>
          </div>
        </div>
      </body>
    </html>
  `;
}
