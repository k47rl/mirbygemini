import { stripe } from '@/lib/stripe/config';
import { supabase } from '@/lib/supabase/client';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get('Stripe-Signature') as string;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  const session = event.data.object as any;

  if (event.type === 'checkout.session.completed') {
    const subscription = await stripe.subscriptions.retrieve(session.subscription);
    const userId = session.metadata.userId;

    await supabase
      .from('profiles')
      .update({
        stripe_customer_id: session.customer,
        subscription_status: 'active',
        plan: subscription.items.data[0].price.id === process.env.NEXT_PUBLIC_STRIPE_ENTERPRISE_PRICE_ID ? 'enterprise' : 'basic',
        usage_limit: subscription.items.data[0].price.id === process.env.NEXT_PUBLIC_STRIPE_ENTERPRISE_PRICE_ID ? 10000 : 100,
      })
      .eq('id', userId);
  }

  return NextResponse.json({ received: true });
}
