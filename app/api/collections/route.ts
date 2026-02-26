import { NextResponse } from 'next/server';
import { getCollections } from '@/lib/shopify';

/** GET /api/collections — fetch all collections for the category grid */
export async function GET() {
  try {
    const collections = await getCollections();
    return NextResponse.json(collections);
  } catch (error) {
    console.error('GET /api/collections error:', error);
    return NextResponse.json({ error: 'Failed to fetch collections' }, { status: 500 });
  }
}
