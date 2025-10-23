# Little Moon (小月亮) - Panda Conservation Movement

## Overview

Little Moon (小月亮) is a crypto meme culture website celebrating the baby panda from Chongqing Zoo who turned 100 days old. The project is a playful, animation-heavy single-page application that blends Eastern panda conservation with crypto culture. The site serves as a promotional landing page for a panda-themed meme token, emphasizing maximum visual impact through constant motion, bold colors, and Chinese cultural elements with full bilingual support (English/Chinese).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for client-side routing (lightweight alternative to React Router).

**State Management**: TanStack React Query (v5) for server state management and data fetching. No global state management library is used as the application is primarily presentational.

**UI Component Library**: Radix UI primitives with custom shadcn/ui styling. The design system follows a highly customized color palette based on "crypto meme culture" aesthetics:
- Primary colors: Coral Red (#EF4444), Gold Yellow (#FFD700), Black (#000000), Cream (#FFF9C4)
- Background color: Coral Red (HSL: 5 85% 65%) - matches reference site exactly
- Accent colors: Turquoise, Sky Blue, Orange
- Typography: System sans-serif fonts for clean readability (Roboto, Helvetica Neue, Arial) with Noto Sans SC for Chinese characters; Bebas Neue/Oswald/Montserrat for display text (bold, dramatic, but refined)

**Styling Approach**: 
- Tailwind CSS for utility-first styling with custom configuration
- CSS variables for theming (HSL-based color system)
- Custom animations defined in Tailwind config for perpetual motion effects
- Design philosophy: "No subtlety" - bold, flat colors, heavy animation, maximum contrast

**Component Architecture**:
- Presentational components in `/client/src/components`
- Page components in `/client/src/pages`
- Reusable UI primitives in `/client/src/components/ui` (shadcn/ui)
- Example components for development/testing in `/client/src/components/examples`

**Key Components** (October 2025 - Latest Update):
- `NavigationHeader`: Fixed header with centered social media icons (Twitter, Instagram, TikTok - Telegram removed - enlarged to h-7 w-7 in w-14 h-14 buttons), language selector (EN/中文 toggle), and JOIN button on right. Social links: Instagram (https://www.instagram.com/p/DQB5adFieRN/), TikTok (https://v.douyin.com/kHJMtQ6ynh8/)
- `ManifestoTextSection`: Dramatic manifesto display with alternating red/black backgrounds with grid/diagonal patterns, scroll reveal animations, multi-line animated text sections using SOLID GOLD text (text-accent) with black textShadow (no transparent shimmer effect)
- `AutoScrollCarousel`: Auto-scrolling image carousel with numbered cards (01, 02, 03), pause on hover, smooth transitions, carousel indicators, and rightward auto-scroll direction with motion blur
- `CarouselCard`: Individual carousel card with image, numbered badge, bilingual titles, and hover scale effects
- `AnimatedWord`: Flexible animated word component used in ManifestoTextSection for word-by-word fade-in animations with hover effects
- `FloatingSticker`: Panda-themed floating stickers (transparent backgrounds) with mouse parallax effects using custom hooks
- `HeroSection`: Main hero section with large solid gold title (text-accent with black textShadow using AnimatedTitle), floating panda/bamboo/Chinese calligraphy stickers, and grid pattern background (30x30px grid overlay). Uses 5 new panda images:
  - `image-removebg-preview (43)_1761154899341.png`: Bamboo silhouette
  - `image_1761155038707.png`: Cute panda face
  - `image-removebg-preview (42)_1761154910362.png`: Fortune (福) character in gold with decorative border
  - `image-removebg-preview (44)_1761154896869.png`: Restore (復) character with red border
  - `image-removebg-preview (45)_1761154948867.png`: Chinese coin silhouette
- `ProsperitySection`: Compact information section with temple image, bilingual content, border-4 accent frame, rotate(-2deg) initial state that straightens to rotate(0deg) on hover (700ms transition)
- `SupplySection`: Total supply display with dramatic 3D text shadows (8-layer depth), bracketed by yellow separator bars (h-2 bg-accent) top and bottom, diagonal lines pattern background
- `ScrollingBanner`: Infinite scrolling text banner with 12s animation speed (faster), large text (text-2xl-4xl), rightward motion, rotate(-1.5deg) initial state that straightens to rotate(0deg) on hover, pauses animation and changes text from yellow to white on hover
- `LittleMoonGallery`: Photo gallery section showcasing 5 real photos of Little Moon (小月亮) playing with her toys at Chongqing Zoo. Features:
  - Responsive grid layout: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
  - Each photo has border-4 border-accent, shadow-xl, hover-elevate interaction
  - Staggered fadeIn animations (0.3s to 0.7s delays) for progressive reveal
  - Bilingual title/subtitle/caption describing "precious moments" and "favorite toys"
  - 5 individual photos: Little Moon with toys, lying down, playing with pink toy, with photo background, and with pink bird toy
  - Positioned between AutoScrollCarousel and ManifestoTextSection
- `DexscreenerSection`: Redesigned section with bg-grid-pattern background, very large dramatic title (text-9xl = 128px), large VIEW CHART button, bilingual subtitle
- `Footer`: Redesigned footer with bg-diagonal-lines background pattern, large bold title (text-5xl with textShadow), copyright text (text-2xl), and large scroll-to-top button (w-16 h-16 with h-8 w-8 icon)

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js.

**API Structure**: RESTful API pattern with routes prefixed by `/api`. Currently minimal backend implementation with placeholder route registration.

**Session Management**: Configured for connect-pg-simple (PostgreSQL session store), though not actively implemented in current codebase.

**Development Setup**: 
- Vite middleware integration for HMR in development
- Custom logging middleware for API request/response tracking
- Error handling middleware with status code normalization

**Build Process**: 
- Frontend: Vite builds to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js` as ESM

### Data Storage

**Database**: PostgreSQL via Neon serverless driver (@neondatabase/serverless).

**ORM**: Drizzle ORM with Drizzle Kit for migrations.

**Schema Design**: Currently minimal - single `users` table with:
- UUID primary key (auto-generated)
- Username (unique, not null)
- Password (not null)
- Schema validation via Drizzle Zod integration

**Storage Abstraction**: 
- `IStorage` interface defines CRUD operations
- `MemStorage` implementation provides in-memory storage (development/testing)
- Database storage implementation would follow the same interface

**Migration Strategy**: Drizzle Kit manages schema migrations in `/migrations` directory using `db:push` command.

### External Dependencies

**UI & Design**:
- Radix UI components (accordion, dialog, dropdown, tooltip, etc.)
- shadcn/ui component system (customized)
- Tailwind CSS with PostCSS
- System fonts: system-ui, Roboto, Helvetica Neue, Arial, Noto Sans SC (Chinese characters)
- Display fonts: Bebas Neue, Oswald, Montserrat, Arial Black
- Lucide React for icons (Languages, ChevronDown, etc.)
- React Icons Font Awesome 6 for social media icons (FaXTwitter, FaInstagram, FaTiktok)

**Animation & Interaction**:
- Embla Carousel React for carousel functionality (removed in favor of custom implementation)
- CSS animations via Tailwind (custom keyframes for float, floatSlow, spin360, wiggle, scroll, fadeIn, slideUp, scaleIn, pulse, pulseSubtle)
- **DRAMATIC gold-shine effect** (October 2025): Filter-based animation for golden text that "shines like real gold"
  - Peak brightness: 2.2x (220% of normal)
  - Peak saturation: 1.5x with contrast 1.2x
  - Triple-layer golden glow using drop-shadow filters (15px, 30px, 45px radii)
  - Animation duration: 1.8s ease-in-out infinite
  - Applied via .text-bright-shimmer class to all golden text elements
  - Preserves inline text-shadow styles while adding dramatic glow effect
- Class Variance Authority (CVA) for component variant management
- Custom infinite-loop carousel with boundary reset logic for seamless rightward scrolling
- **ScrollingBanner positioning** (October 2025): Wrapped in pt-24 div to account for fixed NavigationHeader, ensuring banner appears between header and HeroSection

**Form Handling**:
- React Hook Form for form state management
- Hookform Resolvers for validation integration
- Zod for schema validation (integrated with Drizzle)

**Development Tools**:
- Replit-specific plugins: cartographer, dev-banner, runtime-error-modal
- TypeScript for type safety across frontend and backend
- ESBuild for backend bundling

**Database & Backend**:
- Neon Database serverless PostgreSQL
- Drizzle ORM + Drizzle Zod for type-safe database operations
- Express.js with TypeScript support

**Asset Management**:
- Images stored in `/attached_assets/` (generated_images/ and direct uploads)
- Custom Vite alias for asset imports (`@assets`)
- Content markdown files for reference/documentation
- Panda-themed floating sticker images for HeroSection (5 images: bamboo, panda face, fortune character, restore character, Chinese coin)
- Carousel images featuring Little Moon panda content
- LittleMoonGallery real photos (5 images): Little Moon with toys, lying down, playing with pink toy/mask, with photo background, with pink bird toy (image_1761156960240.png through image_1761156990931.png)

**Internationalization (i18n)**:
- Full bilingual support: English and Chinese (Simplified)
- `LanguageContext`: React context for global language state management
- `useTranslation` custom hook: Provides translated strings based on current language
- Language preference persisted in localStorage
- All major components support bilingual content: NavigationHeader, HeroSection, ManifestoTextSection, ProsperitySection, SupplySection, DexscreenerSection, Footer, AutoScrollCarousel, LittleMoonGallery
- Language selector in navigation header with visual feedback for active language

**Deployment Considerations**:
- **Vercel Deployment**: Fully configured and ready for Vercel deployment
  - `vercel.json`: SPA configuration with rewrites and cache headers
  - `.vercelignore`: Optimized file exclusions for build
  - `VERCEL_DEPLOYMENT.md`: Complete deployment guide
  - Build command: `npm run build` (outputs to `dist/public`)
  - No environment variables required for static deployment
- Environment variable: `DATABASE_URL` required for database connection (if backend used)
- Separate build outputs for client (static) and server (bundled JS)
- Production mode uses built static assets served by Express (Replit) or static hosting (Vercel)