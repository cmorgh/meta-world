import { json } from '@sveltejs/kit';
import { MetaWorldCrawler } from '@sitemap/crawler';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== 'string') {
      return json({
        success: false,
        error: 'Valid URL is required'
      }, { status: 400 });
    }

    // Validate URL format
    try {
      new URL(url);
    } catch {
      return json({
        success: false,
        error: 'Invalid URL format'
      }, { status: 400 });
    }

    console.log(`🌌 Starting galaxy generation for: ${url}`);

    const crawler = new MetaWorldCrawler();

    // Configure crawl options for demo (limited scope)
    const result = await crawler.crawl(url, {
      maxPages: 15, // Limit for demo performance
      maxDepth: 2,  // Keep it shallow for demo
      screenshotSize: {
        width: 512,
        height: 512
      },
      excludePatterns: [
        'admin',
        'login',
        'signup',
        'register',
        'checkout',
        'cart',
        'search',
        'api',
        'feed',
        'rss'
      ]
    });

    if (result.success && result.data) {
      console.log(`✨ Galaxy generated successfully!`);
      console.log(`   📊 Nodes: ${result.data.nodes.length}`);
      console.log(`   🔗 Edges: ${result.data.edges.length}`);
      console.log(`   ⏱️  Time: ${result.stats?.timeElapsed}ms`);

      return json({
        success: true,
        data: result.data,
        stats: result.stats
      });
    } else {
      console.error(`❌ Galaxy generation failed: ${result.error}`);
      return json({
        success: false,
        error: result.error || 'Crawling failed'
      }, { status: 500 });
    }

  } catch (error) {
    console.error('API Error:', error);

    return json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    }, { status: 500 });
  }
};

export const GET: RequestHandler = async () => {
  return json({
    message: 'MetaWorld Crawler API',
    endpoints: {
      'POST /api/crawl': 'Generate galaxy from URL'
    },
    version: '1.0.0'
  });
};