# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React · TypeScript · Tailwind CSS · shadcn-ui · Vite (originally scaffolded in Lovable)

## Users

**Primary:** Recruiters and hiring managers evaluating Jiwon as a software engineering internship or new-grad candidate. They arrive with limited time, compare many candidates, and need to quickly confirm technical depth and differentiation before deciding to reach out.

**Secondary:** Potential collaborators and hackathon teammates who want to understand Jiwon's skills and working style.

**Success for the primary user:** They feel confident enough in Jiwon's abilities to send a message or forward the résumé.

## Product Purpose

A personal portfolio for Jiwon Lee — CS student at Western University (BSc, 2023–2028, GPA 3.5/4.0), currently a Software Engineering Intern at INVENTIS Korea (Seoul, Sep 2026 – Feb 2027). The site showcases real-time data, simulation, full-stack and ML work, and gives recruiters a richer signal than a résumé alone.

What makes it possible to get that signal fast: an AI chat assistant ("Ask my AI") answers questions about Jiwon directly, so visitors who want depth can get it without reading every line.

## Positioning

"The Bullpen": a night at the bullpen. Jiwon follows MLB and builds real-time data and simulation software, so the hero is a working pitch lab where the visitor throws pitches and Jiwon's own fatigue-detection rule (ported from the mlb-platform repo) watches the arm. Projects follow as "The lineup", strongest first. The goal: a reviewer remembers "the portfolio where I threw pitches until his detector pulled the pitcher", and still finds name, strongest work and résumé without touching anything. The in-page AI assistant is the second differentiator: it lets recruiters interrogate the portfolio rather than just scan it. The earlier newspaper frame was retired at the owner's request.

## Operating Context

Viewed primarily on desktop by recruiters with many tabs open. Dark-mode use is plausible (the site supports it). The résumé PDF is a primary export artifact. The site is public and must load fast on a standard corporate network.

## Capabilities and Constraints

**Sections, in order:** Hero with pitch lab, The lineup (projects), Experience, About (portrait, coursework, skills), Ask my AI, Around the league (MLB/AI headlines and Western Webring), Contact with Toronto skyline footer.

**Featured projects (confirmed), in batting order:**
- **Live MLB pitch pipeline** (mlb-platform, solo, 2026) — MLB Stats API → Redpanda → Python consumer → Supabase → Next.js, with a frozen-baseline fatigue detector.
- **RockSim** (solo rebuild 2026; original ROCsim was a Fall 2025 team-of-four course project) — C++20 engine compiled to WebAssembly, four integrators, measured convergence orders 1.02 / 1.01 / 2.00 / 4.00, 84 GoogleTest cases.
- **Kingsbridge Rehab Centre website** (May–Aug 2025) — Next.js 15 with timezone-aware open/closed status, for a practice handling 1,000+ patient visits.

**Also built:** Holy Wars, LinkedOut, Sentimentrix, Pong RL, THOTH, SPOT restaurant management, MLB performance predictor.

**Tech stack of the product itself:** React, TypeScript, Tailwind, shadcn-ui, Vite. Fonts (Big Shoulders Display, Archivo) are self-hosted via @fontsource.

**Distinctive UI elements:** the pitch lab (Canvas 2D pitch physics, live scoreboard, fatigue alert), handcrafted Toronto skyline SVG, baseball-bat cursor over the pitch canvas only, day/night toggle.

**Constraints:** The pitch lab, the AI chat section, the Western Webring mount and the Toronto skyline illustration are identity-defining and must be preserved through any refinement. Claim only verified facts; for RockSim do not claim CUDA kernels, NVIDIA support, GPU models, 60 FPS, Strategy/Factory patterns or adaptive timesteps. Future work is directed by Jiwon per prompt; do not plan builds without explicit instruction.

## Brand Commitments

- Name: **Jiwon Lee** (이지원; handle: JiwiKiwi19 on GitHub)
- Voice: plain, precise, a little baseball. Sentence-case headlines.
- Visual world: painted ballpark steel and a manual scoreboard under lights. Night game: deep cobalt, chalk text, warning-track clay for actions, scoreboard yellow for live numbers only. Day game: cool chalk ground, navy ink, cobalt scoreboard panels.
- Type: Big Shoulders Display for headlines and scoreboard numerals, Archivo for body.

## Evidence on Hand

- GitHub: https://github.com/JiwiKiwi19
- LinkedIn: https://linkedin.com/in/jiwon-lee-7614362ab
- Project source code and screenshots in repo.
- Résumé PDF (linked as /resume.pdf).
- RockSim live demo: https://rock-sim2.vercel.app
- MLB pipeline dashboard: https://mlb-platform-mauve.vercel.app

## Product Principles

1. **Depth over breadth.** Each project shows the hard technical problem solved, not just the stack used.
2. **The bullpen is the brand.** Scoreboard type, ruled slats, and the ballpark palette must hold at every touch point.
3. **Fast to trust.** A recruiter with 90 seconds should be able to confirm Jiwon's level and find the contact link without scrolling the whole page.
4. **AI as genuine utility.** The chat assistant exists to answer real questions, not as a gimmick — it earns its place by actually accelerating a recruiter's decision.

## Accessibility & Inclusion

No specific requirement stated. Standard WCAG 2.1 AA is implied by a public professional portfolio.
