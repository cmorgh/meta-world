/**
 * Soul Glyph Generator
 * Creates unique generative art representing each website's spiritual essence
 */

import type { SoulId } from '@sitemap/crawler';
import type { SoulGlyphConfig } from './types';

export interface GlyphGeometry {
  vertices: Float32Array;
  colors: Float32Array;
  indices: Uint16Array;
}

export interface GlyphAnimationConfig {
  rotationSpeed: number;
  pulseFrequency: number;
  colorShiftSpeed: number;
  morphingSpeed: number;
}

export class SoulGlyphGenerator {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;

  constructor() {
    // Create a canvas for generating glyph textures
    if (typeof window !== 'undefined') {
      this.canvas = document.createElement('canvas');
      this.canvas.width = 256;
      this.canvas.height = 256;
      this.ctx = this.canvas.getContext('2d');
    }
  }

  /**
   * Generate a unique Soul Glyph based on Soul ID
   * Each dimension affects different visual parameters
   */
  generateGlyph(soulId: SoulId): {
    geometry: GlyphGeometry;
    animation: GlyphAnimationConfig;
    texture: ImageData | null;
  } {
    const config: SoulGlyphConfig = {
      creativity: soulId.creativity,
      ethics: soulId.ethics,
      richness: soulId.richness,
      soulfulUx: soulId.soulfulUx
    };

    return {
      geometry: this.generateGeometry(config),
      animation: this.generateAnimationConfig(config),
      texture: this.generateTexture(config)
    };
  }

  /**
   * Generate geometric pattern based on Soul ID
   */
  private generateGeometry(config: SoulGlyphConfig): GlyphGeometry {
    const vertices: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];

    // Base complexity from creativity (more creative = more complex geometry)
    const complexity = Math.floor(3 + config.creativity * 5); // 3-8 sides
    const layers = Math.floor(1 + config.richness * 3); // 1-4 layers

    let vertexIndex = 0;

    for (let layer = 0; layer < layers; layer++) {
      const layerRadius = 0.8 - (layer * 0.2); // Concentric layers
      const layerOpacity = 1.0 - (layer * 0.3);

      // Ethics affects symmetry (higher ethics = more perfect symmetry)
      const symmetryNoise = (1 - config.ethics) * 0.2;

      for (let i = 0; i <= complexity; i++) {
        const angle = (i / complexity) * Math.PI * 2;

        // Add some organic variation based on soulful UX
        const radiusVariation = config.soulfulUx > 0.5
          ? 1 + Math.sin(angle * 3) * 0.1 // Smooth, organic variation
          : 1 + (Math.random() - 0.5) * symmetryNoise; // More chaotic

        const x = Math.cos(angle) * layerRadius * radiusVariation;
        const y = Math.sin(angle) * layerRadius * radiusVariation;
        const z = (layer - layers/2) * 0.1; // Slight depth variation

        vertices.push(x, y, z);

        // Color based on Soul ID dimensions
        const r = config.creativity; // Red for creativity
        const g = config.ethics; // Green for ethics
        const b = config.soulfulUx; // Blue for soulful UX
        const a = layerOpacity * config.richness; // Alpha for richness

        colors.push(r, g, b, a);

        // Create triangles for filled geometry
        if (i > 0 && layer === 0) {
          indices.push(0, vertexIndex - 1, vertexIndex);
        }

        vertexIndex++;
      }
    }

    // Add center vertex for star pattern
    if (layers > 0) {
      vertices.unshift(0, 0, 0); // Add center at beginning
      colors.unshift(
        config.creativity,
        config.ethics,
        config.soulfulUx,
        config.richness
      );
    }

    return {
      vertices: new Float32Array(vertices),
      colors: new Float32Array(colors),
      indices: new Uint16Array(indices)
    };
  }

  /**
   * Generate animation parameters based on Soul ID
   */
  private generateAnimationConfig(config: SoulGlyphConfig): GlyphAnimationConfig {
    return {
      // Creativity affects rotation speed (more creative = more dynamic)
      rotationSpeed: 0.2 + config.creativity * 1.5,

      // Soulful UX affects pulse (higher = calmer, slower pulse)
      pulseFrequency: config.soulfulUx > 0.7 ? 0.5 : 1.0 + (1 - config.soulfulUx) * 2,

      // Ethics affects color stability (higher ethics = more stable colors)
      colorShiftSpeed: (1 - config.ethics) * 0.5,

      // Richness affects morphing complexity
      morphingSpeed: config.richness * 0.3
    };
  }

  /**
   * Generate texture pattern for the glyph
   */
  private generateTexture(config: SoulGlyphConfig): ImageData | null {
    if (!this.ctx || !this.canvas) return null;

    const ctx = this.ctx;
    const size = this.canvas.width;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);

    // Create radial gradient based on Soul ID
    const gradient = ctx.createRadialGradient(
      size/2, size/2, 0,
      size/2, size/2, size/2
    );

    // Colors based on Soul ID dimensions
    const centerColor = `rgba(${Math.floor(config.creativity * 255)}, ${Math.floor(config.ethics * 255)}, ${Math.floor(config.soulfulUx * 255)}, ${config.richness})`;
    const edgeColor = `rgba(${Math.floor(config.creativity * 128)}, ${Math.floor(config.ethics * 128)}, ${Math.floor(config.soulfulUx * 128)}, 0)`;

    gradient.addColorStop(0, centerColor);
    gradient.addColorStop(1, edgeColor);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    // Add pattern overlay based on richness
    if (config.richness > 0.5) {
      ctx.globalCompositeOperation = 'overlay';
      ctx.strokeStyle = `rgba(255, 255, 255, ${(config.richness - 0.5) * 0.4})`;
      ctx.lineWidth = 1;

      const patternDensity = Math.floor(config.richness * 8) + 2;

      for (let i = 0; i < patternDensity; i++) {
        const angle = (i / patternDensity) * Math.PI * 2;
        const x1 = size/2 + Math.cos(angle) * size * 0.1;
        const y1 = size/2 + Math.sin(angle) * size * 0.1;
        const x2 = size/2 + Math.cos(angle) * size * 0.4;
        const y2 = size/2 + Math.sin(angle) * size * 0.4;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    // Add organic noise for soulful UX
    if (config.soulfulUx > 0.3) {
      ctx.globalCompositeOperation = 'soft-light';
      const imageData = ctx.getImageData(0, 0, size, size);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * config.soulfulUx * 30;
        data[i] = Math.max(0, Math.min(255, data[i] + noise));     // Red
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise)); // Green
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise)); // Blue
      }

      ctx.putImageData(imageData, 0, 0);
    }

    return ctx.getImageData(0, 0, size, size);
  }

  /**
   * Create a data URL from Soul ID for use as texture
   */
  generateTextureDataUrl(soulId: SoulId): string | null {
    const texture = this.generateTexture({
      creativity: soulId.creativity,
      ethics: soulId.ethics,
      richness: soulId.richness,
      soulfulUx: soulId.soulfulUx
    });

    if (!texture || !this.canvas) return null;

    return this.canvas.toDataURL('image/png');
  }

  /**
   * Generate color scheme for UI elements based on Soul ID
   */
  generateColorScheme(soulId: SoulId): {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  } {
    const hue = soulId.creativity * 360; // Creativity determines base hue
    const saturation = 40 + soulId.richness * 40; // Richness affects saturation
    const lightness = soulId.soulfulUx > 0.5 ? 70 : 30; // Soulful UX affects brightness
    const alpha = 0.3 + soulId.ethics * 0.7; // Ethics affects transparency

    return {
      primary: `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`,
      secondary: `hsla(${(hue + 120) % 360}, ${saturation * 0.7}%, ${lightness + 10}%, ${alpha * 0.8})`,
      accent: `hsla(${(hue + 240) % 360}, ${saturation * 0.8}%, ${lightness + 20}%, ${alpha})`,
      background: `hsla(${hue}, ${saturation * 0.3}%, ${lightness > 50 ? 95 : 5}%, 0.1)`
    };
  }
}