# @sitemap/viewer-3d - Architecture Documentation

## Overview

The 3D viewer transforms website sitemaps into navigable cosmic galaxies. This isn't just visualization - it's a spiritual interpretation of digital spaces where each page becomes a glowing frame in an infinite universe, connected by streams of energy representing the links between them.

## Core Philosophy

This component embodies the MetaWorld vision of websites as living galaxies:
- **Billboarding Frames**: Pages face the viewer like sunflowers toward the sun
- **Organic Movement**: Damped physics create natural, soothing motion
- **Soul Visualization**: Each page's essence becomes generative art
- **Peaceful Navigation**: Technology serves contemplation, not stimulation

## Architecture Layers

### Layer 1: Type System (`types.ts`)
```typescript
// Defines the vocabulary for 3D spiritual representation
GalaxyViewerProps {
  data: SitemapData          // The website's structural DNA
  onNodeClick?: Function     // Portal to original pages
  showSoulGlyphs: boolean   // Display spiritual plaques
  cameraPosition: [x,y,z]   // Viewing perspective
}

LayoutNode {
  id: string                // Page identifier
  position: NodePosition    // 3D coordinates in space
  node: SitemapNode        // Original page data
  connections: string[]     // Related page IDs
}

SoulGlyphConfig {
  creativity: number        // Affects geometric complexity
  ethics: number           // Influences symmetry and stability
  richness: number         // Controls layer depth
  soulfulUx: number        // Determines animation calmness
}
```

**Purpose**: Establishes how digital content maps to 3D spiritual representation

### Layer 2: Cosmic Layout Engine (`layout.ts`)
```typescript
GalaxyLayoutEngine {
  // Creates natural galactic structure from website hierarchy
  generateLayout(data) -> LayoutNode[] {
    1. Root Page Anchoring     // Center of galaxy at (0,0,0)
    2. Hierarchical Positioning // Depth-based initial placement
    3. Force Simulation        // d3-force-3d for organic spread
    4. Exponential Distribution // Natural cosmic clustering
  }

  // Physics Forces Applied:
  - centeringForce          // Pulls toward galactic core
  - repulsionForce          // Prevents frame overlap
  - linkForce              // Connects related pages
  - exponentialScaling      // Creates natural distance variation
}
```

**Purpose**: Transforms flat website structures into natural 3D cosmic distributions

### Layer 3: Soul Glyph Generator (`soul-glyph-generator.ts`)
```typescript
SoulGlyphGenerator {
  // Transforms Soul ID into unique generative art
  generateGlyph(soulId) -> {
    geometry: GlyphGeometry    // 3D vertex data
    animation: AnimationConfig // Movement parameters
    texture: ImageData        // Visual pattern
  }

  // Soul ID → Visual Mapping:
  creativity → geometric complexity (3-8 sided patterns)
  ethics → symmetry perfection (higher = more regular)
  richness → layer depth (1-4 concentric rings)
  soulfulUx → animation calmness (slower = more peaceful)
}

generateTexture(soulId) -> ImageData {
  // Creates unique radial gradients with overlays
  centerColor = RGB(creativity, ethics, soulfulUx)
  patterns = richness-based overlay complexity
  organicNoise = soulfulUx-influenced texture variation
}
```

**Purpose**: Makes the invisible essence of websites visible through art

### Layer 4: Individual Frame Component (`GalaxyFrame.svelte`)
```typescript
<GalaxyFrame {node} {position} {cameraPosition}>
  // Each page becomes a cosmic entity
  Components:
  - Screenshot Plane        // Visual window into the page
  - Glowing Border         // Soul ID colored illumination
  - Soul Glyph Plaque     // Floating spiritual identifier
  - Title Text            // Always facing viewer

  Behaviors:
  - Billboarding          // Smooth rotation toward camera
  - Hover Effects         // Scale and glow on interaction
  - Click Navigation      // Portal to original page
  - Damped Movement       // Gentle, natural motion
</GalaxyFrame>
```

**Purpose**: Represents individual pages as welcoming cosmic entities

### Layer 5: Connection System (`GalaxyConnections.svelte`)
```typescript
<GalaxyConnections {data} {layoutNodes}>
  // Visualizes relationships between pages
  Features:
  - Flowing Energy Lines   // Animated connections
  - Particle Effects      // Moving light along paths
  - Distance-based Opacity // Far connections fade naturally
  - Shader-based Animation // Smooth energy flow effects

  Rendering:
  - LineSegments Geometry  // Efficient line rendering
  - Custom Shaders        // Energy flow animations
  - Additive Blending     // Luminous appearance
</GalaxyConnections>
```

**Purpose**: Shows the living network of relationships between pages

### Layer 6: Main Orchestrator (`Galaxy3DViewer.svelte`)
```typescript
<Galaxy3DViewer {data} {onNodeClick}>
  // Coordinates the entire cosmic experience
  Initialization:
  1. Layout Generation     // Position all frames in 3D space
  2. Scene Setup          // Camera, lights, background stars
  3. Frame Rendering      // Create all page representations
  4. Connection Drawing   // Link related pages
  5. Control Activation   // Enable user navigation

  User Experience:
  - Loading Animation     // Gentle galaxy formation
  - Orbit Controls       // Smooth camera movement
  - Progressive Loading   // Frames appear organically
  - Error Handling       // Graceful failure states
</Galaxy3DViewer>
```

**Purpose**: Creates the complete immersive galaxy experience

## Visual Design Philosophy

### Color Psychology
```typescript
// Soul ID dimensions map to emotional colors
creativity: '#ff6b6b'    // Warm red for passion and innovation
ethics: '#51cf66'        // Green for trust and growth
richness: '#ffd43b'      // Gold for value and depth
soulfulUx: '#748ffc'     // Purple for spirituality and calm
```

### Animation Principles
- **Damped Motion**: All movements use spring physics for natural feel
- **Organic Timing**: Staggered animations prevent mechanical feel
- **Peaceful Pace**: Slower animations promote contemplation
- **Responsive Feedback**: Hover states provide gentle acknowledgment

### Spatial Organization
- **Central Root**: Home page anchored at galactic center
- **Hierarchical Depth**: Pages spread based on link distance
- **Natural Clustering**: Related content forms constellation groups
- **Breathing Room**: Adequate spacing prevents visual overwhelm

## 3D Rendering Architecture

### Scene Hierarchy
```
<Canvas>
  <PerspectiveCamera />
  <AmbientLight />
  <Stars />              // Cosmic background
  <OrbitControls />      // User navigation

  <Group opacity={sceneOpacity}>
    {#each layoutNodes as node}
      <GalaxyFrame />    // Individual page
    {/each}

    <GalaxyConnections /> // Inter-page links

    <RootIndicator />     // Central galaxy core
  </Group>
</Canvas>
```

### Performance Optimizations
- **Level of Detail**: Distant frames use simplified geometry
- **Frustum Culling**: Only render visible frames
- **Texture Streaming**: Load screenshots on demand
- **Animation Throttling**: Reduce updates for distant objects
- **Memory Management**: Dispose unused geometries and textures

## Integration Points

### Data Input
```typescript
// Consumes sitemap data from crawler
interface SitemapData {
  nodes: SitemapNode[]     // All website pages
  edges: SitemapEdge[]     // Link relationships
  rootNodeId: string       // Starting page identifier
}
```

### Event Output
```typescript
// Communicates with parent applications
Events:
- nodeClick: {node}      // User clicked a frame
- nodeHover: {node, hovered} // Mouse over/out
- layoutComplete: {nodes} // Galaxy positioning finished
```

### Customization API
```typescript
// Flexible configuration for different contexts
Props:
- showSoulGlyphs         // Toggle spiritual elements
- enableOrbitControls    // Allow camera movement
- backgroundColor        // Scene atmosphere
- dampingFactor          // Movement responsiveness
- cameraPosition         // Initial viewpoint
```

## Advanced Features

### Soul Glyph System
Each page gets a unique visual identity based on its spiritual assessment:

```typescript
// Geometric complexity from creativity
sides = 3 + creativity * 5        // 3-8 sided patterns

// Symmetry from ethics
symmetryNoise = (1 - ethics) * 0.2 // Higher ethics = more perfect

// Animation from soulful UX
pulseSpeed = soulfulUx > 0.7 ? 0.5 : 1.0 + (1 - soulfulUx) * 2
```

### Billboarding Physics
Frames always face the camera with smooth, natural movement:

```typescript
// Calculate target rotation toward camera
targetQuaternion.setFromRotationMatrix(lookAtMatrix)

// Smooth interpolation (the "sunflower effect")
currentQuaternion.slerp(targetQuaternion, dampingFactor)
```

### Force-Directed Layout
Uses 3D physics simulation to create organic galaxy structure:

```typescript
Forces:
- Link Force: Connects related pages like springs
- Charge Force: Prevents overlap through repulsion
- Center Force: Maintains galactic coherence
- Custom: Exponential distribution for natural spread
```

## Development Workflow

### Component Testing
```bash
# Isolated component development
npm run dev:components

# Visual regression testing
npm run test:visual

# Performance profiling
npm run profile:3d
```

### Debugging Tools
- **Performance Monitor**: Frame rate and render time tracking
- **Layout Visualizer**: Debug force simulation in real-time
- **Soul Glyph Preview**: Test generative art variations
- **Camera Position Logger**: Record optimal viewing angles

## Platform Considerations

### Browser Compatibility
- **WebGL Support**: Required for 3D rendering
- **Performance Scaling**: Adaptive quality based on device
- **Mobile Optimization**: Touch-friendly controls and reduced complexity
- **Fallback Options**: 2D representation for incompatible devices

### Accessibility
- **Keyboard Navigation**: Tab through frames and activate
- **Screen Reader Support**: Descriptive labels for 3D elements
- **Motion Sensitivity**: Option to reduce animations
- **High Contrast**: Alternative color schemes for visual impairments

## Future Enhancements

### Enhanced Visualization
- **Temporal Dimension**: Show website evolution over time
- **Traffic Flows**: Animate user journey patterns
- **Content Clustering**: Group similar pages automatically
- **Multi-Galaxy Views**: Compare multiple websites simultaneously

### Interactive Features
- **Galaxy Editor**: Manually adjust frame positions
- **Tour Mode**: Guided exploration of website structure
- **Annotation System**: Add notes to frames and connections
- **Collaboration**: Multi-user galaxy exploration

### Technical Evolution
- **Ray Tracing**: Enhanced lighting and reflections
- **Physics Simulation**: More realistic movement and collisions
- **Procedural Content**: Generated cosmic backgrounds and effects
- **AI Assistance**: Intelligent camera positioning and tour suggestions

This 3D viewer transforms the abstract concept of website structure into a tangible, navigable universe. It's not just about making data pretty - it's about helping humans intuitively understand the shape and soul of digital spaces through spatial and artistic metaphors that resonate with our deepest patterns of perception.