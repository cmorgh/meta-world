#!/usr/bin/env node

/**
 * CLI tool for testing the MetaWorld crawler
 * Usage: npm run crawl <url>
 */

import { MetaWorldCrawler } from './crawler';

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('Usage: npm run crawl <url>');
    console.log('Example: npm run crawl https://example.com');
    process.exit(1);
  }

  const url = args[0];
  const crawler = new MetaWorldCrawler();

  console.log(`🌌 Starting MetaWorld crawl of: ${url}`);
  console.log('⏳ This may take a few minutes...\n');

  try {
    const result = await crawler.crawl(url, {
      maxPages: 10,
      maxDepth: 2
    });

    if (result.success && result.data) {
      console.log('\n✨ Crawl completed successfully!');
      console.log(`📊 Statistics:`);
      console.log(`   Pages processed: ${result.stats?.pagesProcessed}`);
      console.log(`   Screenshots taken: ${result.stats?.screenshotsTaken}`);
      console.log(`   Time elapsed: ${result.stats?.timeElapsed}ms`);
      console.log(`   Galaxy nodes: ${result.data.nodes.length}`);
      console.log(`   Connections: ${result.data.edges.length}`);

      console.log('\n🌟 Soul ID Analysis:');
      result.data.nodes.forEach(node => {
        if (node.soulId) {
          const { creativity, ethics, richness, soulfulUx } = node.soulId;
          console.log(`   ${node.title}:`);
          console.log(`     Creativity: ${creativity.toFixed(2)}`);
          console.log(`     Ethics: ${ethics.toFixed(2)}`);
          console.log(`     Richness: ${richness.toFixed(2)}`);
          console.log(`     Soulful UX: ${soulfulUx.toFixed(2)}`);
        }
      });

      // Save results to JSON
      const fs = require('fs');
      const outputFile = `sitemap-${Date.now()}.json`;
      fs.writeFileSync(outputFile, JSON.stringify(result.data, null, 2));
      console.log(`\n💾 Results saved to: ${outputFile}`);

    } else {
      console.error('❌ Crawl failed:', result.error);
      process.exit(1);
    }

  } catch (error) {
    console.error('💥 Unexpected error:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}