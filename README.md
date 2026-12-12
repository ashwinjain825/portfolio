# Ashwin Jain — Developer Portfolio

Personal developer portfolio built with **Next.js (App Router, Static Export)**, **TypeScript**, **SCSS Modules**, and **Lucide React**, deployed 24/7 on **Firebase Hosting** (`https://ashwin-jain.web.app`) with **zero backend server required**.

## Tech Stack

- **Framework:** Next.js (App Router, `output: "export"` static HTML/CSS/JS)
- **Language:** TypeScript (strict mode)
- **Styling:** SCSS & CSS Modules (`src/styles/_tokens.scss`, `src/styles/_mixins.scss`, component `.module.scss`)
- **Icons:** Lucide React + custom SVG pixel-art sprites
- **Fonts:** Inter, Space Grotesk, JetBrains Mono, Silkscreen (via `next/font/google`)
- **Live Coding Profiles:** Client-side API fetching for LeetCode, CodeChef, Codeforces, and GitHub (`src/utils/codingProfiles.ts`)

## Structure

- `src/data/` — Centralized, editable content modules (`personal.ts`, `projects.ts`, `education.ts`, `experience.ts`, `socialLinks.ts`)
- `src/components/` — Modular UI sections (`LoadingScreen`, `Navbar`, `HomeSection`, `ManifestoReveal`, `ProjectsSection`, `EducationSection`, `ExperienceSection`, `ContactSection`, `Footer`, `AdvancementToast`, `MinecraftArt`, `MinecraftBackground`, `FirebaseAnalytics`)
- `src/context/WorldContext.tsx` — Scroll XP progress, active section tracking, optional Web Audio sound toggle (muted by default), and Advancement Easter egg state
- `scripts/google-apps-script/Code.gs` — Serverless Google Apps Script mailer sending themed dark HTML emails (owner notification + sender auto-reply)
- `firebase.json` & `.firebaserc` — Classic Firebase Hosting config serving the static `out/` build for `ashwin-jain`

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploying to Firebase Hosting (Zero Backend)

```bash
npm run build
npx -y firebase-tools@latest deploy --only hosting
```

## Contact Form HTML Email Setup (Google Apps Script — Free 24/7)

1. Open [Google Apps Script](https://script.google.com) and create a new project.
2. Copy the full contents of `scripts/google-apps-script/Code.gs` into `Code.gs`.
3. (Optional) Run `testTemplates()` once in the editor to authorize Gmail/Mail permissions and preview both dark HTML emails in your inbox.
4. Click **Deploy → New deployment → Web app**, set **Execute as: Me** and **Who has access: Anyone**, and copy the Web App URL (`https://script.google.com/macros/s/.../exec`).
5. Create `.env.local` in this workspace:
   ```env
   NEXT_PUBLIC_CONTACT_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
6. Rebuild and redeploy to Firebase Hosting:
   ```bash
   npm run build
   npx -y firebase-tools@latest deploy --only hosting
   ```

*(Alternatively, `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is also supported if you prefer Formspree. When neither variable is set, the form validates inputs client-side and offers a pre-filled `mailto:ashwinjain825@gmail.com` button.)*
