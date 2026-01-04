# Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

How to Customize
Replace Logo: In Navbar.tsx, replace the div containing "G" with an <img src="/your-logo.svg" />.
Change Colors: Edit tailwind.config.ts under theme.extend.colors.git. Change the hex codes to match your brand.
Update Content: Edit the text inside Hero.tsx, Features.tsx, and CTA.tsx.
Animations: I used framer-motion (the initial, animate, whileInView props). You can adjust duration and easing in those component files.
Key Features Implemented
Sticky Navbar: With backdrop blur (mimics GitHub).
Bento Grid: In the Features section using CSS Grid and Shadcn Cards.
CSS Animation: The Marquee component uses pure CSS @keyframes defined in the Tailwind config for infinite scrolling without heavy JS libraries.
Responsive: Fully responsive grid using Tailwind's md:, lg: breakpoints.
Interactive Elements: Accordions (Radix) for FAQs, Buttons with hover states, Input fields with focus rings.
Dark Mode Ready: While currently light-themed (like the GitHub homepage), the structure uses Tailwind tokens that easily support dark mode (bg-white vs bg-gray-900).