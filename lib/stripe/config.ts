import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  // @ts-ignore - version mismatch in SDK types
  apiVersion: '2025-01-27-acacia',
});
