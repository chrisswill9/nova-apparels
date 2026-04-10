/**
 * Appointment Router
 * Handles appointment bookings and email notifications
 */

import { router, publicProcedure } from './_core/trpc';
import { z } from 'zod';
import {
  sendAppointmentConfirmation,
  sendAppointmentNotificationToOwner,
} from './_core/emailService';

export const appointmentRouter = router({
  /**
   * Book an appointment and send confirmation emails
   */
  bookAppointment: publicProcedure
    .input(
      z.object({
        name: z.string().min(2, 'Name is required'),
        email: z.string().email('Valid email is required'),
        phone: z.string().min(10, 'Phone number is required'),
        date: z.string(), // ISO date string
        time: z.string(),
        serviceType: z.string(),
        duration: z.string(),
        location: z.string(),
        notes: z.string().optional(),
        preferences: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Format appointment details
        const appointmentDetails = {
          customerName: input.name,
          customerEmail: input.email,
          appointmentDate: new Date(input.date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          appointmentTime: input.time,
          serviceType: input.serviceType,
          notes: input.notes,
        };

        // Send confirmation email to customer
        const customerEmailSent = await sendAppointmentConfirmation(appointmentDetails);

        // Send notification email to business owner
        const ownerEmailSent = await sendAppointmentNotificationToOwner(appointmentDetails);

        if (!customerEmailSent || !ownerEmailSent) {
          console.warn('One or more emails failed to send');
        }

        return {
          success: true,
          message: 'Appointment booked successfully! Confirmation email sent.',
          appointmentId: `APT-${Date.now()}`,
          customerEmailSent,
          ownerEmailSent,
        };
      } catch (error) {
        console.error('Error booking appointment:', error);
        return {
          success: false,
          message: 'Failed to book appointment. Please try again.',
          error: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    }),

  /**
   * Get available time slots for a specific date
   */
  getAvailableSlots: publicProcedure
    .input(z.object({ date: z.string() }))
    .query(async ({ input }) => {
      // Mock available slots - in production, check against a database
      const slots = [
        '09:00 AM',
        '10:00 AM',
        '11:00 AM',
        '02:00 PM',
        '03:00 PM',
        '04:00 PM',
        '05:00 PM',
      ];

      return {
        date: input.date,
        availableSlots: slots,
      };
    }),

  /**
   * Get appointment details by ID
   */
  getAppointment: publicProcedure
    .input(z.object({ appointmentId: z.string() }))
    .query(async ({ input }) => {
      // Mock appointment retrieval - in production, fetch from database
      return {
        id: input.appointmentId,
        status: 'confirmed',
        message: 'Appointment details would be retrieved from database',
      };
    }),
});
