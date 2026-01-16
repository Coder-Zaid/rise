# RISE Mentorship Institute

A premium, modern education and mentorship platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Premium Dark Theme**: Apple-inspired design with sophisticated animations
- **Micro-Interactions**: Rich hover effects, typewriter animations, and parallax depth
- **Responsive Design**: Mobile-first approach with CSS clamp() for perfect scaling
- **Performance Optimized**: 60fps animations with cubic-bezier easing
- **Accessibility**: Reduced motion support and semantic HTML
- **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS, shadcn/ui

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Variables
- **UI Components**: shadcn/ui
- **Animations**: Custom CSS with cubic-bezier easing
- **Images**: Next.js Image optimization
- **Build**: Vercel-ready

## 📁 Project Structure

```
RISE/
├── app/                    # Next.js app directory
│   ├── globals.css         # Global styles and animations
│   ├── layout.tsx          # Root layout
│   └── page.tsx           # Home page
├── components/              # React components
│   ├── ui/                # Reusable UI components
│   │   ├── premium-button.tsx
│   │   ├── typewriter-text.tsx
│   │   ├── parallax-tilt.tsx
│   │   ├── count-up.tsx
│   │   ├── mouse-spotlight.tsx
│   │   └── animated-gradient-bg.tsx
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   └── sections/           # Page sections
│       ├── HeroSection.tsx
│       ├── ValueHighlights.tsx
│       ├── ProgramsSection.tsx
│       ├── MentorshipStatement.tsx
│       ├── DirectorsDesk.tsx
│       ├── FacultySection.tsx
│       └── ResultsSection.tsx
├── public/                 # Static assets
└── package.json           # Dependencies and scripts
```

## 🎨 Design System

### Color Palette
- **Background**: `#020617` (Deep slate)
- **Primary Text**: `#F8FAFC` (Near white)
- **Secondary Text**: `#94A3B8` (Muted slate)
- **CTA Orange**: `#F97316` (Vibrant orange)
- **Border**: `rgba(148, 163, 184, 0.15)` (Subtle)

### Typography
- **Headings**: Modern grotesk with clamp() scaling
- **Body**: Clean sans-serif with responsive sizing
- **Animations**: Typewriter effects and breathing text

### Micro-Interactions
- **Buttons**: Scale 1.03, glow rings, press-down animation
- **Cards**: Lift effects, animated borders, content slides
- **Icons**: Breathing animation, hover rotation
- **Text**: Letter spacing tightens, subtle breathing
- **Navigation**: Animated underlines, scroll compression

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd RISE

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
```

## 🎯 Key Features

### Premium Animations
- **Typewriter Effect**: Smooth character-by-character reveal
- **Parallax Tilt**: Mouse-following 3D image rotation
- **Count-Up Numbers**: Animated statistics with cubic-bezier easing
- **Gradient Background**: Animated canvas-based color mesh
- **Mouse Spotlight**: Subtle cursor-following glow

### Responsive Design
- **CSS Clamp()**: Perfect text scaling across all devices
- **Mobile-First**: Optimized for touch interactions
- **Fluid Grids**: Adaptive layouts for every screen size

### Performance
- **60fps Animations**: RequestAnimationFrame for smooth motion
- **Optimized Images**: Next.js Image with lazy loading
- **Minimal Bundle**: Tree-shaken and code-split
- **Cubic-Bezier Easing**: Natural, premium feel

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Netlify
```bash
# Build
npm run build

# Deploy .next folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Performance

- **Lighthouse Score**: 95+ Performance
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

---

Built with ❤️ for premium education experiences
