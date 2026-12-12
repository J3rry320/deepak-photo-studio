import { NextRequest, NextResponse } from 'next/server';
import { withPublicApi } from '@/lib/api/guard';
import { connectToDatabase } from '@/lib/db/mongodb';
import { BlogStory, StoryCategory } from '@/models/BlogStory';
import { toLocalizedStory } from '@/lib/stories';
import { cachedWithUpstash } from '@/lib/cache/upstash';

export const GET = withPublicApi(async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const locale = searchParams.get('locale') === 'or' ? 'or' : 'en';
  const category = searchParams.get('category');
  const slug = searchParams.get('slug');

  if (slug) {
    const singleCacheKey = `story:${slug}:${locale}`;
    try {
      const story = await cachedWithUpstash(
        singleCacheKey,
        async () => {
          await connectToDatabase();
          const doc = await BlogStory.findOne({ slug, isPublished: true }).lean();
          if (!doc) return null;
          return toLocalizedStory(doc as unknown as Record<string, unknown>, locale);
        },
        7 * 24 * 60 * 60
      );

      if (!story) {
        return NextResponse.json(
          { success: false, error: 'Story not found.' },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: story });
    } catch (error) {
      console.error(`[PublicStoriesAPI] Error fetching story ${slug}:`, error);
      return NextResponse.json(
        { success: false, error: 'Failed to fetch story from database.' },
        { status: 500 }
      );
    }
  }

  const listCacheKey = `stories:all:${locale}${category ? `:${category}` : ''}`;

  try {
    const stories = await cachedWithUpstash(
      listCacheKey,
      async () => {
        await connectToDatabase();
        const query: Record<string, unknown> = { isPublished: true };
        if (category && category !== 'all') {
          query.category = category as StoryCategory;
        }

        const docs = await BlogStory.find(query)
          .sort({ publishedAt: -1, createdAt: -1 })
          .lean();

        return docs.map((doc) =>
          toLocalizedStory(doc as unknown as Record<string, unknown>, locale)
        );
      },
      7 * 24 * 60 * 60
    );

    return NextResponse.json({
      success: true,
      data: stories,
      count: stories.length,
    });
  } catch (error) {
    console.error('[PublicStoriesAPI] Error fetching stories:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stories from database.' },
      { status: 500 }
    );
  }
});
