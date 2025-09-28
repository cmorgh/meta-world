# @sitemap/app

A SvelteKit demonstration application showcasing the MetaWorld sitemap galaxy visualization. This app provides an intuitive interface for exploring websites as immersive 3D cosmic structures.

## Features

### 🌌 **Interactive Galaxy Generation**
- Enter any website URL to create a 3D galaxy visualization
- Real-time crawling with progress indication
- Intelligent screenshot capture and Soul ID analysis
- Smooth transition from URL input to cosmic exploration

### 🎨 **Beautiful UI/UX**
- Cosmic-themed design with gradient backgrounds
- Floating glass-morphism cards
- Smooth animations and transitions
- Responsive layout for all device sizes

### 📊 **Soul ID Visualization**
- Visual representation of creativity, ethics, richness, and soulful UX
- Color-coded dimensions with explanatory legends
- Live statistics display during galaxy exploration

### 🔗 **Seamless Navigation**
- Click frames to visit original pages
- Orbit controls for 3D navigation
- Back-to-demo functionality
- Example URLs for quick testing

## Philosophy Integration

This application embodies the MetaWorld philosophy through:

- **Dual-path experience**: Immediate exploration vs. philosophical understanding
- **Humanistic design**: Technology serves contemplation and discovery
- **Educational approach**: Users learn about Soul ID dimensions
- **Peaceful interaction**: No dark patterns, no stress-inducing elements

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## API Endpoints

### `POST /api/crawl`
Generate a galaxy from a website URL.

**Request:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "nodes": [...],
    "edges": [...],
    "rootNodeId": "..."
  },
  "stats": {
    "pagesProcessed": 10,
    "timeElapsed": 5432,
    "screenshotsTaken": 10
  }
}
```

## Configuration

### Crawl Limits (Demo Optimized)
- **Max Pages**: 15 (for performance)
- **Max Depth**: 2 (keeps scope manageable)
- **Screenshot Size**: 512x512px
- **Excluded Patterns**: admin, login, cart, etc.

### UI Customization
The app uses Tailwind CSS with custom cosmic-themed utilities:

```css
.cosmic-gradient     /* Purple-blue gradient */
.glass-morphism      /* Glassmorphism effect */
.cosmic-button       /* Animated button with shine effect */
.floating-card       /* Elevated card with float animation */
.soul-glow          /* Glowing effect for Soul ID elements */
```

## Pages

### `/` - Main Demo
- Hero section with philosophy introduction
- URL input with validation and examples
- Feature grid explaining capabilities
- Full-screen galaxy viewer when active

### `/about` - Philosophy
- Two-layer architecture explanation
- Soul ID system detailed breakdown
- Intergalactic Republic governance
- Vision and values statement

## Technology Stack

- **Framework**: SvelteKit with TypeScript
- **Styling**: Tailwind CSS with custom cosmic theme
- **3D Rendering**: @sitemap/viewer-3d (Threlte + Three.js)
- **Crawling**: @sitemap/crawler (Puppeteer + AI analysis)
- **Icons**: Lucide Svelte
- **Build**: Vite

## Development

### Project Structure
```
src/
├── routes/
│   ├── +layout.svelte          # Main layout with navigation
│   ├── +page.svelte            # Landing page and demo
│   ├── about/+page.svelte      # Philosophy page
│   └── api/crawl/+server.ts    # Crawling API endpoint
├── components/                 # Reusable components
├── stores/                     # Svelte stores
└── app.css                     # Global styles
```

### Key Components

1. **Layout**: Navigation, cosmic background, footer
2. **Hero Section**: Philosophy introduction and URL input
3. **Galaxy Viewer**: Full-screen 3D visualization
4. **About Page**: Educational content about MetaWorld

### Performance Considerations

- Limited crawl scope for demo responsiveness
- Lazy loading of 3D components
- Optimized animations for smooth interaction
- Error handling for network issues

## Customization

### Adding New Example URLs
Edit the `exampleUrls` array in `+page.svelte`:

```javascript
const exampleUrls = [
  'https://your-site.com',
  'https://another-example.com'
];
```

### Modifying Crawl Settings
Adjust the crawl options in `/api/crawl/+server.ts`:

```javascript
const result = await crawler.crawl(url, {
  maxPages: 20,      // Increase for more comprehensive maps
  maxDepth: 3,       // Go deeper into site structure
  screenshotSize: {
    width: 1024,     // Higher resolution screenshots
    height: 768
  }
});
```

### Custom Themes
Add new color schemes to `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      myTheme: {
        primary: '#your-color',
        secondary: '#another-color'
      }
    }
  }
}
```

## Deployment

This app can be deployed to any SvelteKit-compatible platform:

- **Vercel**: `npm run build && vercel deploy`
- **Netlify**: Configure build command as `npm run build`
- **Node.js**: Use `@sveltejs/adapter-node`

### Environment Variables

For production deployment, consider setting:

```env
# Optional: Limit crawling for server resources
MAX_CRAWL_PAGES=10
MAX_CRAWL_DEPTH=2

# Optional: Screenshot storage
SCREENSHOT_STORAGE_PATH=/tmp/screenshots
```

## Browser Support

- **Modern browsers** with WebGL support
- **Chrome/Edge**: Best performance and features
- **Firefox**: Good support with minor optimizations
- **Safari**: Works with some 3D rendering limitations
- **Mobile**: Responsive design with touch-optimized controls

## Contributing

This demo showcases the MetaWorld philosophy in action. Contributions that enhance the educational value, improve the cosmic aesthetic, or better demonstrate the humanistic web concept are especially welcome.

### Development Guidelines

1. **Philosophy First**: All features should align with MetaWorld values
2. **User Experience**: Prioritize peace and clarity over flashiness
3. **Performance**: Keep the demo responsive and accessible
4. **Education**: Help users understand the deeper vision

## License

MIT License - Part of the MetaWorld ecosystem for building a more beautiful digital universe.