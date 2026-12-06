# Osama Omar Alsayed (`osama.dev`) — Kinetic Portfolio

High-craft, responsive portfolio built with **React + TypeScript + Vite + Framer Motion** for **Osama Omar Alsayed** (B.S. in Software Engineering, Middle East University), UAE-based Systems Analyst, Business Analyst, Junior Product Owner & Technical specialist.

## Where to Plug In Your Real Details & Visuals

1. **Email, UAE Phone (`+971...`), LinkedIn & GitHub**:
   Edit `CONTACT_LINKS` in `src/data/portfolioData.ts`.
2. **Servio / Ask MEU Screenshots, ERDs & Flowcharts**:
   - Place `.png`, `.jpg`, `.svg`, or `.webp` assets in `public/diagrams/`.
   - Update `imageSrc` inside `CASE_STUDIES` in `src/data/portfolioData.ts` (e.g., `imageSrc: '/diagrams/servio-erd.png'`).
3. **3rd Case Study Slot (`Next System / Workflow Case Study`)**:
   Locate `id: 'next-case-study'` in `src/data/portfolioData.ts`, set `isPlaceholder: false`, and update the copy and diagram slots.

## Local Commands

```bash
npm install
npm run dev
npm run build
```
