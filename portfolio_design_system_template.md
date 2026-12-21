# Portfolio Design System & Template Specification
**Owner:** K Inish Kumar  
**Role:** AI/ML & Full-Stack Developer  
**Style:** Modern Minimalist, High-Contrast Dark Mode (with Light Mode toggle), Subtle Grid Texture, Bento-Style Cards.

---

## 1. Visual Identity & Design Tokens

### Color Palette
Use a single primary accent color (`Electric Blue`) paired with deep slate/navy neutrals for a premium, technical aesthetic.

#### Dark Mode (Default)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#090D16` | Main page background (with subtle `24px x 24px` 3% opacity grid overlay) |
| `--bg-surface` | `#111827` | Cards, navbar backdrop, badges |
| `--bg-surface-hover` | `#1F2937` | Card hover states, secondary button hover |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Card borders, dividers |
| `--text-primary` | `#F8FAFC` | Headings, primary copy |
| `--text-secondary` | `#94A3B8` | Subheadings, descriptions, metadata |
| `--accent-primary` | `#3B82F6` | Primary CTA button, role subtitle, active links |
| `--accent-hover` | `#2563EB` | Primary button hover state |
| `--status-green` | `#10B981` | "Open to Internships" dot & "Recruiter View" indicator |

#### Light Mode (Toggleable)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#F8FAFC` | Main page background |
| `--bg-surface` | `#FFFFFF` | Cards, navbar |
| `--border-subtle` | `#E2E8F0` | Card borders, dividers |
| `--text-primary` | `#0F172A` | Headings, primary copy |
| `--text-secondary` | `#475569` | Descriptions, metadata |
| `--accent-primary` | `#2563EB` | Primary CTA, links |

---

### Typography
Keep it strictly to **2 font families** (loaded via `next/font/google` or Google Fonts for zero layout shift).

* **Primary / UI Font:** `Inter` or `Plus Jakarta Sans` (Weights: 400, 500, 600, 700)
* **Monospace / Tech Tags:** `JetBrains Mono` (Weights: 400, 500) — used for tech stack pills, dates, and code snippets.

| Element | Size (Desktop / Mobile) | Weight | Line Height |
| :--- | :--- | :--- | :--- |
| Hero Name (`H1`) | `3.5rem` / `2.25rem` | `700` | `1.1` |
| Role Positioning | `1.5rem` / `1.25rem` | `600` | `1.3` |
| Section Headings (`H2`) | `1.75rem` / `1.5rem` | `600` | `1.2` |
| Body Copy | `1rem` / `0.95rem` | `400` | `1.6` |
| Tech Tags / Badges | `0.75rem` | `500` | `1.0` |

---

### Spacing, Radius & Motion
* **Max Container Width:** `1200px` centered with `24px` horizontal padding.
* **Border Radius:**
  * Cards & Portrait Frame: `16px` (`rounded-2xl`)
  * Buttons: `8px` (`rounded-lg`)
  * Status Pills & Tech Tags: `9999px` (`rounded-full`)
* **Subtle Animations:**
  * Page load: Gentle fade-in + `12px` upward slide (`duration: 0.4s, ease-out`).
  * Card hover: `border-color` brightens to `rgba(59, 130, 246, 0.4)` and subtle `translateY(-2px)`.
  * Respect `prefers-reduced-motion`.

---

## 2. Page Layout & Section Template

### A. Navigation Bar (Sticky, Glassmorphic)
* **Left:** Custom monogram favicon/logo (`IK` in a `#3B82F6` rounded square) + `K Inish Kumar`.
* **Center:** `Projects` · `Skills` · `Achievements` · `About` · `Contact` (5 items max, understandable in 5 seconds).
* **Right:**
  1. **Recruiter View Toggle** (Pill button with green status dot)
  2. **Light/Dark Theme Toggle** (Sun/Moon icon)
  3. **Resume PDF Button** (Outlined button with document icon, triggers direct PDF download/view)

### B. Hero Section (Above the Fold — 100% Visible Without Scrolling)
2-column grid (`60%` Left / `40%` Right on desktop, stacked on mobile).

* **Left Column:**
  * **Availability Badge:** `● Open to Internships & Entry-Level Roles`
  * **Name:** `K Inish Kumar`
  * **One-Line Positioning:** `AI/ML & Full-Stack Developer` (Accent Blue)
  * **Short Intro (2–3 lines):** *"Building practical software and intelligent web applications end to end — from machine learning systems to clean, scalable interfaces."*
  * **Primary Actions:** `[ View Projects → ]` (Solid Blue) & `[ Download Resume ]` (Outlined)
  * **Social Strip:** Icons + text links for `GitHub`, `LinkedIn`, `LeetCode`, and `inishk3@gmail.com` (with one-click copy).
  * **Quick Stats Bar:** `Expected Grad: 2026` | `Specialization: AI & ML` | `Focus: Full-Stack`
* **Right Column:**
  * **Portrait Card:** High-contrast studio portrait with a dark gradient backdrop (`#1E293B` to `#0F172A`) that blends seamlessly into the dark UI.
  * **Floating Glass Pill (Bottom of Portrait):** `Current Focus: React, Node.js & LLMs`

### C. Featured Projects (3–5 Best Projects)
3-column responsive grid. Each card contains:
1. **Visual:** Compressed `WebP`/`AVIF` screenshot or short demo GIF (`16:10` aspect ratio, `loading="lazy"`).
2. **Title:** Clear project name (e.g., *AI Chat & NLP Engine*).
3. **One-Line Problem Statement:** What it solves and its impact.
4. **Tech Stack Tags:** 3–4 concise pills (e.g., `Python`, `LLMs`, `React`).
5. **Action Links:** `Live Demo ↗` and `GitHub ↗` (plus optional `Case Study` link for your top 1–2 projects).

### D. Skills (Grouped by Category — No Percentage Bars)
Clean 4-column bento grid with category headers and pill badges:
* **Languages:** Python, C++, TypeScript, JavaScript, SQL
* **AI / ML:** PyTorch, Scikit-Learn, LangChain, OpenAI API, Computer Vision
* **Web & Full-Stack:** React, Next.js, Node.js, Express, Tailwind CSS, PostgreSQL
* **Tools & DevOps:** Git, Docker, Vercel, Linux, Postman

### E. Achievements & Milestones
2x2 or 4-column card grid highlighting proof of work:
* **Hackathons:** Wins, finalist placements, and problem statements solved.
* **Certifications:** Relevant AI/ML or Cloud certifications with verification links.
* **NCC Cadet:** Leadership, discipline, and rank/camp highlights.
* **Freelancing:** Real-world client projects delivered and impact.

### F. Short About Section
* 1 concise paragraph (3–4 sentences) covering your B.Tech CSE (AI & ML) journey, what drives your engineering approach, and what kind of team/role you are looking to join.

### G. Contact & Footer
* Direct email CTA (`inishk3@gmail.com`), social links (`GitHub`, `LinkedIn`, `LeetCode`), and a clean copyright line.

---

## 3. "Recruiter View" Feature Spec
When toggled ON in the navbar, the site switches to a stripped-down, high-signal view designed for a 10-second scan:
* Hides decorative graphics, animations, and the portrait.
* Displays a single-column executive summary: Name, Contact Info, **Download Resume PDF** button, Top 3 Projects (with Live/GitHub links), Core Skills, and Education/Achievements.

---

## 4. Recommended Tech Stack & Assets

* **Framework:** Next.js (App Router) or Vite + React
* **Styling:** Tailwind CSS
* **Icons:** `lucide-react` (consistent `1.5px` stroke width) + `simple-icons` (for GitHub, LinkedIn, LeetCode)
* **Animations:** `framer-motion` (keep it subtle)
* **Hosting & Analytics:** Vercel + `@vercel/analytics` (or Plausible)
* **Favicon:** `32x32` and `180x180` PNG/SVG of the `IK` blue monogram.

---

## 5. SEO, Performance & Launch Checklist

- [ ] **Meta Tags:** Set `<title>K Inish Kumar — AI/ML & Full-Stack Developer</title>` and a 150-character `<meta name="description">`.
- [ ] **Open Graph (OG) Image:** Create a `1200x630px` preview card showing your name, role, and dark-mode branding so links look sharp on LinkedIn and WhatsApp.
- [ ] **Image Optimization:** Convert all project screenshots and portrait to `.webp` or `.avif` (< 150KB each) and add descriptive `alt` text.
- [ ] **Lighthouse Audit:** Run Chrome DevTools Lighthouse on Mobile & Desktop — aim for **90+** across Performance, Accessibility, Best Practices, and SEO.
- [ ] **10-Second Friend Test:** Ask a friend to open the live URL on their phone and find your **Resume PDF** and **Best Project** in under 10 seconds.