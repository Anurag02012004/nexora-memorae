# Memorae Landing — Concept Rebuild

This project reimagines the main page of [memorae.ai](https://memorae.ai/en/) with a focus on calm storytelling, mental-load relief, and motion-rich UI details.

## Highlights

- Hero fold with floating reminder cards, WhatsApp/Telegram identity tiles, and layered aurora gradients.
- Live task rail that lists what Memorae is handling behind the scenes plus an AI action grid for automation, rituals, collaboration, and documentation.
- Narrative chapters and a timeline scroll; cards slide from alternating sides as you move down the page.
- Marquee of frustrations to reinforce the “no more mental lists” message.
- Superpower grid with eight conversational flows rendered as glass cards with transcript snippets.
- Belief manifesto and testimonials inside glowing containers, ending with a content-only FAQ and mantra footer.

Stack: Vite + React + TypeScript, Tailwind CSS, Framer Motion, and lucide-react.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173 to view the experience.

## Production build

```bash
npm run build
npm run preview
```

The build step runs TypeScript project references before bundling assets.

## Project structure

- `src/data/content.ts` – copy and structured data for hero cards, task highlights, action grid, journey timeline, story beats, superpowers, beliefs, FAQs, and testimonials.
- `src/App.tsx` – page composition with Framer Motion transitions and Tailwind utility classes.
- `tailwind.config.js` and `src/index.css` – theme tokens, aurora gradients, dot-grid background, and glass utility styles.

## Possible next steps

- Add scroll-triggered parallax for the story section.
- Wire actual WhatsApp/Telegram deep links when allowed and introduce CTA micro-interactions.
- Expand the FAQ into an accordion powered by CMS content.
