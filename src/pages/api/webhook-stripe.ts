import type { APIRoute } from 'astro';
import Stripe from 'stripe';

const stripe = new Stripe(import.meta.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20',
});

const webhookSecret = import.meta.env.STRIPE_WEBHOOK_SECRET || '';

export const POST: APIRoute = async ({ request }) => {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature || !webhookSecret) {
    console.error('Webhook: Signature o secret mancant');
    return new Response('Webhook secret not configured', { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return new Response(`Webhook Error: ${err instanceof Error ? err.message : 'Unknown error'}`, { status: 400 });
  }

  // Gestionar esdeveniments
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log('Pagament completat:', session.id);
      
      // TODO: 
      // - Enviar email confirmació al client
      // - Notificar a Sònia (email/Telegram)
      // - Actualitzar stock
      // - Generar factura
      // - Afegir a CRM/taula de comandes
      
      break;
    }
    case 'checkout.session.expired': {
      console.log('Sessió expirada:', event.data.object.id);
      break;
    }
    case 'payment_intent.payment_failed': {
      console.log('Pagament fallit:', event.data.object.id);
      break;
    }
  }

  return new Response(JSON.stringify({ received: true }), { status: 200 });
};