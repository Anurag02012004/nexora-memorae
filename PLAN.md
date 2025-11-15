# Memorae Landing Redesign Plan

## Stack
- Vite + React + TypeScript
- Tailwind CSS for rapid, responsive styling
- Framer Motion for subtle entrance animations
- Lucide icons for clean vector graphics

## Layout Structure
1. **Hero Fold**
   - Big typographic headline, supporting copy, hero badges for WhatsApp + Telegram contact info.
   - Floating reminder cards with glassmorphism + gradient glow background.
2. **Mental Load Narrative**
   - Split story cards describing pain points and the relief Memorae provides, paired with illustrative chips.
3. **"No More" Checklist Marquee**
   - Auto-scrolling list of common frustrations to emphasize benefits.
4. **Superpowers Grid**
   - Responsive cards for each core feature (notes, calendars, voice notes, reminders, shared reminders, control center, moving reminders, image-to-order).
   - Each card includes chat transcript snippet for authenticity.
5. **Belief Section**
   - Bold statements (“We don't organize lives, we decompress them”) with accent gradient background.
6. **Testimonial / Proof band**
   - Rotating quotes from fictional users to add social proof.
7. **FAQ**
   - Accordions summarizing main questions (availability, compatibility, privacy, pricing).
8. **Footer mantra**
   - Closing line "You just live. Memorae remembers for you." plus contact info.

## Visual Direction
- Deep space gradient background (#050714 → #0f172a) with aurora accents.
- Soft glass panels with subtle borders and drop shadows.
- Layered starfield + blur orbs for depth.
- Typography: Space Grotesk for headings, Inter for body.
- Micro animations: fade/slide in on scroll, floating hero cards.

## Responsiveness
- Mobile-first column stack.
- Breakpoints: md, lg, xl with CSS grid adjustments.
- Keep text sizes fluid using clamp().

## Accessibility
- Min 4.5:1 contrast on text.
- Provide descriptive alt text for imagery stand-ins.
- Reduce motion toggle via `prefers-reduced-motion`.
