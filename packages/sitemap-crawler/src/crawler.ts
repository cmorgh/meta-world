/**
 * MetaWorld Website Crawler
 * The navigator that explores websites and brings them into the galaxy
 */

import puppeteer, { Browser, Page } from 'puppeteer';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import {
  SitemapData,
  SitemapNode,
  SitemapEdge,
  CrawlOptions,
  CrawlResult
} from './types';
import {
  createNodeId,
  normalizeUrl,
  isSameDomain,
  isValidUrl,
  resolveUrl,
  shouldExcludeUrl,
  extractDomain
} from './utils';
import { SoulAnalyzer, PageContent } from './soul-analyzer';

export class MetaWorldCrawler {
  private browser: Browser | null = null;
  private soulAnalyzer: SoulAnalyzer;
  private visitedUrls: Set<string> = new Set();
  private urlQueue: Array<{ url: string; depth: number }> = [];
  private nodes: Map<string, SitemapNode> = new Map();
  private edges: SitemapEdge[] = [];
  private screenshotDir: string = './screenshots';

  constructor() {
    this.soulAnalyzer = new SoulAnalyzer();
  }

  /**
   * Main crawling method - the entry point to bring a website into MetaWorld
   */
  async crawl(startUrl: string, options: CrawlOptions = {}): Promise<CrawlResult> {
    const startTime = Date.now();

    try {
      // Normalize the starting URL
      const normalizedStartUrl = normalizeUrl(startUrl);

      // Set up default options
      const crawlOptions: Required<CrawlOptions> = {
        maxPages: options.maxPages || 50,
        maxDepth: options.maxDepth || 3,
        screenshotSize: options.screenshotSize || { width: 512, height: 512 },
        excludePatterns: options.excludePatterns || [],
        includeDomains: options.includeDomains || [extractDomain(normalizedStartUrl)]
      };

      // Initialize browser
      await this.initBrowser();

      // Reset state
      this.resetCrawlState();

      // Set up screenshot directory
      this.setupScreenshotDirectory();

      // Start crawling from the root URL
      this.urlQueue.push({ url: normalizedStartUrl, depth: 0 });

      let pagesProcessed = 0;
      let screenshotsTaken = 0;

      while (this.urlQueue.length > 0 && pagesProcessed < crawlOptions.maxPages) {
        const { url, depth } = this.urlQueue.shift()!;

        if (this.visitedUrls.has(url) || depth > crawlOptions.maxDepth) {
          continue;
        }

        try {
          console.log(`🌌 Exploring: ${url} (depth: ${depth})`);

          const result = await this.processPage(url, depth, crawlOptions);
          if (result) {
            pagesProcessed++;
            if (result.screenshotTaken) {
              screenshotsTaken++;
            }
          }
        } catch (error) {
          console.warn(`⚠️  Failed to process ${url}:`, error);
        }
      }

      // Build the final sitemap data
      const sitemapData: SitemapData = {
        nodes: Array.from(this.nodes.values()),
        edges: this.edges,
        rootNodeId: createNodeId(normalizedStartUrl)
      };

      const timeElapsed = Date.now() - startTime;

      return {
        success: true,
        data: sitemapData,
        stats: {
          pagesProcessed,
          timeElapsed,
          screenshotsTaken
        }
      };

    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    } finally {
      await this.cleanup();
    }
  }

  /**
   * Process a single page - extract content, analyze soul, take screenshot
   */
  private async processPage(
    url: string,
    depth: number,
    options: Required<CrawlOptions>
  ): Promise<{ screenshotTaken: boolean } | null> {

    if (!this.browser) {
      throw new Error('Browser not initialized');
    }

    const page = await this.browser.newPage();

    try {
      // Mark as visited
      this.visitedUrls.add(url);

      // Set viewport for consistent screenshots
      await page.setViewport(options.screenshotSize);

      // Navigate to page with timeout
      const startTime = Date.now();
      await page.goto(url, {
        waitUntil: 'networkidle0',
        timeout: 30000
      });
      const loadTime = Date.now() - startTime;

      // Extract page content for Soul ID analysis
      const pageContent = await this.extractPageContent(page, loadTime);

      // Generate Soul ID
      const soulId = await this.soulAnalyzer.analyzePage(pageContent);

      // Take screenshot
      const nodeId = createNodeId(url);
      const screenshotPath = join(this.screenshotDir, `${nodeId}.png`);

      await page.screenshot({
        path: screenshotPath,
        clip: {
          x: 0,
          y: 0,
          width: options.screenshotSize.width,
          height: options.screenshotSize.height
        }
      });

      // Create node
      const node: SitemapNode = {
        id: nodeId,
        url,
        title: pageContent.title || 'Untitled',
        screenshotPath,
        soulId
      };

      this.nodes.set(nodeId, node);

      // Extract and queue links
      const links = await this.extractLinks(page, url, options);
      this.queueNewLinks(links, depth + 1, nodeId);

      console.log(`✨ Created galaxy node: ${pageContent.title} (Soul: C:${soulId.creativity.toFixed(2)} E:${soulId.ethics.toFixed(2)} R:${soulId.richness.toFixed(2)} UX:${soulId.soulfulUx.toFixed(2)})`);

      return { screenshotTaken: true };

    } finally {
      await page.close();
    }
  }

  /**
   * Extract content from page for Soul ID analysis
   */
  private async extractPageContent(page: Page, loadTime: number): Promise<PageContent> {
    return await page.evaluate((loadTime) => {
      // Extract text content
      const textContent = document.body.innerText || '';

      // Extract title and description
      const title = document.title || '';
      const descriptionMeta = document.querySelector('meta[name="description"]') as HTMLMetaElement;
      const description = descriptionMeta?.content || '';

      // Extract headings
      const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'))
        .map(h => h.textContent || '')
        .filter(h => h.trim().length > 0);

      // Count elements
      const links = document.querySelectorAll('a[href]').length;
      const images = document.querySelectorAll('img').length;

      // Check for transparency elements
      const hasContactInfo = !!(
        document.querySelector('[href^="mailto:"]') ||
        document.querySelector('[href^="tel:"]') ||
        /contact|email|phone/i.test(textContent)
      );

      const hasPrivacyPolicy = !!(
        document.querySelector('a[href*="privacy"]') ||
        /privacy policy/i.test(textContent)
      );

      const hasTermsOfService = !!(
        document.querySelector('a[href*="terms"]') ||
        /terms of service|terms of use/i.test(textContent)
      );

      // Check for UX patterns
      const hasPopups = !!(
        document.querySelector('.popup, .modal, .overlay') ||
        document.querySelector('[class*="popup"], [class*="modal"]')
      );

      const hasAutoplay = !!(
        document.querySelector('video[autoplay], audio[autoplay]')
      );

      // Analyze color scheme (simplified)
      const computedStyle = window.getComputedStyle(document.body);
      const bgColor = computedStyle.backgroundColor;
      const textColor = computedStyle.color;

      let colorScheme: 'light' | 'dark' | 'mixed' = 'light';
      if (bgColor.includes('rgb')) {
        const rgb = bgColor.match(/\d+/g);
        if (rgb) {
          const brightness = (parseInt(rgb[0]) + parseInt(rgb[1]) + parseInt(rgb[2])) / 3;
          colorScheme = brightness < 128 ? 'dark' : 'light';
        }
      }

      // Estimate design complexity
      const elementsCount = document.querySelectorAll('*').length;
      let designComplexity: 'minimal' | 'moderate' | 'complex' = 'moderate';

      if (elementsCount < 100) {
        designComplexity = 'minimal';
      } else if (elementsCount > 500) {
        designComplexity = 'complex';
      }

      return {
        title,
        description,
        textContent,
        headings,
        links,
        images,
        hasContactInfo,
        hasPrivacyPolicy,
        hasTermsOfService,
        loadTime,
        hasPopups,
        hasAutoplay,
        colorScheme,
        designComplexity
      } as PageContent;
    }, loadTime);
  }

  /**
   * Extract links from the current page
   */
  private async extractLinks(
    page: Page,
    currentUrl: string,
    options: Required<CrawlOptions>
  ): Promise<string[]> {

    const links = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('a[href]'))
        .map(a => (a as HTMLAnchorElement).href)
        .filter(href => href && !href.startsWith('javascript:'));
    });

    return links
      .map(link => normalizeUrl(resolveUrl(currentUrl, link)))
      .filter(link => {
        // Must be valid URL
        if (!isValidUrl(link)) return false;

        // Must be in allowed domains
        const linkDomain = extractDomain(link);
        if (!options.includeDomains.includes(linkDomain)) return false;

        // Must not be excluded
        if (shouldExcludeUrl(link, options.excludePatterns)) return false;

        // Must not be already visited
        if (this.visitedUrls.has(link)) return false;

        return true;
      });
  }

  /**
   * Add new links to the queue and create edges
   */
  private queueNewLinks(links: string[], depth: number, sourceNodeId: string): void {
    for (const link of links) {
      const targetNodeId = createNodeId(link);

      // Create edge
      this.edges.push({
        source: sourceNodeId,
        target: targetNodeId
      });

      // Queue for crawling if not already queued
      if (!this.urlQueue.some(item => item.url === link)) {
        this.urlQueue.push({ url: link, depth });
      }
    }
  }

  /**
   * Initialize Puppeteer browser
   */
  private async initBrowser(): Promise<void> {
    this.browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor'
      ]
    });
  }

  /**
   * Reset crawler state for new crawl
   */
  private resetCrawlState(): void {
    this.visitedUrls.clear();
    this.urlQueue = [];
    this.nodes.clear();
    this.edges = [];
  }

  /**
   * Set up screenshot directory
   */
  private setupScreenshotDirectory(): void {
    if (!existsSync(this.screenshotDir)) {
      mkdirSync(this.screenshotDir, { recursive: true });
    }
  }

  /**
   * Clean up resources
   */
  private async cleanup(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
}