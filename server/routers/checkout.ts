import { publicProcedure, router } from '../_core/trpc';
import { z } from 'zod';
import Stripe from 'stripe';

type StripeClient = InstanceType<typeof Stripe>;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '') as StripeClient;

export const checkoutRouter = router({
  createSession: publicProcedure
    .input(
      z.object({
        items: z.array(
          z.object({
            price_data: z.object({
              currency: z.string(),
              product_data: z.object({
                name: z.string(),
                images: z.array(z.string()),
              }),
              unit_amount: z.number(),
            }),
            quantity: z.number(),
          })
        ),
        customer_email: z.string().email(),
        shipping_address: z.object({
          name: z.string(),
          address: z.object({
            line1: z.string(),
            city: z.string(),
            state: z.string().optional(),
            postal_code: z.string(),
            country: z.string(),
          }),
        }),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          line_items: input.items,
          mode: 'payment',
          customer_email: input.customer_email,
          shipping_address_collection: {
            allowed_countries: ['US', 'CA', 'GB', 'NG'],
          },
          success_url: `${ctx.req.headers.origin}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${ctx.req.headers.origin}/checkout`,
          metadata: {
            customer_name: input.shipping_address.name,
            customer_email: input.customer_email,
          },
        });

        return {
          sessionUrl: session.url,
          sessionId: session.id,
        };
      } catch (error) {
        console.error('Stripe error:', error);
        throw new Error('Failed to create checkout session');
      }
    }),

  getSessionStatus: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      try {
        const session = await stripe.checkout.sessions.retrieve(input.sessionId);
        return {
          status: session.payment_status,
          customer_email: session.customer_email,
          total: session.amount_total,
          currency: session.currency,
        };
      } catch (error) {
        console.error('Stripe error:', error);
        throw new Error('Failed to retrieve session');
      }
    }),
});
