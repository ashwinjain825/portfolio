# Ashwin Jain — Developer Portfolio

Personal developer portfolio built with **Next.js (App Router, Static Export)**, **TypeScript**, **SCSS Modules**, and **Lucide React**, configured to run 24/7 on **Firebase Hosting** with **zero backend server required**.

## Tech Stack

- **Framework:** Next.js (App Router, `output: "export"` static HTML/CSS/JS)
- **Language:** TypeScript (strict mode)
- **Styling:** SCSS & CSS Modules (`src/styles/_tokens.scss`, `src/styles/_mixins.scss`, component `.module.scss`)
- **Icons:** Lucide React + custom SVG pixel-art sprites
- **Fonts:** Inter, Space Grotesk, JetBrains Mono, Silkscreen (via `next/font/google`)

## Structure

- `src/data/` — Centralized, editable content modules (`personal.ts`, `projects.ts`, `education.ts`, `experience.ts`, `socialLinks.ts`)
- `src/components/` — Modular UI sections (`LoadingScreen`, `Navbar`, `HomeSection`, `ManifestoReveal`, `ProjectsSection`, `EducationSection`, `ExperienceSection`, `ContactSection`, `Footer`, `AdvancementToast`, `MinecraftArt`, `MinecraftBackground`)
- `src/context/WorldContext.tsx` — Scroll XP progress, active section tracking, optional Web Audio sound toggle (muted by default), and Advancement Easter egg state
- `firebase.json` — Classic Firebase Hosting config serving the static `out/` build

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploying to Firebase Hosting (Zero Backend)

1. Build the static export into `out/`:
   ```bash
   npm run build
   ```
2. Preview locally with the Firebase Hosting emulator (optional):
   ```bash
   npx -y firebase-tools@latest emulators:start --only hosting
   ```
3. Deploy to Firebase Hosting:
   ```bash
   npx -y firebase-tools@latest deploy --only hosting
   ```

## Optional Contact Form Relay (Client-Side)

Because this site exports purely static assets for 24/7 serverless Firebase Hosting, the Contact form supports a static third-party form endpoint via `.env.local`:

```env
NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

Without `NEXT_PUBLIC_FORMSPREE_ENDPOINT`, the form validates inputs client-side and prompts visitors with a pre-filled `mailto:ashwinjain825@gmail.com` button so it never fakes a delivery.
