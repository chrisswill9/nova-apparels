/**
 * Email Service for Nova Apparels
 * Handles appointment confirmations and order notifications
 */

import nodemailer from 'nodemailer';

// Configuration for Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'novaapparel10@gmail.com',
    pass: process.env.EMAIL_PASSWORD, // App password for Gmail
  },
});

export interface AppointmentDetails {
  customerName: string;
  customerEmail: string;
  appointmentDate: string;
  appointmentTime: string;
  serviceType: string;
  notes?: string;
}

export interface OrderDetails {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    color?: string;
    size?: string;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

/**
 * Send appointment confirmation email to customer
 */
export async function sendAppointmentConfirmation(details: AppointmentDetails) {
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="color: #333; margin: 0;">Appointment Confirmation</h1>
        <p style="color: #666; margin: 10px 0 0 0;">Nova Apparels</p>
      </div>

      <p style="color: #333; font-size: 16px;">Dear ${details.customerName},</p>

      <p style="color: #666; line-height: 1.6;">
        Thank you for booking an appointment with Nova Apparels! Your appointment has been confirmed.
      </p>

      <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #8b7355; margin: 20px 0;">
        <h3 style="color: #333; margin-top: 0;">Appointment Details</h3>
        <p style="margin: 8px 0;"><strong>Date:</strong> ${details.appointmentDate}</p>
        <p style="margin: 8px 0;"><strong>Time:</strong> ${details.appointmentTime}</p>
        <p style="margin: 8px 0;"><strong>Service:</strong> ${details.serviceType}</p>
        ${details.notes ? `<p style="margin: 8px 0;"><strong>Notes:</strong> ${details.notes}</p>` : ''}
      </div>

      <p style="color: #666; line-height: 1.6;">
        If you need to reschedule or cancel your appointment, please contact us as soon as possible.
      </p>

      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
        <p style="color: #999; font-size: 12px; margin: 0;">
          Nova Apparels<br>
          Sango, Ogun State<br>
          Email: novaapparel10@gmail.com
        </p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'novaapparel10@gmail.com',
      to: details.customerEmail,
      subject: `Appointment Confirmed - ${details.appointmentDate}`,
      html: htmlContent,
    });
    console.log(`Appointment confirmation sent to ${details.customerEmail}`);
    return true;
  } catch (error) {
    console.error('Error sending appointment confirmation:', error);
    return false;
  }
}

/**
 * Send appointment notification email to business owner
 */
export async function sendAppointmentNotificationToOwner(details: AppointmentDetails) {
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="color: #333; margin: 0;">New Appointment Booking</h1>
        <p style="color: #666; margin: 10px 0 0 0;">Nova Apparels</p>
      </div>

      <p style="color: #333; font-size: 16px;">You have a new appointment booking:</p>

      <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #8b7355; margin: 20px 0;">
        <h3 style="color: #333; margin-top: 0;">Customer Details</h3>
        <p style="margin: 8px 0;"><strong>Name:</strong> ${details.customerName}</p>
        <p style="margin: 8px 0;"><strong>Email:</strong> ${details.customerEmail}</p>
        <p style="margin: 8px 0;"><strong>Date:</strong> ${details.appointmentDate}</p>
        <p style="margin: 8px 0;"><strong>Time:</strong> ${details.appointmentTime}</p>
        <p style="margin: 8px 0;"><strong>Service:</strong> ${details.serviceType}</p>
        ${details.notes ? `<p style="margin: 8px 0;"><strong>Notes:</strong> ${details.notes}</p>` : ''}
      </div>

      <p style="color: #666; line-height: 1.6;">
        Please confirm this appointment and prepare for the customer's visit.
      </p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'novaapparel10@gmail.com',
      to: process.env.EMAIL_USER || 'novaapparel10@gmail.com',
      subject: `New Appointment: ${details.customerName} - ${details.appointmentDate}`,
      html: htmlContent,
    });
    console.log(`Appointment notification sent to owner`);
    return true;
  } catch (error) {
    console.error('Error sending appointment notification to owner:', error);
    return false;
  }
}

/**
 * Send order confirmation email to customer
 */
export async function sendOrderConfirmation(details: OrderDetails) {
  const itemsHtml = details.items
    .map(
      (item) => `
    <tr style="border-bottom: 1px solid #eee;">
      <td style="padding: 10px; text-align: left;">${item.name}${item.color ? ` (${item.color}` : ''}${item.size ? `, ${item.size}` : ''})</td>
      <td style="padding: 10px; text-align: center;">${item.quantity}</td>
      <td style="padding: 10px; text-align: right;">$${(item.price / 100).toFixed(2)}</td>
    </tr>
  `
    )
    .join('');

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="color: #333; margin: 0;">Order Confirmation</h1>
        <p style="color: #666; margin: 10px 0 0 0;">Order #${details.orderNumber}</p>
      </div>

      <p style="color: #333; font-size: 16px;">Dear ${details.customerName},</p>

      <p style="color: #666; line-height: 1.6;">
        Thank you for your order! We've received your purchase and will process it shortly.
      </p>

      <div style="margin: 20px 0;">
        <h3 style="color: #333;">Order Items</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f9f9f9; border-bottom: 2px solid #eee;">
              <th style="padding: 10px; text-align: left; font-weight: bold;">Item</th>
              <th style="padding: 10px; text-align: center; font-weight: bold;">Qty</th>
              <th style="padding: 10px; text-align: right; font-weight: bold;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
      </div>

      <div style="background-color: #f9f9f9; padding: 15px; border-radius: 4px; margin: 20px 0;">
        <div style="display: flex; justify-content: space-between; margin: 8px 0;">
          <span>Subtotal:</span>
          <span>$${(details.subtotal / 100).toFixed(2)}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin: 8px 0;">
          <span>Shipping:</span>
          <span>${details.shipping === 0 ? 'FREE' : '$' + (details.shipping / 100).toFixed(2)}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin: 12px 0; padding-top: 12px; border-top: 1px solid #ddd; font-weight: bold; font-size: 18px;">
          <span>Total:</span>
          <span>$${(details.total / 100).toFixed(2)}</span>
        </div>
      </div>

      <div style="background-color: #f9f9f9; padding: 15px; border-radius: 4px; margin: 20px 0;">
        <h4 style="color: #333; margin-top: 0;">Shipping Address</h4>
        <p style="margin: 4px 0; color: #666;">
          ${details.shippingAddress.street}<br>
          ${details.shippingAddress.city}, ${details.shippingAddress.state} ${details.shippingAddress.zipCode}<br>
          ${details.shippingAddress.country}
        </p>
      </div>

      <p style="color: #666; line-height: 1.6;">
        You will receive a shipping confirmation email once your order is dispatched.
      </p>

      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
        <p style="color: #999; font-size: 12px; margin: 0;">
          Nova Apparels<br>
          Email: novaapparel10@gmail.com
        </p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'novaapparel10@gmail.com',
      to: details.customerEmail,
      subject: `Order Confirmation - #${details.orderNumber}`,
      html: htmlContent,
    });
    console.log(`Order confirmation sent to ${details.customerEmail}`);
    return true;
  } catch (error) {
    console.error('Error sending order confirmation:', error);
    return false;
  }
}

/**
 * Test email configuration
 */
export async function testEmailConnection(): Promise<boolean> {
  try {
    await transporter.verify();
    console.log('Email service is ready to send messages');
    return true;
  } catch (error) {
    console.error('Email service error:', error);
    return false;
  }
}
