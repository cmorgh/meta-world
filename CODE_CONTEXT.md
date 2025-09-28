# MetaWorld Ecosystem - Code Context Guide

## Overview

This document provides a comprehensive understanding of the MetaWorld codebase without requiring deep code analysis. It serves as a context guide for AI systems and developers to quickly understand the architecture, relationships, and implementation patterns across all packages.

## Project Structure Context

```
meta-world/                           # Monorepo root
├── packages/
│   ├── sitemap-crawler/             # Package 1: Website Analysis Engine
│   │   ├── src/
│   │   │   ├── types.ts            # Core data structures (SoulId, SitemapData)
│   │   │   ├── utils.ts            # URL processing and validation
│   │   │   ├── soul-analyzer.ts    # AI-powered website assessment
│   │   │   ├── crawler.ts          # Main crawling orchestrator
│   │   │   ├── cli.ts              # Command-line testing interface
│   │   │   └── index.ts            # Package exports
│   │   └── ARCHITECTURE.md         # Detailed package documentation
│   │
│   ├── sitemap-viewer-3d/          # Package 2: Galaxy Visualization
│   │   ├── src/lib/
│   │   │   ├── types.ts            # 3D visualization types
│   │   │   ├── layout.ts           # Force-directed positioning
│   │   │   ├── soul-glyph-generator.ts # Generative art system
│   │   │   ├── SoulGlyph.svelte    # Individual spiritual plaque
│   │   │   ├── GalaxyFrame.svelte  # Page representation
│   │   │   ├── GalaxyConnections.svelte # Link visualization
│   │   │   ├── Galaxy3DViewer.svelte # Main component
│   │   │   └── index.ts            # Package exports
│   │   └── ARCHITECTURE.md         # Detailed package documentation
│   │
│   ├── sitemap-app/                # Package 3: Demo Application
│   │   ├── src/
│   │   │   ├── routes/
│   │   │   │   ├── +layout.svelte  # Navigation and cosmic theme
│   │   │   │   ├── +page.svelte    # Main demo interface
│   │   │   │   ├── about/+page.svelte # Philosophy education
│   │   │   │   └── api/crawl/+server.ts # Crawling endpoint
│   │   │   └── app.css             # Cosmic design system
│   │   └── ARCHITECTURE.md         # Detailed package documentation
│   │
│   └── meta-world-app/             # Package 4: Complete Governance Platform
│       ├── src/
│       │   ├── routes/
│       │   │   ├── +layout.svelte  # Main navigation with auth
│       │   │   ├── +page.svelte    # Universe browser
│       │   │   ├── submit/+page.svelte # Galaxy submission
│       │   │   ├── governance/+page.svelte # Public oversight
│       │   │   └── admin/          # Council dashboard
│       │   ├── lib/
│       │   │   ├── prisma.ts       # Database client
│       │   │   ├── auth.ts         # Authentication service
│       │   │   └── governance.ts   # Democratic curation logic
│       │   ├── stores/
│       │   │   └── auth.ts         # Authentication state
│       │   ├── types/
│       │   │   ├── governance.ts   # Governance type definitions
│       │   │   └── auth.ts         # Authentication types
│       │   └── prisma/
│       │       └── schema.prisma   # Database schema
│       └── ARCHITECTURE.md         # Detailed package documentation
│
├── ARCHITECTURE.md                  # Complete ecosystem architecture
├── README.md                       # Project overview and philosophy
└── CODE_CONTEXT.md                # This file - code understanding guide
```

## Core Concepts and Data Flow

### 1. Soul ID System (Heart of MetaWorld)
```typescript
// Defined in: packages/sitemap-crawler/src/types.ts
interface SoulId {
  creativity: number;    // 0-1: Originality, innovation, unique design
  ethics: number;        // 0-1: Transparency, user respect, no dark patterns
  richness: number;      // 0-1: Content depth, meaningful information
  soulfulUx: number;     // 0-1: Calming vs stressful user experience
}
```

**Implementation Location**: `packages/sitemap-crawler/src/soul-analyzer.ts`
**Key Methods**:
- `assessCreativity()`: Looks for originality vs template patterns
- `assessEthics()`: Scans for dark patterns, privacy policies
- `assessRichness()`: Measures content depth and quality
- `assessSoulfulUx()`: Evaluates stress vs peace in design

### 2. Website to Galaxy Transformation
```typescript
// Defined in: packages/sitemap-crawler/src/types.ts
interface SitemapData {
  nodes: SitemapNode[];    // Individual pages as cosmic entities
  edges: SitemapEdge[];    // Links as energy connections
  rootNodeId: string;      // Central galaxy core
}
```

**Flow**:
1. **Input**: Website URL
2. **Processing**: `packages/sitemap-crawler/src/crawler.ts` → `MetaWorldCrawler.crawl()`
3. **Analysis**: Each page gets Soul ID via `soul-analyzer.ts`
4. **Output**: Complete sitemap with spiritual assessments
5. **Visualization**: `packages/sitemap-viewer-3d/` transforms into 3D galaxy

### 3. Democratic Governance Flow
```typescript
// Defined in: packages/meta-world-app/src/types/governance.ts
interface SubmissionStatus {
  id: string;
  url: string;
  status: 'pending' | 'approved' | 'rejected';
  aiRecommendation?: AIRecommendation;
  reviewNotes?: string;
}
```

**Flow**:
1. **Submission**: `packages/meta-world-app/src/routes/submit/+page.svelte`
2. **AI Analysis**: `packages/meta-world-app/src/lib/governance.ts` → `analyzeSubmissionWithAI()`
3. **Council Review**: `packages/meta-world-app/src/routes/admin/` dashboard
4. **Decision**: `makeCouncilDecision()` with full transparency
5. **Galaxy Creation**: Approved sites become 3D galaxies

## Key Implementation Patterns

### 1. Modular Architecture Pattern
```typescript
// Each package exports clean interfaces
// Example: packages/sitemap-crawler/src/index.ts
export { MetaWorldCrawler } from './crawler';
export { SoulAnalyzer } from './soul-analyzer';
export type * from './types';
```

**Benefits**:
- Independent development and testing
- Clear separation of concerns
- Reusable components across applications
- Incremental deployment capabilities

### 2. Soul-First Design Pattern
```typescript
// Every website analysis starts with Soul ID
// Example: packages/sitemap-crawler/src/crawler.ts
async processPage(url, depth, options) {
  const pageContent = await this.extractPageContent(page, loadTime);
  const soulId = await this.soulAnalyzer.analyzePage(pageContent); // ← Soul assessment first
  // Then technical processing (screenshots, links, etc.)
}
```

**Philosophy**: Spiritual assessment drives all other analysis

### 3. Democratic Decision Pattern
```typescript
// AI informs, humans decide
// Example: packages/meta-world-app/src/lib/governance.ts
async makeCouncilDecision(submissionId, decision, reasoning, decidedBy) {
  // 1. Record human decision (overrides AI)
  // 2. Document reasoning for transparency
  // 3. Create audit trail
  // 4. Notify community
}
```

**Philosophy**: Technology serves democracy, not the reverse

### 4. Cosmic Visualization Pattern
```svelte
<!-- Every 3D element represents spiritual concepts -->
<!-- Example: packages/sitemap-viewer-3d/src/lib/GalaxyFrame.svelte -->
<T.Group {position} scale={[$hoverScale, $hoverScale, $hoverScale]}>
  <!-- Screenshot as window into page soul -->
  <T.Mesh {geometry} {material} />

  <!-- Soul ID as glowing border -->
  <T.Ring material={soulColorMaterial} />

  <!-- Spiritual plaque above frame -->
  <SoulGlyph {soulId} position={[0, 1.5, 0]} />
</T.Group>
```

**Philosophy**: Technology makes the invisible soul visible

## Critical Code Relationships

### 1. Crawler → Viewer Integration
```typescript
// packages/sitemap-crawler produces data for packages/sitemap-viewer-3d
CrawlerOutput: SitemapData → ViewerInput: SitemapData
```

**Key Files**:
- `packages/sitemap-crawler/src/types.ts` (defines SitemapData interface)
- `packages/sitemap-viewer-3d/src/lib/Galaxy3DViewer.svelte` (consumes SitemapData)

### 2. Viewer → Apps Integration
```svelte
<!-- Both demo and main app use the 3D viewer -->
<!-- packages/sitemap-app/src/routes/+page.svelte -->
<Galaxy3DViewer {data} {onNodeClick} />

<!-- packages/meta-world-app/src/routes/+page.svelte -->
<Galaxy3DViewer {data} {onNodeClick} backgroundColor="#0a0a0f" />
```

**Key Pattern**: Same component, different contexts and configurations

### 3. Database → Governance Integration
```typescript
// packages/meta-world-app/prisma/schema.prisma defines governance structure
// packages/meta-world-app/src/lib/governance.ts implements the logic
// packages/meta-world-app/src/routes/ provides the interfaces
```

**Flow**: Schema → Service Layer → UI Components → User Experience

## State Management Patterns

### 1. Authentication Flow
```typescript
// packages/meta-world-app/src/stores/auth.ts
const authStore = createAuthStore();
export const currentUser = derived(authStore, $auth => $auth.user);
export const canAccessAdmin = derived(authStore, $auth =>
  $auth.user?.role === 'admin' || $auth.user?.role === 'council'
);
```

**Usage**: Reactive permissions throughout the application

### 2. Galaxy Loading States
```svelte
<!-- packages/sitemap-app/src/routes/+page.svelte -->
{#if loading}
  <LoadingSpinner />
{:else if error}
  <ErrorMessage />
{:else if galaxyData}
  <Galaxy3DViewer data={galaxyData} />
{/if}
```

**Pattern**: Progressive enhancement with graceful fallbacks

### 3. Governance State
```typescript
// packages/meta-world-app/src/lib/governance.ts
class GovernanceService {
  static async getPendingSubmissions(): Promise<SubmissionStatus[]>
  static async makeCouncilDecision(id, decision, reasoning): Promise<Result>
}
```

**Pattern**: Service layer abstracts database complexity

## Configuration and Customization Points

### 1. Soul ID Weights
```typescript
// packages/sitemap-crawler/src/soul-analyzer.ts
// Customizable assessment criteria
assessCreativity(content): number {
  let score = 0.5; // Base score - adjustable
  // Various creativity indicators with weights
}
```

### 2. 3D Visualization Parameters
```typescript
// packages/sitemap-viewer-3d/src/lib/Galaxy3DViewer.svelte
export let cameraPosition: [number, number, number] = [50, 50, 50];
export let backgroundColor: string = '#0a0a0f';
export let dampingFactor: number = 0.05;
```

### 3. Governance Thresholds
```typescript
// packages/meta-world-app/src/lib/governance.ts
const ethicsThreshold = 0.6;     // Minimum ethics score
const qualityThreshold = 0.7;    // Minimum overall quality
const maxPages = 20;             // Crawling limits
```

## Error Handling Patterns

### 1. Graceful Degradation
```typescript
// packages/sitemap-crawler/src/crawler.ts
try {
  const result = await page.goto(url, { waitUntil: 'networkidle0' });
} catch (error) {
  console.warn(`Failed to load ${url}, continuing with partial data`);
  // Continue processing with what we have
}
```

### 2. User-Friendly Failures
```svelte
<!-- packages/sitemap-app/src/routes/+page.svelte -->
{#if error}
  <div class="error-message">
    <h3>❌ Galaxy Generation Failed</h3>
    <p>{error}</p>
    <button on:click={retryGeneration}>Try Again</button>
  </div>
{/if}
```

### 3. Governance Audit Trails
```typescript
// packages/meta-world-app/src/lib/governance.ts
// All errors and decisions are logged for transparency
await prisma.curationDecision.create({
  data: { submissionId, decision, reasoning, decidedAt: new Date() }
});
```

## Performance Optimization Patterns

### 1. Lazy Loading
```svelte
<!-- packages/sitemap-app/src/routes/+page.svelte -->
{#if showGalaxy}
  {#await import('@sitemap/viewer-3d') then { Galaxy3DViewer }}
    <Galaxy3DViewer {data} />
  {/await}
{/if}
```

### 2. Database Optimization
```typescript
// packages/meta-world-app/src/lib/governance.ts
// Efficient queries with Prisma
const galaxies = await prisma.galaxy.findMany({
  take: limit,
  orderBy: { approvedAt: 'desc' },
  include: { submission: true } // Only include needed relations
});
```

### 3. 3D Rendering Optimization
```typescript
// packages/sitemap-viewer-3d/src/lib/Galaxy3DViewer.svelte
// Level of detail based on distance
const shouldSimplify = distance > SIMPLIFICATION_THRESHOLD;
const geometry = shouldSimplify ? simpleGeometry : detailedGeometry;
```

## Testing and Quality Patterns

### 1. Unit Testing
```typescript
// packages/sitemap-crawler/src/__tests__/utils.test.ts
describe('URL Utilities', () => {
  it('should create consistent IDs for same URL', () => {
    expect(createNodeId('https://example.com')).toBe(createNodeId('https://example.com'));
  });
});
```

### 2. Integration Testing
```typescript
// Test complete crawler flow
it('should generate soul ID for real website', async () => {
  const crawler = new MetaWorldCrawler();
  const result = await crawler.crawl('https://example.com');
  expect(result.success).toBe(true);
  expect(result.data.nodes[0].soulId).toBeDefined();
});
```

### 3. Visual Testing
```svelte
<!-- Component isolation for visual testing -->
<Galaxy3DViewer data={mockSitemapData} />
```

## Security Patterns

### 1. Input Validation
```typescript
// packages/meta-world-app/src/routes/api/crawl/+server.ts
if (!url || typeof url !== 'string') {
  return json({ success: false, error: 'Valid URL required' }, { status: 400 });
}
```

### 2. Authentication Guards
```typescript
// packages/meta-world-app/src/lib/auth.ts
static hasPermission(user: User | null, action: string): boolean {
  if (!user) return false;
  // Role-based access control
}
```

### 3. Database Security
```typescript
// packages/meta-world-app/src/lib/prisma.ts
// Parameterized queries prevent SQL injection
const user = await prisma.user.findUnique({ where: { id: userId } });
```

This code context guide provides the essential understanding needed to work with the MetaWorld ecosystem without requiring deep code analysis. Each pattern and relationship is documented with specific file locations and implementation details, making it easy for AI systems and developers to understand and extend the codebase while maintaining its philosophical coherence and technical integrity.