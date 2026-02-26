import { NextRequest, NextResponse } from 'next/server';
import { addCartLines, updateCartLines, removeCartLines } from '@/lib/cart';

/** POST /api/cart/lines — add lines to a cart
 *  Body: { cartId: string; lines: { merchandiseId: string; quantity: number }[] }
 */
export async function POST(request: NextRequest) {
  try {
    const { cartId, lines } = await request.json();
    if (!cartId || !lines) {
      return NextResponse.json({ error: 'cartId and lines are required' }, { status: 400 });
    }
    const cart = await addCartLines(cartId, lines);
    return NextResponse.json(cart);
  } catch (error) {
    console.error('POST /api/cart/lines error:', error);
    return NextResponse.json({ error: 'Failed to add to cart' }, { status: 500 });
  }
}

/** PATCH /api/cart/lines — update quantity of existing lines
 *  Body: { cartId: string; lines: { id: string; quantity: number }[] }
 */
export async function PATCH(request: NextRequest) {
  try {
    const { cartId, lines } = await request.json();
    if (!cartId || !lines) {
      return NextResponse.json({ error: 'cartId and lines are required' }, { status: 400 });
    }
    const cart = await updateCartLines(cartId, lines);
    return NextResponse.json(cart);
  } catch (error) {
    console.error('PATCH /api/cart/lines error:', error);
    return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 });
  }
}

/** DELETE /api/cart/lines — remove lines from a cart
 *  Body: { cartId: string; lineIds: string[] }
 */
export async function DELETE(request: NextRequest) {
  try {
    const { cartId, lineIds } = await request.json();
    if (!cartId || !lineIds) {
      return NextResponse.json({ error: 'cartId and lineIds are required' }, { status: 400 });
    }
    const cart = await removeCartLines(cartId, lineIds);
    return NextResponse.json(cart);
  } catch (error) {
    console.error('DELETE /api/cart/lines error:', error);
    return NextResponse.json({ error: 'Failed to remove from cart' }, { status: 500 });
  }
}
