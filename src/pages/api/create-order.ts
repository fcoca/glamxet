import type { APIRoute } from 'astro';
import Stripe from 'stripe';

const stripe = new Stripe(import.meta.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20',
});

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { items, subtotal, client } = body;

    // Validació bàsica
    if (!items || items.length === 0) {
      return new Response(JSON.stringify({ error: 'Carret buit' }), { status: 400 });
    }

    if (!client?.email || !client?.nom || !client?.cognoms) {
      return new Response(JSON.stringify({ error: 'Dades de client incompletes' }), { status: 400 });
    }

    // Crear línia items per Stripe
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'eur',
        product_data: {
          name: item.nom,
          images: item.imatge ? [new URL(item.imatge, import.meta.env.SITE).href] : [],
        },
        unit_amount: Math.round(item.preu * 100), // Stripe espera cèntims
      },
      quantity: item.quantitat,
    }));

    // Calcular enviament (exemple: 5€ fixe, gratis > 80€)
    const shippingCost = subtotal >= 80 ? 0 : 500; // en cèntims
    if (shippingCost > 0) {
      lineItems.push({
        price_data: {
          currency: 'eur',
          product_data: { name: 'Enviament' },
          unit_amount: shippingCost,
        },
        quantity: 1,
      });
    }

    // Crear sessió Stripe Checkout
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${import.meta.env.SITE}/comanda/exit?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${import.meta.env.SITE}/carret?canceled=true`,
      customer_email: client.email,
      metadata: {
        client_nom: client.nom,
        client_cognoms: client.cognoms,
        client_adreca: client.adreca,
        client_ciutat: client.ciutat,
        client_provincia: client.provincia,
        client_codi_postal: client.codiPostal,
        client_telefon: client.telefon,
        client_notes: client.notes || '',
      },
      shipping_address_collection: {
        allowed_countries: ['ES'],
      },
      billing_address_collection: 'required',
      locale: 'ca',
    });

    // TODO: Crear ordre a PayPal si metodePagament === 'paypal'
    // TODO: Crear ordre a TPV virtual (Redsys/CECA) si metodePagament === 'bizum'

    return new Response(JSON.stringify({ 
      stripeSessionId: session.id,
      // paypalOrderId: ...,
      // bizumUrl: ...
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error creant ordre:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Error intern del servidor' 
    }), { status: 500 });
  }
};