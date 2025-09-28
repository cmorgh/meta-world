# @sitemap/crawler - Architecture Documentation

## Overview

The sitemap crawler is the "spiritual scanner" of MetaWorld - an AI-powered system that explores websites and generates Soul IDs. It sees beyond traditional metrics to identify creativity, ethics, content richness, and soulful user experiences.

## Core Philosophy

This crawler embodies the MetaWorld principle of looking beyond machine optimization to find human soul in digital spaces. It's designed to be:
- **Respectful**: Never aggressive crawling, respects robots.txt principles
- **Insightful**: AI analysis trained on human values
- **Comprehensive**: Captures both technical and spiritual essence
- **Transparent**: Clear reasoning for all assessments

## Architecture Layers

### Layer 1: Foundation Types (`types.ts`)
```typescript
// Core data structures that define MetaWorld's spiritual approach
SitemapNode {
  id: string              // Unique identifier for each page
  url: string            // Original URL
  title: string          // Page title
  screenshotPath: string // Visual representation
  soulId?: SoulId        // The spiritual essence
}

SoulId {
  creativity: number     // 0-1: Originality and innovation
  ethics: number         // 0-1: User respect and transparency
  richness: number       // 0-1: Content depth and quality
  soulfulUx: number     // 0-1: Calming vs stressful experience
}
```

**Purpose**: Establishes the vocabulary for describing digital souls

### Layer 2: URL Intelligence (`utils.ts`)
```typescript
Functions:
- createNodeId()       // Consistent hashing for URL identification
- normalizeUrl()       // Clean and standardize URLs
- shouldExcludeUrl()   // Intelligent filtering (no admin, login, etc.)
- isSameDomain()       // Respect domain boundaries
```

**Purpose**: Smart URL handling that respects website boundaries and filters noise

### Layer 3: Soul Analysis Engine (`soul-analyzer.ts`)
```typescript
SoulAnalyzer {
  // The "eye" that sees beyond metrics
  analyzePage(content) -> SoulId {
    creativity = assessCreativity()    // Looks for originality
    ethics = assessEthics()           // Scans for dark patterns
    richness = assessRichness()       // Measures content depth
    soulfulUx = assessSoulfulUx()     // Evaluates user peace
  }
}

PageContent {
  // Extracted essence for analysis
  title, description, textContent
  hasContactInfo, hasPrivacyPolicy   // Transparency indicators
  hasPopups, hasAutoplay            // Stress indicators
  loadTime, designComplexity        // UX factors
}
```

**Purpose**: AI-powered assessment that recognizes human values in web design

### Layer 4: Main Crawler (`crawler.ts`)
```typescript
MetaWorldCrawler {
  // Orchestrates the entire exploration process
  crawl(url, options) -> CrawlResult {
    1. Initialize Puppeteer browser
    2. Process each page:
       - Navigate and wait for full load
       - Extract content for analysis
       - Generate Soul ID
       - Take visual screenshot
       - Find and queue new links
    3. Build final sitemap graph
  }
}
```

**Purpose**: Coordinates the respectful exploration and analysis of websites

### Layer 5: CLI Interface (`cli.ts`)
```typescript
// Command-line tool for testing and development
Usage: npm run crawl <url>
- Demonstrates crawler capabilities
- Provides detailed Soul ID breakdowns
- Saves results as JSON files
```

**Purpose**: Easy testing and development interface

## Data Flow Architecture

```
URL Input
    ↓
[URL Validation & Normalization]
    ↓
[Puppeteer Browser Launch]
    ↓
[Page-by-Page Processing]
    ├── Screenshot Capture
    ├── Content Extraction
    ├── Soul ID Analysis
    └── Link Discovery
    ↓
[Graph Construction]
    ├── Nodes (pages)
    ├── Edges (links)
    └── Root identification
    ↓
[Sitemap Data Output]
```

## Soul ID Analysis Deep Dive

### Creativity Assessment
- **Originality Indicators**: Unique design patterns, custom content
- **Innovation Markers**: Novel interaction patterns, creative layouts
- **Template Detection**: Penalizes generic WordPress/template patterns
- **Content Uniqueness**: Measures against common placeholder text

### Ethics Evaluation
- **Transparency**: Privacy policy, contact info, terms of service
- **User Respect**: No dark patterns, no intrusive popups
- **Performance**: Fast loading shows respect for user time
- **Accessibility**: Basic checks for inclusive design

### Richness Analysis
- **Content Volume**: Substantial text, well-organized headings
- **Information Density**: Meaningful content vs filler
- **Media Balance**: Appropriate text-to-image ratios
- **Link Quality**: Good internal/external linking structure

### Soulful UX Assessment
- **Stress Indicators**: Urgent language, countdown timers, aggressive CTAs
- **Peace Factors**: Calm design, readable typography, balanced colors
- **Cognitive Load**: Simple vs overwhelming interfaces
- **Emotional Tone**: Welcoming vs manipulative language

## Configuration & Customization

### Crawl Options
```typescript
{
  maxPages: 50,           // Limit scope for performance
  maxDepth: 3,           // Control exploration depth
  screenshotSize: {      // Visual capture settings
    width: 512,
    height: 512
  },
  excludePatterns: [],   // Custom URL exclusions
  includeDomains: []     // Allowed domains
}
```

### Performance Considerations
- **Concurrent Limits**: One page at a time to respect servers
- **Timeout Handling**: 30-second page load timeout
- **Memory Management**: Browser cleanup after each session
- **Screenshot Optimization**: Fixed size for consistent processing

## Integration Points

### Input Sources
- Direct URL from user interfaces
- Batch processing for governance review
- API endpoints for automated submission

### Output Consumers
- `@sitemap/viewer-3d` for galaxy visualization
- MetaWorld governance system for review
- External analytics and research tools

### Extension Points
- **Custom Soul Analyzers**: Plug in specialized assessment models
- **Additional Extractors**: Capture more page metadata
- **Enhanced Filters**: More sophisticated URL exclusion logic
- **External APIs**: Integration with accessibility/performance tools

## Error Handling & Resilience

### Graceful Degradation
- **Network Issues**: Retry with exponential backoff
- **JavaScript Errors**: Continue with partial data
- **Missing Content**: Generate basic Soul ID with lower confidence
- **Browser Crashes**: Restart browser and continue from checkpoint

### Quality Assurance
- **Soul ID Validation**: Ensure scores are within 0-1 range
- **Content Sanitization**: Remove potentially harmful scripts
- **URL Validation**: Prevent infinite loops and malicious redirects
- **Screenshot Safety**: Handle all image formats and sizes

## Development Workflow

### Testing Strategy
```bash
# Unit tests for utilities and analysis
npm test

# Integration tests with real websites
npm run crawl https://example.com

# Performance testing with large sites
npm run crawl:benchmark
```

### Debugging Tools
- **Verbose Logging**: Detailed crawl progress and decisions
- **Screenshot Review**: Visual verification of captures
- **Soul ID Breakdown**: Per-dimension analysis explanation
- **Content Inspection**: Raw extracted data for validation

## Future Enhancements

### AI Model Evolution
- **Training Data**: Expand with community-curated examples
- **Multi-language Support**: Analyze non-English content
- **Cultural Sensitivity**: Region-specific ethical assessments
- **Bias Detection**: Identify and correct assessment biases

### Technical Improvements
- **Parallel Processing**: Multi-page concurrent analysis
- **Incremental Updates**: Re-crawl only changed pages
- **Mobile Assessment**: Responsive design evaluation
- **Performance Metrics**: Core Web Vitals integration

This crawler represents the foundation of MetaWorld's ability to see the web through humanistic rather than purely algorithmic eyes. It's the first step in creating a digital universe where creativity, ethics, and soul matter as much as speed and SEO.