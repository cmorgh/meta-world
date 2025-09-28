# MetaWorld - The Intergalactic Republic

The complete MetaWorld application featuring the world's first AI-human hybrid governance system for curating digital experiences. This is where websites become galaxies, and the community democratically decides what deserves a place in the humanistic web.

## Vision

MetaWorld represents a new paradigm for digital curation - one that values human creativity, ethical design, and soulful experiences over pure algorithmic optimization. Through the **Intergalactic Republic**, we've created a governance system that balances AI intelligence with human wisdom.

## Architecture: The Two-Layer Web

### Layer 1: The Machine Web
The current internet - powerful, efficient, optimized for machines. Essential and valuable, but limited in perceiving human nuance.

### Layer 2: The Humanistic Web (MetaWorld)
A curated layer that enriches the machine web with:
- **Soul ID Analysis**: AI-powered assessment of creativity, ethics, richness, and soulful UX
- **Democratic Governance**: Human oversight through elected council representatives
- **3D Visualization**: Websites as navigable cosmic structures
- **Community Curation**: Quality over quantity through collaborative judgment

## The Intergalactic Republic

### Governance Model
1. **AI Soul Analysis**: Initial website assessment using trained transformer models
2. **Democratic Elections**: Every approved galaxy gets one vote (equality by design)
3. **Council Oversight**: Elected representatives make final curation decisions
4. **Full Transparency**: All decisions logged and publicly visible

### Key Principles
- **Merit-based through AI**, **Democratic through humans**
- **One galaxy, one vote** (no algorithmic weighting)
- **Quality over popularity**
- **Justice by design**

## Features

### 🌌 **Universe View**
- Browse approved galaxies as interactive 3D cosmic structures
- Search and filter by Soul ID dimensions
- Real-time statistics and governance metrics
- Smooth transitions between grid and universe views

### 🏛️ **Democratic Governance**
- Community submission system
- AI-powered initial analysis
- Council review and decision making
- Election system for representative selection
- Transparent decision logging

### 🎨 **Soul ID System**
Four dimensions that capture website essence:
- **Creativity**: Originality, innovation, unique design
- **Ethics**: Transparency, user respect, absence of dark patterns
- **Richness**: Content depth, meaningful information
- **Soulful UX**: Calming vs stressful user experience

### 🔒 **Secure Administration**
- JWT-based authentication for council members
- Role-based permissions (admin, council, user)
- Protected admin dashboard
- Session management and security

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Git

### Setup

1. **Clone and Install**
```bash
git clone <repository-url>
cd meta-world/packages/meta-world-app
npm install
```

2. **Database Setup**
```bash
# Create PostgreSQL database
createdb metaworld

# Copy environment file
cp .env.example .env

# Edit .env with your database URL
DATABASE_URL="postgresql://username:password@localhost:5432/metaworld"

# Generate Prisma client and push schema
npx prisma generate
npx prisma db push
```

3. **Development Server**
```bash
npm run dev
```

The application will be available at `http://localhost:5174`

## Project Structure

```
src/
├── routes/
│   ├── +layout.svelte              # Main navigation and layout
│   ├── +page.svelte                # Universe view (main page)
│   ├── submit/+page.svelte         # Galaxy submission form
│   ├── governance/+page.svelte     # Public governance info
│   ├── admin/                      # Council dashboard
│   └── api/                        # Server-side endpoints
├── lib/
│   ├── prisma.ts                   # Database client
│   ├── auth.ts                     # Authentication service
│   └── governance.ts               # Governance logic
├── stores/
│   └── auth.ts                     # Authentication store
├── types/
│   ├── governance.ts               # Governance type definitions
│   └── auth.ts                     # Auth type definitions
└── components/                     # Reusable UI components
```

## API Endpoints

### Public Endpoints
- `GET /api/galaxies` - List approved galaxies
- `GET /api/governance/stats` - Public governance statistics
- `POST /api/submit` - Submit website for review

### Admin Endpoints (Requires Authentication)
- `GET /api/admin/submissions` - List pending submissions
- `POST /api/admin/decisions` - Make curation decisions
- `GET /api/admin/council` - Council member management

### Authentication
- `POST /api/auth/login` - Council member login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/validate` - Validate session token

## Governance Workflow

### 1. Website Submission
```javascript
// User submits website
POST /api/submit
{
  "url": "https://example.com",
  "description": "A creative portfolio showcasing ethical design"
}
```

### 2. AI Analysis
- Automatic crawling using @sitemap/crawler
- Soul ID generation for all pages
- Overall assessment and recommendation
- Background processing with status updates

### 3. Council Review
- Council members review AI analysis
- Human judgment on nuanced cases
- Final approve/reject decision
- Reasoning documentation for transparency

### 4. Galaxy Creation
- Approved sites become galaxies
- Full sitemap processing and storage
- Soul Glyph generation for visual identity
- Integration into the universe view

## Configuration

### Environment Variables
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/metaworld"
JWT_SECRET="your-secure-jwt-secret"
ADMIN_EMAIL="admin@metaworld.app"
ADMIN_PASSWORD="secure-password"
NODE_ENV="development"
```

### Customization

#### Soul ID Weights
Adjust AI analysis in `src/lib/governance.ts`:

```javascript
const overallScore = (
  avgSoulId.creativity * 0.3 +      // Adjust weights
  avgSoulId.ethics * 0.4 +          // Ethics weighted higher
  avgSoulId.richness * 0.2 +
  avgSoulId.soulfulUx * 0.1
);
```

#### UI Themes
Customize colors in `tailwind.config.js`:

```javascript
colors: {
  metaworld: {
    primary: '#667eea',    // Main brand color
    secondary: '#764ba2',  // Secondary brand
    accent: '#f093fb'      // Accent highlights
  }
}
```

## Deployment

### Production Setup

1. **Database Migration**
```bash
npx prisma generate
npx prisma migrate deploy
```

2. **Environment Configuration**
```bash
# Set production environment variables
DATABASE_URL="postgresql://..."
JWT_SECRET="production-secret"
NODE_ENV="production"
```

3. **Build and Deploy**
```bash
npm run build
npm run preview  # Test production build
```

### Platform Deployment

#### Vercel
```bash
npm run build
vercel deploy
```

#### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## Monitoring and Analytics

### Governance Metrics
- Submission approval/rejection rates
- Council member activity
- Community engagement statistics
- Soul ID distribution analysis

### Performance Monitoring
- Galaxy loading times
- 3D rendering performance
- Database query optimization
- User session analytics

## Security Considerations

### Authentication Security
- JWT tokens with secure expiration
- Password hashing with bcrypt
- Session invalidation on logout
- Role-based access controls

### Data Protection
- Input validation and sanitization
- SQL injection prevention via Prisma
- XSS protection through framework defaults
- CSRF protection for state-changing operations

### Rate Limiting
- Submission throttling (5 per day per IP)
- Crawling limits (10 requests per hour)
- API endpoint protection
- DDoS mitigation strategies

## Contributing

### Development Guidelines

1. **Philosophy First**: All features must align with MetaWorld values
2. **Democratic Process**: Major changes should be discussed with community
3. **Code Quality**: TypeScript strict mode, comprehensive testing
4. **Performance**: Maintain smooth 3D experiences across devices
5. **Accessibility**: Universal design principles

### Contribution Process

1. Fork the repository
2. Create a feature branch
3. Implement changes with tests
4. Submit pull request with detailed description
5. Participate in code review process

## Community

### Getting Involved
- **Submit Galaxies**: Help curate quality websites
- **Council Elections**: Run for governance positions
- **Code Contributions**: Improve the platform
- **Documentation**: Help others understand the vision
- **Philosophy**: Contribute to the humanistic web discussion

### Support
- GitHub Issues for bug reports
- Discussions for feature requests
- Discord community for real-time chat
- Documentation wiki for guides

## License

MIT License - Building a more beautiful digital universe through democratic governance and recognition of human creativity.

## Acknowledgments

This project builds upon the foundational work of the entire MetaWorld ecosystem:
- `@sitemap/crawler` - Intelligent website analysis
- `@sitemap/viewer-3d` - 3D galaxy visualization
- `@sitemap/app` - Demonstration application

Together, these components create a complete vision for how we can enhance the web experience while preserving its essential democratic and creative spirit.

---

*"In MetaWorld, every website is a world, every connection is a relationship, and every decision is made with both artificial intelligence and human wisdom. This is how we build a digital civilization that serves contemplation, creativity, and the human soul."*