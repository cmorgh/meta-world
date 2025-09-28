/**
 * Types for the 3D Galaxy Viewer
 */

import type { SitemapData, SitemapNode, SoulId } from '@sitemap/crawler';

export interface GalaxyViewerProps {
  data: SitemapData;
  onNodeClick?: (node: SitemapNode) => void;
  showSoulGlyphs?: boolean;
  enableOrbitControls?: boolean;
  cameraPosition?: [number, number, number];
  backgroundColor?: string;
  enableDamping?: boolean;
  dampingFactor?: number;
}

export interface NodePosition {
  x: number;
  y: number;
  z: number;
}

export interface LayoutNode {
  id: string;
  position: NodePosition;
  node: SitemapNode;
  connections: string[];
}

export interface ConnectionLine {
  sourceId: string;
  targetId: string;
  sourcePosition: NodePosition;
  targetPosition: NodePosition;
}

export interface SoulGlyphConfig {
  creativity: number;
  ethics: number;
  richness: number;
  soulfulUx: number;
}

export interface FrameState {
  position: NodePosition;
  rotation: { x: number; y: number; z: number; w: number }; // Quaternion
  targetRotation: { x: number; y: number; z: number; w: number };
  scale: number;
  opacity: number;
}