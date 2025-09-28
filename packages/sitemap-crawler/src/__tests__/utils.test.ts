/**
 * Tests for utility functions
 */

import {
  createNodeId,
  normalizeUrl,
  isSameDomain,
  isValidUrl,
  resolveUrl,
  shouldExcludeUrl,
  extractDomain
} from '../utils';

describe('Utility Functions', () => {
  describe('createNodeId', () => {
    it('should create consistent IDs for the same URL', () => {
      const url = 'https://example.com/page';
      const id1 = createNodeId(url);
      const id2 = createNodeId(url);
      expect(id1).toBe(id2);
    });

    it('should create different IDs for different URLs', () => {
      const id1 = createNodeId('https://example.com/page1');
      const id2 = createNodeId('https://example.com/page2');
      expect(id1).not.toBe(id2);
    });
  });

  describe('normalizeUrl', () => {
    it('should remove fragments', () => {
      const normalized = normalizeUrl('https://example.com/page#section');
      expect(normalized).toBe('https://example.com/page');
    });

    it('should remove trailing slashes except for root', () => {
      expect(normalizeUrl('https://example.com/page/')).toBe('https://example.com/page');
      expect(normalizeUrl('https://example.com/')).toBe('https://example.com/');
    });
  });

  describe('isSameDomain', () => {
    it('should return true for same domains', () => {
      expect(isSameDomain('https://example.com/page1', 'https://example.com/page2')).toBe(true);
    });

    it('should return false for different domains', () => {
      expect(isSameDomain('https://example.com/page', 'https://other.com/page')).toBe(false);
    });
  });

  describe('shouldExcludeUrl', () => {
    it('should exclude common file types', () => {
      expect(shouldExcludeUrl('https://example.com/file.pdf')).toBe(true);
      expect(shouldExcludeUrl('https://example.com/image.jpg')).toBe(true);
      expect(shouldExcludeUrl('https://example.com/video.mp4')).toBe(true);
    });

    it('should exclude javascript and mailto links', () => {
      expect(shouldExcludeUrl('javascript:void(0)')).toBe(true);
      expect(shouldExcludeUrl('mailto:test@example.com')).toBe(true);
    });

    it('should allow normal pages', () => {
      expect(shouldExcludeUrl('https://example.com/about')).toBe(false);
      expect(shouldExcludeUrl('https://example.com/contact.html')).toBe(false);
    });
  });
});