# Website Design Guidelines & Permanent Rules

## Permanent Website Design Rule — Spacing & Rhythm

**DON'T:** Create excessively large vertical gaps between sections or use unnecessary empty space to make a website appear longer.

**DO:** Maintain consistent, intentional section spacing. Every section should connect naturally to the next, with a balanced rhythm and efficient use of screen space.

## Layout & Visual Depth Standards

- **Section Spacing**: Standardize vertical section padding (`py-14` to `py-20` on desktop, `py-12` to `py-14` on mobile) and avoid oversized `min-height` rules that leave empty vertical voids.
- **Visual Hierarchy & Alignment**: Maintain strict grid alignment across card collections, consistent outer container dimensions, and uniform aspect ratios for media previews.
- **Layered Atmospheric Depth**: Pair deep charcoal/near-black tones with subtle grain/noise texture, radial ambient horizons, and technical grid/dot layers while keeping foreground typography sharp and high-contrast.
- **Typography & Clipping Safety**: When using gradient `bg-clip-text` on large display numerals or tight tracking, include slight horizontal padding (`px-2`–`px-3`) and safe line height (`leading-[1.05]`) so glyph overhangs never clip.
- **Performance & Accessibility**: Respect `prefers-reduced-motion`, keep heavy WebGL/3D scenes lazy-loaded with lightweight mobile alternatives, and reuse installed MagicUI, ReactBits, and GSAP primitives purposefully.
