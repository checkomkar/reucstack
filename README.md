# ReucStack

Marketing site for ReucStack, an interview outsourcing service. Next.js 15 (App Router), Tailwind CSS 4, GSAP ScrollTrigger and Lenis.

## Run it

    npm install
    npm run dev

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`. The contact form needs it, locally and on the host.

## Analytics

Google Analytics 4 and Microsoft Clarity load only after a visitor allows them. Set the IDs listed in `.env.example`, locally and on the host, then rebuild: they are read at build time. An empty ID switches that tool off, and with neither set the cookie notice does not appear. A sent contact form is recorded as `generate_lead`.

## Where things live

- `src/lib/site.ts`: services, prices, process steps and FAQs. Pages, structured data and `/llms.txt` all read from here, so edit copy once.
- `src/lib/blog-data.ts`: the guides. Change `updated` when you edit one.
- `src/lib/schema.ts`: JSON-LD structured data.
- `src/components/motion/Motion.tsx`: smooth scroll and the `data-parallax`, `data-fill`, `data-draw` and `data-recede` effects.
- `src/components/home/EvidenceScene.tsx`: the transcript-to-scorecard scroll scene.
- `src/app/globals.css`: colours, type and layout.

Light theme: blue marks actions, and marker yellow is reserved for interview evidence. All motion switches off when the visitor prefers reduced motion.
