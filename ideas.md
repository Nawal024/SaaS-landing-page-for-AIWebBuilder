# AIWebBuilder Landing Page - Design System

## Design Philosophy
Modern, professional SaaS landing page with a focus on AI/technology aesthetics. The design emphasizes clarity, accessibility, and visual appeal while maintaining high performance standards.

## Color Palette

### Light Theme
- **Primary**: Blue to Green gradient (#3B82F6 → #10B981)
- **Background**: Clean white (#FFFFFF)
- **Text**: Dark gray (#1F2937)
- **Accent**: Vibrant green (#10B981)
- **Card backgrounds**: Light gray (#F9FAFB)
- **Borders**: Subtle gray (#E5E7EB)

### Dark Theme
- **Primary**: Neon blue gradient (#60A5FA → #34D399)
- **Background**: Deep dark (#0F172A)
- **Text**: Light gray (#F1F5F9)
- **Accent**: Bright cyan (#22D3EE)
- **Card backgrounds**: Slate (#1E293B)
- **Borders**: Slate gray (#334155)

## Typography
- **Headings**: Poppins (600-700 weight) - Modern, geometric, professional
- **Body**: Inter (400-500 weight) - Highly readable, neutral
- **Responsive sizing**: Using clamp() for fluid typography

## Layout Strategy
- **Mobile-first**: Start at 320px, scale up
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Container**: Max-width 1280px with responsive padding
- **Grid system**: CSS Grid for features/pricing, Flexbox for navigation/layout

## Visual Elements
- **Shadows**: Soft, layered shadows for depth
- **Borders**: Rounded corners (8-16px) for modern feel
- **Gradients**: Subtle gradients for CTAs and hero text
- **Backdrop blur**: Semi-transparent header with blur effect
- **Particles**: Subtle animated particles in hero and CTA sections

## Animation Principles
- **Duration**: 0.3s for UI transitions, 0.8s for scroll animations
- **Easing**: ease-in-out for natural feel
- **Respect motion preferences**: Disable animations for users with prefers-reduced-motion
- **Micro-interactions**: Hover states, button clicks, card lifts
- **Scroll animations**: Fade-in effects using AOS library
- **GSAP animations**: Counter animations, chart rotations

## Accessibility Standards
- **Contrast**: WCAG AA minimum (4.5:1 for text)
- **Focus states**: Visible focus rings on all interactive elements
- **Keyboard navigation**: Full keyboard support
- **ARIA labels**: Proper labels for modals, toggles, carousels
- **Semantic HTML**: Proper use of landmarks (header, nav, main, footer)

## Performance Targets
- **Lighthouse Performance**: ≥ 90
- **Lighthouse Accessibility**: ≥ 90
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Image optimization**: WebP/AVIF with lazy loading
- **Code splitting**: Lazy load heavy libraries (GSAP, particles)
