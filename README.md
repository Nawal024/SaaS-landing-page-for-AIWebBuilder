# AIWebBuilder - SaaS Landing Page

A complete, production-ready, and accessible SaaS landing page for AIWebBuilder, an AI-powered website builder. Built with React 19, Tailwind CSS 4, and modern web technologies.

## 🚀 Features

### Core Functionality
- **Responsive Design**: Mobile-first approach with seamless adaptation across all devices
- **Theme System**: Light and Dark modes with smooth transitions and system preference detection
- **Accessibility**: WCAG AA compliant with keyboard navigation and ARIA labels
- **SEO Optimized**: Meta tags, Open Graph, structured data (JSON-LD), and semantic HTML
- **Performance**: Optimized images, lazy loading, and efficient animations

### Components
- **Header**: Sticky navigation with backdrop blur and theme toggle
- **Hero Section**: Parallax background with animated counter (0 to 10,000)
- **Features**: 4 interactive cards with modals and micro-animations
- **Testimonials**: Auto-sliding carousel with manual controls and accessibility
- **Pricing**: 3 pricing tiers with hover effects
- **CTA Section**: Sign-up form with validation
- **Footer**: Comprehensive links and social media icons

### Design System
- **Typography**: Poppins for headings, Inter for body text
- **Color Scheme**: 
  - Light: Blue-to-green gradient (#3B82F6 → #10B981)
  - Dark: Neon blue-to-cyan gradient (#60A5FA → #34D399)
- **Animations**: Smooth transitions (0.3s), scroll effects, hover states
- **Accessibility**: Respects `prefers-reduced-motion`

## 📦 Tech Stack

- **Framework**: React 19
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Routing**: Wouter
- **Build Tool**: Vite
- **Language**: TypeScript

## 🛠️ Development

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/aiwebbuilder.git
cd aiwebbuilder

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The development server will start at `http://localhost:3000`

### Available Scripts

```bash
# Development
pnpm dev          # Start dev server with hot reload

# Build
pnpm build        # Create production build
pnpm preview      # Preview production build locally

# Code Quality
pnpm lint         # Run ESLint
pnpm type-check   # Run TypeScript compiler check
```

## 🚢 Deployment

### Deploy to Netlify

1. **Via Netlify CLI**:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
pnpm build

# Deploy
netlify deploy --prod --dir=client/dist
```

2. **Via Netlify UI**:
   - Connect your Git repository
   - Build command: `pnpm build`
   - Publish directory: `client/dist`
   - Environment variables: None required for static build

### Deploy to Vercel

1. **Via Vercel CLI**:
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

2. **Via Vercel UI**:
   - Import your Git repository
   - Framework Preset: Vite
   - Build command: `pnpm build`
   - Output directory: `client/dist`

### Deploy to GitHub Pages

```bash
# Install gh-pages
pnpm add -D gh-pages

# Add to package.json scripts:
# "deploy": "pnpm build && gh-pages -d client/dist"

# Deploy
pnpm deploy
```

### Build Configuration

The project uses Vite for building. Configuration is in `vite.config.ts`:

```typescript
export default defineConfig({
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    minify: 'terser',
    sourcemap: false,
  }
})
```

## 📁 Project Structure

```
aiwebbuilder/
├── client/
│   ├── public/              # Static assets
│   │   └── hero-bg.png     # Hero background image
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── ui/         # shadcn/ui components
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── CTASection.tsx
│   │   │   └── Footer.tsx
│   │   ├── pages/
│   │   │   └── Home.tsx    # Main landing page
│   │   ├── contexts/       # React contexts (Theme)
│   │   ├── hooks/          # Custom hooks
│   │   ├── lib/            # Utilities
│   │   ├── App.tsx         # App entry
│   │   ├── main.tsx        # React entry
│   │   └── index.css       # Global styles
│   ├── index.html          # HTML template
│   └── package.json
├── README.md
└── ideas.md                # Design system documentation
```

## 🎨 Customization

### Changing Colors

Edit `client/src/index.css`:

```css
:root {
  --primary: oklch(0.55 0.22 250);      /* Blue */
  --accent: oklch(0.65 0.20 160);       /* Green */
}

.dark {
  --primary: oklch(0.65 0.22 250);      /* Bright blue */
  --accent: oklch(0.70 0.20 195);       /* Cyan */
}
```

### Changing Fonts

Update Google Fonts in `client/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600&display=swap" rel="stylesheet" />
```

Then update `client/src/index.css`:

```css
body {
  font-family: 'YourFont', sans-serif;
}
```

### Adding/Removing Sections

Edit `client/src/pages/Home.tsx`:

```tsx
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <Features />
        {/* Add your custom section here */}
        <Testimonials />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
```

## ♿ Accessibility

This project follows WCAG 2.1 Level AA standards:

- ✅ Semantic HTML5 elements
- ✅ ARIA labels for interactive elements
- ✅ Keyboard navigation support
- ✅ Focus visible states
- ✅ Color contrast ratios ≥ 4.5:1
- ✅ Respects `prefers-reduced-motion`
- ✅ Screen reader friendly

## 🔒 Security & Privacy

### Client-Side Validation
The sign-up form includes basic email validation. **Important**: In production, you must implement:

- Server-side validation
- Rate limiting
- CAPTCHA/bot protection
- HTTPS enforcement
- Password hashing (if collecting passwords)
- CSRF protection

### Privacy Compliance
- Update Privacy Policy and Terms of Service links in Footer
- Implement cookie consent if using analytics
- Ensure GDPR compliance for EU users
- Add data processing agreements

## 📊 Performance

### Lighthouse Goals
- **Performance**: ≥ 90
- **Accessibility**: ≥ 90
- **Best Practices**: ≥ 90
- **SEO**: ≥ 90

### Optimization Techniques
- Lazy loading images with `loading="lazy"`
- Efficient CSS with Tailwind's purge
- Code splitting with React lazy loading
- Minified production build
- Optimized font loading with `font-display: swap`

### Performance Tips
1. Use modern image formats (WebP, AVIF) for better compression
2. Implement CDN for static assets
3. Enable gzip/brotli compression on server
4. Set proper cache headers
5. Monitor Core Web Vitals

## 🧪 Testing

### Browser Compatibility
Tested and working on:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

### Manual Testing Checklist
- [ ] All navigation links work
- [ ] Theme toggle switches correctly
- [ ] Forms validate properly
- [ ] Modals open and close
- [ ] Carousel auto-plays and manual controls work
- [ ] Responsive on mobile, tablet, desktop
- [ ] Keyboard navigation works
- [ ] Dark mode displays correctly

## 🎯 Production Hardening Checklist

Before going live:

- [ ] Update all placeholder links (social media, footer links)
- [ ] Add real demo video to Hero modal
- [ ] Implement backend for sign-up form
- [ ] Add analytics (Google Analytics, Plausible, etc.)
- [ ] Configure error tracking (Sentry, LogRocket)
- [ ] Set up monitoring and uptime checks
- [ ] Add cookie consent banner if needed
- [ ] Update meta tags with real domain
- [ ] Test on real devices
- [ ] Run Lighthouse audit
- [ ] Set up SSL certificate
- [ ] Configure security headers
- [ ] Add robots.txt and sitemap.xml

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For questions or issues, please open an issue on GitHub or contact support@aiwebbuilder.com

---

**Note**: This is a frontend-only landing page. For full SaaS functionality, you'll need to integrate with a backend service for user authentication, database, and payment processing.
