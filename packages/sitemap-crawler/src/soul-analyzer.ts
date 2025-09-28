/**
 * Soul Analyzer - AI system for evaluating website essence
 * This is the "vision" system that sees beyond algorithmic metrics
 */

import { SoulId } from './types';

export interface PageContent {
  title: string;
  description: string;
  textContent: string;
  headings: string[];
  links: number;
  images: number;
  hasContactInfo: boolean;
  hasPrivacyPolicy: boolean;
  hasTermsOfService: boolean;
  loadTime: number;
  hasPopups: boolean;
  hasAutoplay: boolean;
  colorScheme: 'light' | 'dark' | 'mixed';
  designComplexity: 'minimal' | 'moderate' | 'complex';
}

export class SoulAnalyzer {
  /**
   * Analyzes a page's content and generates a Soul ID
   * This is where the "eye" of the humanistic web looks beyond metrics
   */
  async analyzePage(content: PageContent): Promise<SoulId> {
    const creativity = this.assessCreativity(content);
    const ethics = this.assessEthics(content);
    const richness = this.assessRichness(content);
    const soulfulUx = this.assessSoulfulUx(content);

    return {
      creativity,
      ethics,
      richness,
      soulfulUx
    };
  }

  /**
   * Assess creativity and originality
   * Looks for unique patterns, original content, innovative design
   */
  private assessCreativity(content: PageContent): number {
    let score = 0.5; // Base score

    // Original content indicators
    if (content.textContent.length > 1000) {
      score += 0.1; // Substantial content
    }

    // Unique title and description
    if (content.title && !this.isGenericTitle(content.title)) {
      score += 0.1;
    }

    if (content.description && !this.isGenericDescription(content.description)) {
      score += 0.1;
    }

    // Design innovation indicators
    if (content.designComplexity === 'moderate') {
      score += 0.1; // Balanced, thoughtful design
    } else if (content.designComplexity === 'minimal') {
      score += 0.05; // Intentional minimalism
    }

    // Content structure creativity
    if (content.headings.length > 3 && content.headings.length < 10) {
      score += 0.1; // Well-structured content
    }

    // Penalty for generic patterns
    if (this.hasGenericPatterns(content)) {
      score -= 0.2;
    }

    return Math.max(0, Math.min(1, score));
  }

  /**
   * Assess ethics and user respect
   * Looks for transparency, user respect, absence of dark patterns
   */
  private assessEthics(content: PageContent): number {
    let score = 0.5; // Base score

    // Transparency indicators
    if (content.hasPrivacyPolicy) {
      score += 0.15;
    }

    if (content.hasTermsOfService) {
      score += 0.1;
    }

    if (content.hasContactInfo) {
      score += 0.15;
    }

    // User respect indicators
    if (!content.hasPopups) {
      score += 0.1; // No intrusive popups
    }

    if (!content.hasAutoplay) {
      score += 0.1; // No autoplay content
    }

    // Performance respect (fast loading)
    if (content.loadTime < 3000) {
      score += 0.1;
    } else if (content.loadTime > 5000) {
      score -= 0.1;
    }

    // Dark pattern penalties
    if (this.hasDarkPatterns(content)) {
      score -= 0.3;
    }

    return Math.max(0, Math.min(1, score));
  }

  /**
   * Assess content richness and depth
   * Looks for meaningful, substantial content
   */
  private assessRichness(content: PageContent): number {
    let score = 0.3; // Base score

    // Content volume and structure
    const wordCount = content.textContent.split(/\s+/).length;

    if (wordCount > 500) score += 0.2;
    if (wordCount > 1500) score += 0.1;
    if (wordCount > 3000) score += 0.1;

    // Content organization
    if (content.headings.length >= 3) {
      score += 0.1; // Well-organized content
    }

    // Multimedia balance
    const textToImageRatio = wordCount / Math.max(1, content.images);
    if (textToImageRatio > 50 && textToImageRatio < 500) {
      score += 0.1; // Good text-to-image balance
    }

    // Link richness (but not excessive)
    if (content.links > 5 && content.links < 50) {
      score += 0.1; // Good internal/external linking
    }

    // Quality content indicators
    if (this.hasQualityContentMarkers(content)) {
      score += 0.2;
    }

    return Math.max(0, Math.min(1, score));
  }

  /**
   * Assess soulful user experience
   * Looks for calming, inspiring design vs stressful patterns
   */
  private assessSoulfulUx(content: PageContent): number {
    let score = 0.5; // Base score

    // Design harmony
    if (content.colorScheme === 'light') {
      score += 0.1; // Generally more calming
    } else if (content.colorScheme === 'dark') {
      score += 0.05; // Can be soothing if done well
    }

    if (content.designComplexity === 'minimal') {
      score += 0.15; // Minimalism often more soulful
    } else if (content.designComplexity === 'complex') {
      score -= 0.1; // Complexity can be overwhelming
    }

    // Performance and respect
    if (content.loadTime < 2000) {
      score += 0.15; // Fast, respectful experience
    }

    if (!content.hasPopups && !content.hasAutoplay) {
      score += 0.15; // Peaceful browsing
    }

    // Content quality over quantity
    const wordCount = content.textContent.split(/\s+/).length;
    if (wordCount > 200 && wordCount < 2000) {
      score += 0.1; // Digestible content length
    }

    // Stress-inducing patterns penalty
    if (this.hasStressfulPatterns(content)) {
      score -= 0.2;
    }

    return Math.max(0, Math.min(1, score));
  }

  // Helper methods for pattern detection

  private isGenericTitle(title: string): boolean {
    const genericPatterns = [
      /^(home|welcome|index|main page)$/i,
      /^(coming soon|under construction)$/i,
      /^(untitled|new page|page \d+)$/i
    ];

    return genericPatterns.some(pattern => pattern.test(title));
  }

  private isGenericDescription(description: string): boolean {
    const genericPatterns = [
      /^(lorem ipsum|placeholder|sample text)/i,
      /^(description|meta description|page description)$/i,
      /^.{0,20}$/  // Too short
    ];

    return genericPatterns.some(pattern => pattern.test(description));
  }

  private hasGenericPatterns(content: PageContent): boolean {
    // Check for template-like patterns
    const templateIndicators = [
      /template|theme|wordpress|squarespace/i,
      /placeholder|sample|demo content/i,
      /lorem ipsum|dolor sit amet/i
    ];

    const fullText = `${content.title} ${content.description} ${content.textContent}`;
    return templateIndicators.some(pattern => pattern.test(fullText));
  }

  private hasDarkPatterns(content: PageContent): boolean {
    // Common dark patterns in text content
    const darkPatterns = [
      /limited time|act now|don't miss out/i,
      /other people are viewing|only \d+ left/i,
      /free trial.*credit card required/i,
      /unsubscribe.*difficult|cancel.*phone/i
    ];

    const fullText = `${content.title} ${content.description} ${content.textContent}`;
    return darkPatterns.some(pattern => pattern.test(fullText));
  }

  private hasQualityContentMarkers(content: PageContent): boolean {
    // Indicators of thoughtful, quality content
    const qualityIndicators = [
      /about|mission|vision|philosophy/i,
      /research|study|analysis|insights/i,
      /original|authentic|handcrafted/i,
      /community|collaboration|open source/i
    ];

    const fullText = `${content.title} ${content.description} ${content.textContent}`;
    return qualityIndicators.some(pattern => pattern.test(fullText));
  }

  private hasStressfulPatterns(content: PageContent): boolean {
    // Patterns that create user stress
    const stressPatterns = [
      /urgent|emergency|critical|warning/i,
      /countdown|timer|expires|deadline/i,
      /limited|exclusive|members only/i,
      /act fast|hurry|don't wait/i
    ];

    const fullText = `${content.title} ${content.description} ${content.textContent}`;
    return stressPatterns.some(pattern => pattern.test(fullText)) ||
           content.hasPopups ||
           content.hasAutoplay;
  }
}