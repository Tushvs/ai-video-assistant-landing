# DECISIONS.md — AI Video Assistant

## 1. Why this approach?

I chose to build the Premium Home Page as a focused React + Vite landing page rather than trying to build a larger product interface. The goal was to demonstrate the product's core idea immediately: asking a question about a video and jumping to the relevant timestamp.

The design uses visual language from video editing and retrieval systems — timestamps, a timeline/scrubber, waveform elements, caption styling, and pipeline stages — instead of relying on a generic SaaS landing-page template. The hero's "Ask → Jump" interaction demonstrates the semantic-query-to-timestamp concept, while the pipeline section explains the actual technologies behind the product.

I also kept the motion system deliberately restrained. The main orchestrated interaction carries the product story, while hover states provide normal UI feedback without turning the page into an animation showcase.

## 2. Time-limit trade-off

I prioritized a polished, responsive landing-page experience over implementing a full production video-query workflow directly inside the page. The page demonstrates the core interaction and explains the real retrieval pipeline, but it does not attempt to reproduce the complete backend experience.

I also chose not to implement dark mode. A partial dark mode would have created an inconsistent visual system, so I preferred to make the light theme fully intentional and polished. With a full week, I would extend the live product interaction, add deeper accessibility testing, and evaluate a properly designed dark theme rather than simply inverting the existing colors.

## 3. AI tools and personal verification

I used AI-assisted development tools to accelerate implementation, including component scaffolding, UI iteration, and debugging. I also used AI assistance while troubleshooting the Vercel deployment configuration.

I personally reviewed and modified the generated implementation, checked the project structure and dependencies, tested the production build, and verified the deployed page. I also diagnosed the Vercel deployment issue by checking the build logs and correcting the project root directory so Vercel could find the project's `package.json`.

The final design decisions, project structure, deployment configuration, and implementation were reviewed by me rather than submitted without understanding how they work.
