# WANGCAI.MEME Design Guidelines

## Design Approach: Reference-Based (Crypto Meme Culture)
Drawing inspiration from playful crypto meme sites with Eastern cultural elements, emphasizing animation-heavy, irreverent design that blends Chinese prosperity symbolism with modern digital culture.

## Core Design Principles
1. **Maximum Playfulness**: Every element should feel animated and alive
2. **Cultural Fusion**: Seamless blend of Eastern mysticism and Western crypto culture
3. **No Subtlety**: Bold, unapologetic use of color, animation, and typography
4. **Perpetual Motion**: Something should always be moving on screen

## Color Palette

### Primary Colors
- **Coral Red**: #FF6B6B - Primary brand color for backgrounds, hero sections, and key CTAs
- **Cream Yellow**: #FFF9C4 - Background color for content sections and text highlights
- **Dark Blue**: #2C3E50 - Primary text color for maximum readability

### Accent Colors
- **Turquoise**: #4ECDC4 - Secondary buttons, links, and accent elements
- **Sky Blue**: #45B7D1 - Hover states and interactive element highlights
- **Orange**: #FF8E53 - Important highlights, numbers, and call-outs

### Usage Guidelines
- Coral red dominates hero and impact sections
- Cream yellow provides breathing room between bold sections
- Never use gradients - flat, bold color blocks only
- High contrast everywhere - no subtle shades

## Typography

### Font Stack
- **Primary Display**: Comic Sans MS, "Comic Neue", cursive (embrace the meme aesthetic)
- **Secondary Display**: Impact, "Arial Black", sans-serif (for emphatic text)
- **Body Text**: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif (for readability)
- **Chinese Text**: "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif

### Type Scale
- **Hero Headline**: text-6xl to text-8xl (96-128px) - Maximum impact
- **Section Headers**: text-4xl to text-5xl (36-48px)
- **Subheadings**: text-2xl to text-3xl (24-30px)
- **Body**: text-lg to text-xl (18-20px) - Larger than typical for visibility
- **Small Text**: text-base (16px) - Never smaller

### Type Treatment
- ALL CAPS for major headlines and emphasis
- Mix English and Chinese characters in same headline for cultural fusion
- Use × symbol to connect concepts (e.g., "CRYPTO × BINANCE × VISION")
- Letter spacing should be tight for Impact font, normal for Comic Sans
- Bold weights preferred over regular throughout

## Layout System

### Spacing Primitives
Use Tailwind units: **4, 8, 12, 16, 24, 32** (p-4, p-8, p-12, etc.)
- Tight spacing (4, 8) for related elements within components
- Medium spacing (12, 16) for component internal structure
- Large spacing (24, 32) between major sections

### Grid Structure
- Single column layout on mobile (no multi-column complexity)
- Full-width sections that bleed to edges
- Content constrained to max-w-7xl centered container
- No traditional grid - organic, flowing layout preferred

### Section Architecture
1. **Hero**: Full viewport height with floating animated stickers overlay
2. **Scrolling Text Banner**: Full-width continuous horizontal scroll
3. **Prosperity Protocol**: Centered content with coral red background
4. **Carousel Section**: Horizontal scrolling cards (auto-scroll infinite loop)
5. **Manifesto**: Dramatic vertical text layout with staggered reveals
6. **Footer**: Simple centered links on yellow background

## Animation Strategy

### Floating Stickers (Hero Section)
- 10+ PNG stickers positioned absolutely across viewport
- Each sticker has unique animation: rotation, floating up/down, gentle sway
- Animation durations: 3-8 seconds for variety
- Use CSS keyframes with infinite loop
- z-index layering creates depth
- Stickers should never leave viewport bounds

### Scrolling Text Banner
- Continuous horizontal marquee animation
- Duplicate content for seamless infinite loop
- Speed: ~30 seconds for full cycle
- Text should include bilingual phrases with emojis
- No pause on hover - perpetual motion

### Hover Effects
- Buttons: Scale up to 105%, subtle rotation (2-5deg), faster transition (200ms)
- Stickers: Scale to 110%, rotate 5-10deg on hover
- Cards: Lift effect with shadow increase
- All transitions use ease-out timing

### Carousel Animation
- Auto-scroll every 3 seconds
- Smooth slide transition (500ms ease-in-out)
- Infinite loop - seamlessly cycle through cards
- Pause on hover for user examination

### Text Reveals
- Stagger fade-in for manifesto text (each word/line delays 100ms)
- Scroll-triggered reveals using Intersection Observer
- Letters should have individual delays for dramatic effect

## Component Library

### Navigation
- Fixed header with semi-transparent background (backdrop-blur)
- Logo left, social icons right, hamburger menu on mobile
- Social icons: X (Twitter), Telegram with brand colors
- Dropdown for "Ecosystem" with bold yellow background

### Buttons
Primary CTA: Coral red background, dark blue text, rounded-full, px-8 py-4
Secondary: Turquoise background, white text
Outline: Transparent with coral red border (for hero over stickers)
All buttons get scale + rotation on hover

### Cards (Carousel)
- Aspect ratio 3:4 portrait orientation
- Image fills card completely
- Number badge in top-left (01, 02, 03)
- Title overlay at bottom with semi-transparent dark background
- Bilingual text: English large, Chinese small below

### Stickers
- PNG images with transparent backgrounds
- Size range: 80px to 200px depending on importance
- Cultural symbols: dragons, fans, coins, lucky charms, red envelopes
- Position randomly but artfully across hero section

### Text-as-Image Elements
Manifesto section uses display text sized so large it becomes graphic:
- Single letters or short words span full width
- Extreme font sizes (text-9xl and beyond via custom classes)
- Stacked vertically for dramatic effect
- Mix English and Chinese for visual rhythm

## Images

### Hero Section
**Background**: Solid coral red color - NO hero image, stickers provide visual interest

### Sticker Assets Required
- 10+ Chinese cultural symbol PNGs (transparent background):
  - Dragon motif
  - Paper fan
  - Gold coin with Chinese characters
  - Fortune cat gesture
  - Red envelope (hongbao)
  - Lucky knot
  - Prosperity symbol (福)
  - Bamboo
  - Lantern
  - Firecracker

### Carousel Images
- CZ portrait (crypto figure)
- Wangcai character illustration (dog mascot)
- Animation/motion graphics screenshot
All images should have playful, meme-quality editing

### Image Treatment
- High saturation and contrast
- Slightly pixelated/compressed aesthetic (intentional lo-fi)
- Add colored borders (coral red or turquoise, 4px solid)
- Never use image filters - keep colors punchy

## Accessibility Considerations
- Maintain text contrast ratios despite playful colors
- Provide pause buttons for auto-scrolling content
- Ensure animations respect prefers-reduced-motion
- All interactive elements have clear focus states
- Bilingual content accessible to screen readers with lang attributes

## Responsive Behavior
- Mobile: Stack everything single column, reduce animation complexity
- Tablet: Similar to mobile but larger touch targets
- Desktop: Full animation glory, floating stickers enabled
- Animations scale down on smaller viewports for performance
- Text sizes reduce proportionally but never below text-base

## Performance Notes
- Use CSS animations over JavaScript where possible
- Limit simultaneous animations to 15 elements max
- Optimize sticker PNGs (compress while maintaining transparency)
- Lazy load carousel images
- Use transform and opacity for animations (GPU accelerated)

This design embraces controlled chaos - every element intentionally loud, animated, and attention-grabbing while maintaining usability and brand cohesion.