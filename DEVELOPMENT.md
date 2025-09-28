# MetaWorld Development Guide

This guide outlines the step-by-step development process for the MetaWorld ecosystem, based on the philosophical foundation established in our conversations.

## Architecture Overview

The MetaWorld ecosystem consists of four interconnected packages:

1. **@sitemap/crawler** - Intelligent website crawling with Soul ID analysis
2. **@sitemap/viewer-3d** - 3D galaxy visualization component
3. **@sitemap/app** - Demo SvelteKit application
4. **meta-world-app** - Main application with Intergalactic Republic governance

## Development Phases

### Phase 1: Foundation (Current)
- [x] Project structure setup
- [x] Package configurations
- [x] Database schema design
- [ ] Core crawler implementation
- [ ] Basic 3D viewer component

### Phase 2: Core Functionality
- [ ] Soul ID AI model implementation
- [ ] Complete crawler with screenshot capture
- [ ] 3D galaxy rendering with Threlte
- [ ] Force-directed layout algorithm
- [ ] Soul Glyph generative art system

### Phase 3: User Experience
- [ ] Landing page with dual paths
- [ ] Universe View implementation
- [ ] Individual Galaxy View
- [ ] In-world navigation system
- [ ] Live search functionality

### Phase 4: Governance System
- [ ] Submission system
- [ ] Admin dashboard
- [ ] Council election system
- [ ] Curation workflow
- [ ] Transparency features

### Phase 5: Polish & Launch
- [ ] Performance optimization
- [ ] Security hardening
- [ ] Documentation completion
- [ ] Community guidelines
- [ ] Open source preparation

## Key Implementation Notes

### Soul ID AI Model
The Soul ID system requires training a Transformer model on:
- **Creativity**: Originality, innovation, unique design patterns
- **Ethics**: Transparency, user respect, absence of dark patterns
- **Richness**: Content depth, information quality
- **Soulful UX**: Calming vs. stressful user experience

### 3D Visualization Principles
- **Billboarding**: All frames face the camera with damped rotation
- **Force-directed layout**: Natural galactic structure emergence
- **Soul Glyph**: Generative art representing each site's essence
- **Uniform plaque design**: Visual equality regardless of Soul ID

### Governance Philosophy
- **One galaxy, one vote**: Democratic equality
- **AI assists, humans decide**: Hybrid decision-making
- **Transparency**: All decisions logged and visible
- **Merit-based curation**: Quality over popularity

## Development Commands

```bash
# Setup (run once)
./scripts/setup.sh

# Development
npm run dev                    # Start main app
npm run dev --workspace=@sitemap/app  # Start demo app

# Building
npm run build                  # Build all packages
npm run typecheck             # Type check all packages

# Database (PostgreSQL required)
cd packages/meta-world-app
npx prisma db push           # Push schema to database
npx prisma studio            # Open database browser
```

## Environment Setup

### Required Software
- Node.js 18+
- PostgreSQL 14+
- Git

### Environment Variables
Create `.env` files in the appropriate packages:

```env
# packages/meta-world-app/.env
DATABASE_URL="postgresql://user:password@localhost:5432/metaworld"
```

## Contributing Guidelines

1. **Philosophy First**: All contributions must align with MetaWorld's core values
2. **Code Quality**: TypeScript strict mode, comprehensive testing
3. **Documentation**: Clear comments and updated documentation
4. **Accessibility**: Universal design principles
5. **Performance**: Smooth 3D experience on various devices

## Next Steps

The immediate focus should be on implementing the crawler package, as it forms the foundation for all other components. The Soul ID AI model will require significant research and training data preparation.

Each package can be developed independently while maintaining the shared interfaces defined in the type definitions.