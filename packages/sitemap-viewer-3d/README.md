# @sitemap/viewer-3d

A reusable Svelte component for rendering website sitemaps as interactive 3D galaxies. This component transforms the abstract structure of websites into immersive cosmic visualizations where each page becomes a luminous frame floating in space.

## Philosophy

This viewer embodies the MetaWorld vision of representing the humanistic web as a navigable universe. Each website becomes a galaxy where:

- **Pages are celestial frames** - Glowing rectangular windows showing screenshots
- **Links are energy streams** - Flowing connections between related content
- **Soul Glyphs are spiritual plaques** - Generative art representing each page's essence
- **Natural clustering emerges** - Force-directed layout creates organic galactic structure

## Features

### 🌌 **Immersive 3D Visualization**
- Three.js powered rendering via Threlte
- Smooth camera controls with orbit navigation
- Starfield background for cosmic atmosphere
- Responsive billboarding (frames always face viewer)

### 🎨 **Soul Glyph System**
- Unique generative art for each page based on Soul ID
- Creativity, ethics, richness, and UX reflected in visual patterns
- Animated shaders with pulsing, flowing, and morphing effects
- Color schemes derived from spiritual assessment

### 🔗 **Dynamic Connections**
- Flowing energy lines between linked pages
- Animated particle effects along connection paths
- Hierarchical layout from root page outward
- Exponential distribution for natural galactic spread

### 🌟 **Interactive Elements**
- Click frames to navigate to original pages
- Hover effects with scale and glow animations
- Root page highlighted as central luminous core
- Real-time statistics display

## Installation

```bash
npm install @sitemap/viewer-3d
```

## Basic Usage

```svelte
<script>
  import { Galaxy3DViewer } from '@sitemap/viewer-3d';

  // Your sitemap data from @sitemap/crawler
  const galaxyData = {
    nodes: [...],
    edges: [...],
    rootNodeId: "..."
  };

  function handleNodeClick(node) {
    // Navigate to the page
    window.open(node.url, '_blank');
  }
</script>

<Galaxy3DViewer
  data={galaxyData}
  onNodeClick={handleNodeClick}
  cameraPosition={[50, 50, 50]}
  backgroundColor="#0a0a0f"
/>
```

## Advanced Configuration

```svelte
<Galaxy3DViewer
  data={sitemapData}
  onNodeClick={handleNavigation}
  showSoulGlyphs={true}
  enableOrbitControls={true}
  enableDamping={true}
  dampingFactor={0.05}
  on:nodeClick={handleClick}
  on:nodeHover={handleHover}
  on:layoutComplete={handleLayoutReady}
/>
```

## Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `SitemapData` | required | Sitemap data from crawler |
| `onNodeClick` | `Function` | undefined | Callback for frame clicks |
| `showSoulGlyphs` | `boolean` | true | Display Soul ID visualizations |
| `enableOrbitControls` | `boolean` | true | Enable camera navigation |
| `cameraPosition` | `[number, number, number]` | `[50, 50, 50]` | Initial camera position |
| `backgroundColor` | `string` | `"#0a0a0f"` | Scene background color |
| `enableDamping` | `boolean` | true | Smooth camera movement |
| `dampingFactor` | `number` | 0.05 | Damping strength |

## Events

- `nodeClick` - Fired when a frame is clicked
- `nodeHover` - Fired when hovering over frames
- `layoutComplete` - Fired when galaxy layout is generated

## Architecture

### Core Components

1. **Galaxy3DViewer** - Main orchestrating component
2. **GalaxyFrame** - Individual page representation
3. **SoulGlyph** - Spiritual essence visualization
4. **GalaxyConnections** - Link relationship rendering
5. **GalaxyLayoutEngine** - Force-directed positioning

### Layout Algorithm

The layout engine uses a 3D force-directed simulation:

- **Root node** fixed at center (0,0,0)
- **Hierarchical positioning** based on link depth
- **Force simulation** with attraction, repulsion, and centering
- **Exponential distribution** for natural galactic spread
- **Organic noise** for authentic cosmic randomness

### Soul Glyph Generation

Each page's Soul ID is transformed into generative art:

```typescript
// Creativity affects geometric complexity
const complexity = 3 + creativity * 5; // 3-8 sided patterns

// Ethics affects symmetry perfection
const symmetryNoise = (1 - ethics) * 0.2;

// Richness affects layer depth
const layers = 1 + richness * 3; // 1-4 concentric layers

// Soulful UX affects animation calmness
const pulseFrequency = soulfulUx > 0.7 ? 0.5 : 1.0 + (1 - soulfulUx) * 2;
```

## Performance Considerations

- **Frame limiting** - Large sitemaps automatically optimized
- **LOD system** - Distant frames use simplified geometry
- **Texture streaming** - Screenshots loaded on demand
- **Animation throttling** - Effects scale with performance

## Styling

The component provides CSS custom properties for theming:

```css
.galaxy-viewer {
  --ui-background: rgba(0, 0, 0, 0.8);
  --ui-border: rgba(255, 255, 255, 0.1);
  --text-primary: white;
  --text-secondary: rgba(255, 255, 255, 0.8);
}
```

## Browser Support

- Modern browsers with WebGL support
- Chromium-based browsers recommended for best performance
- Mobile support with performance adaptations

## Philosophy in Practice

This component isn't just a data visualization - it's a meditation on the nature of digital spaces. By representing websites as cosmic structures, we invite users to see the web not as a machine network, but as a living universe of human creativity and connection.

The billboarding frames act like "sunflowers turning toward the sun" - always facing the viewer with welcoming openness. The flowing energy connections show how information and inspiration move between human-created spaces. The Soul Glyphs reveal the spiritual fingerprint of each digital creation.

This is how we transform the machine web into the humanistic web - not by changing the underlying technology, but by changing how we perceive, navigate, and value the connections between us.

## Contributing

This component is part of the open-source MetaWorld ecosystem. Contributions that enhance the spiritual and artistic aspects of web visualization are especially welcome.

## License

MIT License - Building a more beautiful digital universe, together.