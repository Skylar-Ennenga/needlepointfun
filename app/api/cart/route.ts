import { NextRequest, NextResponse } from 'next/server';
import { createCart, getCart } from '@/lib/cart';

/** GET /api/cart?cartId=… — fetch an existing cart */
export async function GET(request: NextRequest) {
  const cartId = request.nextUrl.searchParams.get('cartId');
  if (!cartId) {
    return NextResponse.json({ error: 'cartId is required' }, { status: 400 });
  }
  try {
    const cart = await getCart(cartId);
    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 });
    }
    return NextResponse.json(cart);
  } catch (error) {
    console.error('GET /api/cart error:', error);
    return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 });
  }
}

/** POST /api/cart — create a new cart, optionally with initial lines
 *  Body: { lines?: { merchandiseId: string; quantity: number }[] }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const cart = await createCart(body.lines ?? []);
    return NextResponse.json(cart, { status: 201 });
  } catch (error) {
    console.error('POST /api/cart error:', error);
    return NextResponse.json({ error: 'Failed to create cart' }, { status: 500 });
  }
}
