// Shopify webhook handler for on-demand revalidation.
// Point a Shopify webhook (products/create, products/update, products/delete)
// at this endpoint to bust the ISR cache immediately when products change.
//
// ⚠️  REQUIRED: add SHOPIFY_WEBHOOK_SECRET to .env.local
// Get it from: Shopify Admin → Settings → Notifications → Webhooks → signing secret

import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import crypto from 'crypto';

function verifyShopifyHmac(body: string, hmacHeader: string): boolean {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') return false;
    console.warn('[webhook] SHOPIFY_WEBHOOK_SECRET not set — skipping HMAC check (dev only)');
    return true;
  }
  const computed = crypto
    .createHmac('sha256', secret)
    .update(body, 'utf8')
    .digest('base64');
  return crypto.timingSafeEqual(Buffer.from(computed), Buffer.from(hmacHeader));
}

/** POST /api/products — Shopify product webhook */
export async function POST(request: NextRequest) {
  const hmacHeader = request.headers.get('x-shopify-hmac-sha256') ?? '';
  const body = await request.text();

  if (!verifyShopifyHmac(body, hmacHeader)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const topic = request.headers.get('x-shopify-topic') ?? '';
  if (topic.startsWith('products/')) {
    revalidateTag('shopify-products', 'max');
    return NextResponse.json({ revalidated: true });
  }

  return NextResponse.json({ message: 'Unknown topic' }, { status: 400 });
}
