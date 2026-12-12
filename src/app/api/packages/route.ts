import { NextRequest, NextResponse } from 'next/server';
import { withPublicApi } from '@/lib/api/guard';
import { connectToDatabase } from '@/lib/db/mongodb';
import { Package } from '@/models/Package';
import { toLocalizedPackage } from '@/lib/services';
import { cachedWithUpstash } from '@/lib/cache/upstash';

export const GET = withPublicApi(async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const locale = searchParams.get('locale') === 'or' ? 'or' : 'en';
  const category = searchParams.get('category');
  const cacheKey = `packages:all:${locale}${category ? `:${category}` : ''}`;

  try {
    const packages = await cachedWithUpstash(
      cacheKey,
      async () => {
        await connectToDatabase();
        const query: Record<string, unknown> = { isActive: true };
        if (category && category !== 'all') {
          query.category = category;
        }

        const docs = await Package.find(query).sort({ displayOrder: 1 }).lean();
        return docs.map((doc) =>
          toLocalizedPackage(doc as unknown as Record<string, unknown>, locale)
        );
      },
      7 * 24 * 60 * 60 // 7 days persistent cache
    );

    return NextResponse.json({
      success: true,
      data: packages,
      count: packages.length,
    });
  } catch (error) {
    console.error('[PublicPackagesAPI] Error fetching packages:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch packages from database.' },
      { status: 500 }
    );
  }
});
