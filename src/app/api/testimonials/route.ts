import { NextRequest, NextResponse } from 'next/server';
import { withPublicApi } from '@/lib/api/guard';
import { connectToDatabase } from '@/lib/db/mongodb';
import { Testimonial } from '@/models/Testimonial';
import { toLocalizedTestimonial } from '@/lib/testimonials';
import { cachedWithUpstash } from '@/lib/cache/upstash';

export const GET = withPublicApi(async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const locale = searchParams.get('locale') === 'or' ? 'or' : 'en';
  const onlyFeatured = searchParams.get('featured') === 'true';

  const cacheKey = `testimonials:${onlyFeatured ? 'home' : 'all'}:${locale}`;

  try {
    const testimonials = await cachedWithUpstash(
      cacheKey,
      async () => {
        await connectToDatabase();
        const query: Record<string, unknown> = {};
        if (onlyFeatured) {
          query.featuredOnHome = true;
        }

        const docs = await Testimonial.find(query)
          .sort({ sortOrder: 1, createdAt: -1 })
          .lean();

        return docs.map((doc) =>
          toLocalizedTestimonial(doc as unknown as Record<string, unknown>, locale)
        );
      },
      7 * 24 * 60 * 60
    );

    return NextResponse.json({
      success: true,
      data: testimonials,
      count: testimonials.length,
    });
  } catch (error) {
    console.error('[PublicTestimonialsAPI] Error fetching testimonials:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch testimonials from database.' },
      { status: 500 }
    );
  }
});
