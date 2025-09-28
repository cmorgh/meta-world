# @sitemap/crawler

The intelligent website crawler for the MetaWorld ecosystem. This library explores websites and generates Soul IDs - AI-powered assessments of creativity, ethics, content richness, and soulful user experience.

## Philosophy

This crawler sees beyond traditional metrics. While search engines optimize for machine readability and speed, this crawler looks for the human soul in websites - the creativity, ethics, depth, and peaceful user experience that makes the web meaningful.

## Features

- **Soul ID Analysis**: AI-powered assessment of website essence
  - Creativity: Originality and innovation
  - Ethics: Transparency, user respect, absence of dark patterns
  - Richness: Content depth and quality
  - Soulful UX: Calming vs stressful user experience

- **Intelligent Crawling**: Respectful, depth-limited exploration
- **Screenshot Capture**: Visual representation of each page
- **Link Graph Generation**: Relationship mapping between pages
- **Configurable Options**: Customizable crawling parameters

## Installation

```bash
npm install @sitemap/crawler
```

## Usage

### Basic Usage

```typescript
import { MetaWorldCrawler } from '@sitemap/crawler';

const crawler = new MetaWorldCrawler();

const result = await crawler.crawl('https://example.com', {
  maxPages: 10,
  maxDepth: 2
});

if (result.success) {
  console.log('Galaxy nodes:', result.data.nodes.length);
  console.log('Connections:', result.data.edges.length);

  // Each node has a Soul ID
  result.data.nodes.forEach(node => {
    if (node.soulId) {
      console.log(`${node.title}:`, node.soulId);
    }
  });
}
```

### CLI Usage

```bash
# Install dependencies
npm install

# Crawl a website
npm run crawl https://example.com
```

### Configuration Options

```typescript
interface CrawlOptions {
  maxPages?: number;        // Maximum pages to crawl (default: 50)
  maxDepth?: number;        // Maximum depth from start (default: 3)
  screenshotSize?: {
    width: number;
    height: number;
  };                        // Screenshot dimensions (default: 512x512)
  excludePatterns?: string[]; // URL patterns to exclude
  includeDomains?: string[];  // Allowed domains (default: same as start)
}
```

## Soul ID System

The Soul ID is a four-dimensional assessment of a website's essence:

- **Creativity (0-1)**: Measures originality, unique content, and innovative design
- **Ethics (0-1)**: Evaluates transparency, user respect, and absence of dark patterns
- **Richness (0-1)**: Assesses content depth, quality, and meaningful information
- **Soulful UX (0-1)**: Determines if the experience is calming vs stressful

## Output Format

```typescript
interface SitemapData {
  nodes: SitemapNode[];     // Individual pages
  edges: SitemapEdge[];     // Links between pages
  rootNodeId: string;       // Starting page ID
}

interface SitemapNode {
  id: string;              // Unique identifier
  url: string;             // Page URL
  title: string;           // Page title
  screenshotPath: string;  // Path to screenshot
  soulId?: SoulId;         // AI-generated assessment
}
```

## Philosophy Behind Soul ID

Traditional web metrics focus on machine optimization - load times, SEO scores, click rates. While these have their place, they miss the human element.

The Soul ID system looks for:
- **Human creativity** over algorithmic optimization
- **Ethical user treatment** over engagement manipulation
- **Meaningful content** over clickbait
- **Peaceful experiences** over attention-grabbing stress

This creates a curated layer above the machine web - one that values human dignity, creativity, and authentic expression.

## Contributing

This package is part of the open-source MetaWorld ecosystem. Contributions that align with our values of creativity, ethics, and human dignity are welcome.

## License

MIT License - Building a better digital civilization, together.