# Design Brief

## Direction

Cool Serene Professional — Modern service showcase with airy, light aesthetic and confident visual hierarchy, featuring deep ocean blue primary with warm amber accents.

## Tone

Elegant minimalism with restrained confidence — clean, editorial energy without cold tech detachment.

## Differentiation

Premium before/after slider with smooth drag interactions and intentional animation choreography transforms visual hierarchy and creates memorable interaction.

## Color Palette

| Token      | OKLCH           | Role                              |
|------------|-----------------|-----------------------------------|
| background | 0.98 0.008 230 | Cool off-white, spacious          |
| foreground | 0.18 0.015 230 | Deep text, high contrast          |
| card       | 1.0 0.004 230  | Elevated card surfaces            |
| primary    | 0.42 0.14 240  | Deep ocean blue, trust & authority|
| accent     | 0.65 0.18 55   | Warm amber, CTAs & highlights     |
| muted      | 0.94 0.01 230  | Subtle dividers & backgrounds     |

## Typography

- Display: Space Grotesk — geometric clarity for headlines and hero text
- Body: Figtree — warm, contemporary readability for paragraphs and UI labels
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base leading-relaxed`

## Elevation & Depth

Subtle shadow hierarchy with layered surfaces: card content elevated with `shadow-card` (8px blur), interactive hover states with `shadow-hover` (16px blur), zero shadows on neutral sections for breathing room.

## Structural Zones

| Zone    | Background       | Border            | Notes                                           |
|---------|------------------|-------------------|-------------------------------------------------|
| Header  | card (1.0 0.004) | border-b subtle   | Fixed, clean, navigation integration            |
| Hero    | background       | none              | Full-width, breathing space                     |
| Service | card (1.0 0.004) | none              | White elevated cards, alternating sections      |
| Slider  | muted/40         | none              | Before/after feature zone, ample padding        |
| Reviews | background       | none              | Testimonial carousel on open canvas             |
| Contact | card (1.0 0.004) | border-t subtle   | Form container with elevated treatment          |
| Footer  | secondary        | border-t subtle   | Grounded visual closure                         |

## Spacing & Rhythm

Spacious density: 48px–64px between major sections, 24px–32px for card grouping, 16px for micro-spacing within components. Rhythm emphasizes breathing room over density, appropriate for showcase context.

## Component Patterns

- Buttons: Warm amber accent background, white text, rounded lg, `shadow-card` at rest + `shadow-hover` on hover, smooth transitions via `transition-slider`
- Cards: White (card token), `rounded-lg`, `shadow-card`, hover lifts to `shadow-hover` with smooth transform
- Service Cards: Icon area with primary accent background, title in display font, description in body
- Before/After Slider: Draggable handle with smooth feedback, semi-transparent overlay on handle, horizontal swipe support, auto-animate on load (fade-in + slide-up)
- Testimonials: 5-star badges inline, quotation marks as subtle typographic accent, carousel with dot navigation

## Motion

- Entrance: Fade-in 0.3s on load, staggered slide-up for content sections
- Hover: Card lifts with shadow transition 0.2s, button scales 1.02 with accent glow
- Slider: Handle follows cursor smoothly, 0.2s cubic-bezier transition on drag release, pulsing accent highlight on initial load draw

## Constraints

- Never use raw hex or rgb colors — all colors via semantic tokens
- Maintain AA+ contrast: foreground/background lightness diff ≥ 0.7, primary/foreground diff ≥ 0.45
- Button text always white/light on colored backgrounds for consistency
- Before/after slider must support touch gestures on mobile
- No full-page gradients; use layered surfaces instead

## Signature Detail

Before/after image comparison slider with premium smooth drag interactions, subtle animation choreography on page load, and semi-transparent visual feedback handle — the differentiating feature that elevates the entire showcase.
