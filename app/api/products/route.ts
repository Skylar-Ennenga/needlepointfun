// Shopify webhook handler for on-demand revalidation.
// Point a Shopify webhook (products/create, products/update, products/delete)
// at this endpoint to bust the ISR cache immediately when products change.

import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';

/** POST /api/products — Shopify product webhook */
export async function POST(request: NextRequest) {
  // TODO: verify HMAC signature from Shopify before trusting the request
  const topic = request.headers.get('x-shopify-topic') ?? '';
  if (topic.startsWith('products/')) {
    revalidateTag('shopify-products', 'max');
    return NextResponse.json({ revalidated: true });
  }
  return NextResponse.json({ message: 'Unknown topic' }, { status: 400 });
}
