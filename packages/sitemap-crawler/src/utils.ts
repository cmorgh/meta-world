/**
 * Utility functions for URL processing and validation
 */

export function createNodeId(url: string): string {
  // Create a hash-based ID from URL for consistent identification
  let hash = 0;
  if (url.length === 0) return hash.toString();

  for (let i = 0; i < url.length; i++) {
    const char = url.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }

  return Math.abs(hash).toString(36);
}

export function normalizeUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    // Remove fragment and normalize
    urlObj.hash = '';
    // Remove trailing slash unless it's the root
    if (urlObj.pathname !== '/') {
      urlObj.pathname = urlObj.pathname.replace(/\/$/, '');
    }
    return urlObj.toString();
  } catch {
    return url;
  }
}

export function isSameDomain(url1: string, url2: string): boolean {
  try {
    const domain1 = new URL(url1).hostname;
    const domain2 = new URL(url2).hostname;
    return domain1 === domain2;
  } catch {
    return false;
  }
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function resolveUrl(baseUrl: string, relativeUrl: string): string {
  try {
    return new URL(relativeUrl, baseUrl).toString();
  } catch {
    return relativeUrl;
  }
}

export function shouldExcludeUrl(url: string, excludePatterns: string[] = []): boolean {
  const urlObj = new URL(url);

  // Common exclusions
  const commonExclusions = [
    /\.(pdf|doc|docx|xls|xlsx|ppt|pptx|zip|rar|tar|gz)$/i,
    /\.(jpg|jpeg|png|gif|svg|ico|webp)$/i,
    /\.(mp3|mp4|avi|mov|wmv|flv)$/i,
    /^mailto:/i,
    /^tel:/i,
    /^javascript:/i,
    /#/,
    /\?.*search/i,
    /login|logout|register|signin|signup|auth/i
  ];

  // Check common exclusions
  for (const pattern of commonExclusions) {
    if (pattern.test(url)) {
      return true;
    }
  }

  // Check custom exclusions
  for (const pattern of excludePatterns) {
    if (new RegExp(pattern, 'i').test(url)) {
      return true;
    }
  }

  return false;
}

export function extractDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}