# Visual & Spatial Architecture Report — K Inish Kumar Portfolio

**Live URL:** `https://portfolio-inishkumar.vercel.app/`  
**Audience:** Written for a blind software engineer to construct an exact, mental pixel-level model of the rendered interface — geometry, coordinates, colors, typography, borders, shadows, states, and responsive behavior.  
**Default Mode:** Dark Mode (`data-theme="dark"`). Light Mode (`data-theme="light"`) is toggleable.  
**Primary Reference Viewport:** Desktop `1280 × 720px` (also noting `390 × 844px` mobile breakpoints).

---

## 1. Global Visual System & Coordinate Frame

### Canvas & Grid Texture
- The entire document body sits on a continuous **`24px × 24px` square graph-paper grid** drawn with `1px` vertical and `1px` horizontal CSS linear gradients:
  - **Dark mode background:** `#090D16` (very deep blue-black navy). Grid lines: `rgba(148, 163, 184, 0.045)` — barely perceptible slate hairlines, about 4.5% opacity.
  - **Light mode background:** `#F8FAFC` (cool near-white). Grid lines: `rgba(15, 23, 42, 0.042)`.
- Alternating sections (`Intro Reel`, `Skills`, `About`, and `Footer`) layer a **semi-transparent band** (`--bg-subtle-tint`: `rgba(15, 23, 42, 0.48)` dark / `rgba(241, 245, 249, 0.58)` light) across `100%` viewport width so the grid subtly dims/tints beneath them while remaining visible from top to bottom.
- Horizontal overflow is clipped (`overflow-x: clip`). Nothing scrolls sideways.

### Content Container & Vertical Rhythm
- Every section places content inside a centered column: **`max-width: 1200px`**, horizontal padding **`20px`** below `640px` and **`24px`** at `640px+`.
- At `1280px` viewport width, the content column occupies `x = 40px` to `x = 1240px` (`40px` outer margin on each side; `24px` inner padding places actual text edges at `x = 64px` and `x = 1216px`, leaving **`1152px`** of usable width).
- Standard section vertical padding: **`64px` top and bottom** on mobile (`4rem`), **`80px` top and bottom** on `768px+` (`5rem`). Sections are separated by a single **`1px` horizontal hairline** (`rgba(148, 163, 184, 0.14)` dark / `#E2E8F0` light).

### Color Palette Tokens
| Role | Dark Mode | Light Mode |
| :--- | :--- | :--- |
| Primary canvas | `#090D16` | `#F8FAFC` |
| Card surface | `#111827` (deep charcoal-navy) | `#FFFFFF` |
| Card hover surface | `#1E293B` | `#F1F5F9` |
| Primary ink | `#F8FAFC` (crisp off-white) | `#0F172A` (near-black navy) |
| Secondary / muted ink | `#94A3B8` (cool slate gray) | `#475569` (medium slate) |
| Solid primary button / monogram | `#2563EB` (royal blue, white `#FFFFFF` text, ~5.2:1) | `#2563EB` (white text) |
| Solid primary button hover | `#1D4ED8` | `#1D4ED8` |
| Accent text (links, role, eyebrows) | `#60A5FA` (bright sky blue) | `#1D4ED8` (deep cobalt blue) |
| Availability / success green | `#10B981` | `#047857` |
| Subtle border | `rgba(148, 163, 184, 0.14)` | `#E2E8F0` |
| Strong border | `rgba(148, 163, 184, 0.28)` | `#CBD5E1` |
| Card top inner highlight | `rgba(255, 255, 255, 0.07)` | `rgba(255, 255, 255, 0.90)` |

### Typography
- **UI & Headings:** `Inter` (weights `400`, `500`, `600`, `700`).
  - `h1`: tight tracking `-0.03em`.
  - `h2`: tight tracking `-0.02em`.
  - Body line-height: `1.6`.
- **Monospace / Technical labels:** `JetBrains Mono` (weights `400`, `500`) with `font-variant-numeric: slashed-zero` (zeros have a diagonal slash). Used for section eyebrows, tech pills, dates, metadata, and the Hero proof strip.

### Shared Card Anatomy (`.surface-card`)
- Corner radius: **`16px`**.
- Border: **`1px`** solid `--border-subtle`.
- Depth stack:
  - Top inner highlight: `inset 0 1px 0 rgba(255, 255, 255, 0.07)` (dark) — gives a faint machined glass rim along the top pixel edge.
  - Drop shadow: `0 10px 30px -12px rgba(15, 23, 42, 0.65)` (dark).
- **Interactive hover state (`.surface-card-interactive`):**
  - A `::before` pseudo-element border (`inset: -1px`, `1px solid rgba(59, 130, 246, 0.45)`) fades from `opacity: 0` to `opacity: 1` over `200ms`.
  - Card lifts upward **`2px`** (`translateY(-2px)`).
- **Pointer spotlight (`.spotlight-card`):**
  - Active only on mouse/fine-pointer devices (`hover: hover` and `pointer: fine`) and when reduced motion is off.
  - An `::after` overlay paints a **`260px` radial blue glow** (`rgba(59, 130, 246, 0.12)` dark / `0.08` light) centered exactly at cursor coordinates `(--spot-x, --spot-y)`.

### Focus Ring & Scrollbar
- Keyboard focus (`:focus-visible`): crisp **`2px` solid `#3B82F6` outline**, **`2px` offset**, `6px` border radius.
- Scrollbar: `8px` wide track matching `--bg-primary`, pill-shaped thumb in `--border-strong` turning blue-tinted on hover.

---

## 2. Top-to-Bottom Section Walkthrough

### Band 0 — Sticky Navigation Bar (`<header>`)
- **Position & Dimensions:** Pinned at `top: 0`, full viewport width, **`64px` tall** (`h-16`), `z-index: 50`.
- **Surface:** Frosted translucent background (`rgba(9, 13, 22, 0.86)` dark) with `backdrop-filter: blur(12px)` and a `1px` bottom border.
- **Scroll Progress Bar:** Pinned directly over the bottom border (`bottom: -1px`, `height: 2px`, full width). Linear gradient from `#2563EB` (left) to `#60A5FA` (right), scaled horizontally from `transform-origin: left center` via `scaleX(0 → 1)` as the page scrolls.
- **Three horizontal zones inside the `1200px` container:**
  1. **Left — Brand Link:**
     - `32px × 32px` rounded square (`8px` radius), solid `#2563EB`, white bold centered initials **`IK`** (`12px`).
     - `10px` gap, then **`K Inish Kumar`** (`14px`, weight `600`, primary white ink).
  2. **Center — 5 Navigation Links** (visible at `1024px+` / `lg:flex`):
     - `Projects` · `Skills` · `Achievements` · `About` · `Contact`
     - Each is `14px`, weight `500`, `12px × 6px` pill padding, `8px` radius.
     - Active link (via `IntersectionObserver` scroll spy) gets sky-blue text (`#60A5FA`) and soft blue pill fill (`rgba(37, 99, 235, 0.14)`).
  3. **Right — Action Controls** (`8px` gap between items):
     - **Recruiter View Pill:** Full pill (`rounded-full`), `12px` medium text, `8px` green dot (`#10B981`) on the left, reads `Recruiter View` (`sm+`) or `Recruiter` (mobile). When ON, background turns translucent emerald with green border and green text.
     - **Theme Toggle:** `32px × 32px` square (`8px` radius), `1px` strong border, `15px` sun icon (dark mode) or moon icon (light mode).
     - **Resume PDF Button** (hidden below `640px`): Outlined secondary button (`12px` text, `14px` document icon + `Resume PDF`), `padding: 6px 12px`, `8px` radius.
     - **Mobile Hamburger Button** (visible below `1024px`): `32px × 32px` bordered square with `Menu` / `X` icon. Clicking drops a menu down from `transform-origin: top right` with `160ms` scale/fade-in containing the 5 links plus a full-width blue `Download Resume` button.
- Every button and link uses `white-space: nowrap` — never wraps onto two lines.

---

### Band 1 — Hero Section (`#hero`, `y = 64px` to ~`720px`)
- **Geometry:** Minimum height `calc(100svh - 64px)` so on a `1280 × 720px` laptop screen the entire Hero sits comfortably **above the fold** in one frame. Vertical flex-centered with `48px` top/bottom padding (`py-12` desktop, `py-10` mobile).
- **Atmospheric Layer:** Above the global `24px` grid sits a soft radial blue spotlight centered around the upper-right portrait (`ellipse 65% 58% at 72% 36%`, fading from `rgba(37, 99, 235, 0.15)` down to transparent at `72%`).
- **Grid:** 12-column CSS grid (`gap: 48px` desktop). On mobile, the **portrait stacks first** above the text (`order-1` portrait, `order-2` text). On desktop (`1024px+`), text takes **columns 1–7 (~58%)** and portrait takes **columns 8–12 (~42%)**, right-aligned.

#### Hero Left Column (vertically stacked, left-aligned)
1. **Availability Badge:** Full pill (`rounded-full`), emerald background `rgba(16,185,129,0.12)`, `1px` emerald border, `8px` solid `#10B981` dot + **`Open to Internships`** (`12px`, weight `500`, emerald text).
2. **`16px` below — Name (`<h1>`):** **`K Inish Kumar`** — `53.6px` (`3.35rem`) on desktop, `48px` on tablet, `36px` on mobile; weight `700`; line-height `1.06`; tight `-0.03em` tracking; `#F8FAFC`.
3. **`10px` below — Positioning Line:** **`AI/ML & Full-Stack Developer`** — `24px` desktop / `20px` mobile; weight `600`; `#60A5FA` (dark) / `#1D4ED8` (light).
4. **`16px` below — Intro Paragraph:** `max-width: 576px` (`max-w-xl`), `16px`, line-height `1.625`, `#94A3B8`. 3 lines on desktop:
   > "B.Tech CSE (AI & ML) student building practical software and intelligent web applications — from machine learning workflows to clean, responsive interfaces."
5. **`24px` below — CTA Row** (`12px` horizontal gap, single line):
   - **Primary Button:** Solid `#2563EB`, white text, `padding: 10px 20px`, `8px` radius, blue-tinted drop shadow. Label: **`View Projects →`**.
   - **Secondary Button:** Surface `#111827`, `1px` border `--border-strong`, `#F8FAFC` text. Label: **`[doc icon] Download Resume`**.
6. **`24px` below — Social Strip** (`20px` gap, `14px` weight `500`, `#94A3B8`):
   - `[GitHub icon] GitHub`
   - `[LinkedIn icon] LinkedIn`
   - `[Mail icon] inishk3@gmail.com [Copy icon]` — clicking copies the email and switches text & icon to green **`Copied!`** for `2000ms`.
7. **`20px` below — Proof Strip:**
   - Separated by a `1px` horizontal top hairline (`padding-top: 16px`).
   - `12px` `JetBrains Mono` (slashed zeros), `#94A3B8`:
     > `Published Patent App. (IN202641142647 A1) · Top 3/40 AiMORA 2026 · Secretary, INNOV8 Club`

#### Hero Right Column (Portrait Card)
- Right-aligned `.surface-card` with **`max-width: 360px`** (`340px` mobile), **`12px` inner padding** (`p-3`), `16px` outer corner radius, background radial gradient (`#1E293B → #0F172A → #090D16`).
- Inside sits an **`aspect-[4/5]`** frame (`rounded-xl`, `12px` radius) with a faint `1px` border (`rgba(148,163,184,0.2)`):
  - **`profile.jpg`** (`768 × 1024px`, cropped with `object-cover object-[50%_20%]` — head and upper torso of K Inish Kumar wearing a black blazer, white collared shirt, and small dark name badge on his left lapel, against a **solid white studio backdrop**).
  - **Bottom vignette scrim:** linear gradient overlay from `rgba(9,13,22,0.55)` at the bottom edge fading to transparent at `35%` height.
- **Floating Focus Pill** (`position: absolute; bottom: 20px; left: 20px; right: 20px`):
  - Dark frosted glass rectangle (`rounded-xl`, `rgba(17,24,39,0.86)`, `backdrop-filter: blur(12px)`, `1px` border `rgba(148,163,184,0.28)`), white `#F8FAFC` centered `12px` medium text:
    > `Current Focus: Winning Hackathons & Mastering Skills`
  - *Visual detail observed in screenshot:* At `360px` card width, this string wraps `"Skills"` onto a second centered line. The crisp white studio background of `profile.jpg` contrasts sharply inside the dark rounded card frame (clearly looking like a framed headshot box rather than a blended cutout).

---

### Band 2 — Intro Reel Section (10s Motion Graphics)
- **Band Style:** Semi-transparent `--bg-subtle-tint` so the `24px` grid shows softly through. Vertical padding `48px` mobile / `64px` desktop.
- **Header Row** (`flex`, bottom-aligned, `24px` margin below):
  - Left stack:
    - Eyebrow: `INTRO REEL · 10S` (`12px` uppercase `JetBrains Mono`, sky-blue `#60A5FA`).
    - Heading (`<h2>`): **`Quick Visual Snapshot`** (`24px`, weight `700`).
    - Helper subtitle (`12px`, `#94A3B8`): `Muted by default · tap sound to listen, fades out when you scroll past.`
  - Right control (desktop `768px+` only): Pill-shaped segmented toggle (`rounded-full`, `4px` inner padding) with **`Landscape`** (active blue `#2563EB` pill with white text & monitor icon) and **`Portrait`** (transparent with smartphone icon).
- **Video Player Frame:**
  - Centered `.surface-card` (`#090D16` fill):
    - **Mobile (`<768px`):** Always **`9:16` vertical**, `max-width: 290px`, plays `intro-portrait.mp4` (`720 × 1280`, 720p CRF 18, watermark removed).
    - **Desktop (`>=768px`):** Defaults to **`16:9` widescreen**, `max-width: 896px` (`max-w-4xl`), plays `intro-landscape.mp4` (`1280 × 720`, 720p CRF 18, watermark removed). Toggling to `Portrait` swaps cleanly to `9:16`, `max-width: 320px`.
  - **Visual content inside the reel:** Dark-grid motion graphics featuring the blue `IK` monogram, circular portrait of K Inish Kumar, name & title, and `Open to Internships` badge.
  - **Overlay Controls** (pinned `bottom: 12px; right: 12px`, `8px` gap):
    - Two `36px × 36px` circular frosted dark buttons (`rgba(2,6,23,0.75)`, `1px` border `rgba(148,163,184,0.35)`, white `15px` icon, hover turns `#2563EB`):
      1. **Mute / Unmute** (`VolumeX` by default; `Volume2` when unmuted).
      2. **Play / Pause** (`Pause` while playing; `Play` when paused).
  - Starts **muted**; if unmuted manually, scrolling past (`<35%` visible) fades volume smoothly to `0` over `450ms` and re-mutes. Respects `prefers-reduced-motion` (paused on poster frame).

---

### Band 3 — Featured Projects Section (`#projects`)
- **Band Style:** Transparent over primary `--bg-primary` + `24px` grid. Padding `80px` desktop.
- **Header Block** (`max-width: 672px`, `40px` margin below):
  - Eyebrow: `FEATURED PROJECTS` (`12px` uppercase mono, sky-blue).
  - Heading (`<h2>`): **`Selected Work`** (`30px`, weight `700`).
  - Subtitle (`16px`, `#94A3B8`): *"Engineering projects pulled from my public GitHub repositories with clear scope and individual ownership. Click any screenshot to inspect full size."*
- **Project Cards Grid:** `1 col` mobile, `2 cols` tablet (`768px+`), **`3 equal columns`** desktop (`1024px+`), **`24px` gap** (`gap-6`). At `1152px` inner width, each card is **`368px` wide**. Every card has `.surface-card`, `.surface-card-interactive`, and `.spotlight-card`.
- **Card Anatomy (top to bottom):**
  1. **Visual Slot (`aspect-[16/10]`):** `368 × 230px` at desktop, `1px` bottom border, dark radial backdrop behind slides. Clicking zooms full-size into the **Image Lightbox** (with `document.startViewTransition` morph where supported). On hover, a `28px × 28px` dark circle with a `Maximize2` icon fades in at `top: 10px; right: 10px`, and the image gently scales to `1.015–1.02`.
     - **Card 1 — FORM AI:** Single crisp screenshot (`form-ai.jpg`), `object-cover`, showing FORM AI's dark biomechanics landing page with neon-lime wireframe squat skeleton and `Start Analysis` button.
     - **Card 2 — RescueMesh-AI:** Interactive **4-slide carousel** (`object-contain` vertical Android phone frames with rounded `8px` border centered inside dark radial card). Top-left caption pill shows current screen (`SOS Home Dashboard` / `Radar & Compass Map` / `Offline Mesh Chat` / `Offline Map Download`). Left/right `28px` circular arrows sit vertically centered at edges; bottom-center pill holds 4 indicator dots (active dot widens from `6px` to `14px` in `#3B82F6`).
     - **Card 3 — LunaLearn:** Interactive **5-slide carousel** framed the same way (`Interview Practice` first showing clean light-purple Gemini Live Voice UI, followed by `Workspace Dashboard`, `My Learning`, `My Materials (RAG)`, and `Settings`).
  2. **Content Body (`24px` padding, flex column filling equal height):**
     - Category eyebrow (`12px` mono, sky-blue): e.g., `AI/ML · Computer Vision`, `Top 3 of 40 · AiMORA 2026`, `EdTech · Full-Stack AI`.
     - Title (`18px`, weight `600`).
     - Problem statement (`14px`, `#94A3B8`, line-height `1.625`).
     - **`My role:` callout box:** Nested inset rounded box (`8px` radius, `--bg-subtle` fill, `1px` hairline border, `12px × 8px` padding, `12px` text). Bold primary prefix `My role:` followed by exact individual contributions.
     - Tech stack pills (`JetBrains Mono`, `12px`, `rounded-full`, `10px × 2px` padding, `--bg-subtle` fill).
     - Footer action row pinned to card bottom (`mt-auto`, `1px` top border, `16px` top padding, `16px` gap):
       - **FORM AI:** `Live Demo ↗` (sky-blue) · `GitHub ↗` (slate).
       - **RescueMesh-AI:** `[▶] Demo Video` (sky-blue, opens modal `<video>` player for `demo.mp4`) · `GitHub ↗` (slate).
       - **LunaLearn:** `Live Demo ↗` (sky-blue → `lunalearn-delta.vercel.app`) · `GitHub ↗` (slate).

#### Sub-block: RescueMesh-AI Store-and-Forward Illustration (`MeshDemo.jsx`)
- Positioned `32px` below the 3 project cards (`mt-8`), full `1152px` width, `.surface-card`, `24px` padding.
- **Top header row:** Left eyebrow `RESCUEMESH-AI · STORE-AND-FORWARD` (`11px` uppercase mono), title **`Illustration of store-and-forward`** (`14px` semibold). Right side: compact **`[↺] Replay`** secondary button.
- **Diagram area** (nested `--bg-subtle` box, `rounded-xl`, `16px` padding):
  - Inline SVG (`viewBox="0 0 600 170"`, `max-width: 576px` centered).
  - **Left:** `Phone A` (vertical rounded rectangle `68 × 114px`, top speaker notch, stationary at `x = 80, y = 26`).
  - **Right:** `Phone B` (same dimensions, at `x = 452, y = 26` when online; slides right to `x = 486` and dims to `opacity: 0.55` when offline).
  - **Link line** connecting phones at `y = 82`: solid blue (`#3B82F6`) when connected; dashed red (`#EF4444`, `6 6` dasharray) with a centered red circle `×` icon when disconnected.
  - **5-Step Storyboard (~8 seconds, runs once on scroll into view):**
    1. `0.0s` — Connected; blue message card slides from Phone A to Phone B. Caption: **`Report shared directly`**.
    2. `1.7s` — Phone B slides right and fades; dashed red line + `×`. Caption: **`Peer disconnected`**.
    3. `3.1s` — Amber `QUEUED · 1 report` badge pops inside Phone A. Caption: **`Saved on device`**.
    4. `4.9s` — Phone B returns; solid blue line redraws. Caption: **`Peer reconnected`**.
    5. `6.2s` — Packet slides to Phone B; Phone B border turns green `#10B981` with a centered circular check mark. Caption: **`Sent on reconnect`**.
  - **Footer strip inside box** (`1px` top border): 5 step progress dots (left) + live monospace caption (right, turns green on step 5).
  - **Reduced-motion fallback:** Static 3-card row (`1. Connected`, `2. Queued`, `3. Delivered`). Full text description provided via `.sr-only` for screen readers.

---

### Band 4 — Skills Section (`#skills`)
- **Band Style:** Semi-transparent `--bg-subtle-tint` over global grid. Padding `80px` desktop.
- **Header Block:** Eyebrow `SKILLS`, heading **`Technical Stack`**, subtitle *"Core languages, frameworks, AI tooling, and infrastructure I work with directly."*
- **Layout:** `1 col` mobile, `2 cols` tablet (`640px+`), **`4 equal columns`** desktop (`1024px+`), **`20px` gap** (`gap-5`). Each card is ~`273px` wide at desktop, `.surface-card .surface-card-interactive .spotlight-card`, `24px` padding.
- **No percentage bars.** Pure pill badges inside each card:
  1. `[Code2 icon]` **Languages & Web Core:** `Python`, `C++`, `SQL`, `HTML`, `CSS`, `JavaScript`
  2. `[Sparkles icon]` **AI / ML & Automation:** `AI Fine-Tuning`, `Prompt Engineering`, `Google Colab`, `n8n`
  3. `[Layers icon]` **Frameworks & Styling:** `React`, `Astro`, `Tailwind CSS`
  4. `[Wrench icon]` **Tools & Infrastructure:** `Git`, `Docker`, `Linux`
- Every pill: `JetBrains Mono`, `12px`, `rounded-full`, `12px × 4px` padding, `1px` `--border-strong` border, `--bg-subtle` fill.

---

### Band 5 — Achievements & Certificate Album (`#achievements`)
- **Band Style:** Transparent over primary `--bg-primary` + grid. Padding `80px` desktop.
- **Header Block:** Eyebrow `ACHIEVEMENTS`, heading **`Milestones & Certificates`**, subtitle *"Published patent application, hackathon finishes, leadership, and client web work."*
- **Row 1 — 4-Card Overview Grid** (`1 col` mobile, `2 cols` tablet, `4 cols` desktop, `20px` gap, `24px` padding each):
  - **Cards 1 & 2 carry a `2px` solid `#3B82F6` top border** to visually elevate the strongest credentials:
    1. **Patent & Research** *(featured blue top border)* — `Award` icon inside a `40×40px` blue-tinted rounded square; summary covers Indian patent application `IN202641142647 A1`; meta `Patent App. · Dec 2026`.
    2. **Hackathons & Expos** *(featured blue top border)* — `Trophy` icon; `Top 3 of 40 at AiMORA 2026` + SIH 2025, INNOHACK 2.0, SIGNAL SHIFT 2K26, HACKXPRESS 1.0; meta `Top 3 · AiMORA` + link `View certs` (jumps to `#certificate-album`).
    3. **Leadership** — `Presentation` icon; `Secretary, INNOV8 Club — SRM IST Ramapuram (Nov 2026 – Present)`; meta `INNOV8 Club`.
    4. **Freelancing** — `Briefcase` icon; Cupcakes Amore & Astro artist portfolio; meta `2 Client Sites` + links **`Live site ↗`** (`landing-page-build-pied.vercel.app`) & **`Cupcakes repo ↗`** (`github.com/inish2007/web-lancing`).
- **Row 2 — Certificate Album** (`#certificate-album`, `48px` below Row 1):
  - **Toolbar row:** Left side `[FileBadge icon] Certificate Album [6]` (count pill). Right side **4 filter pills** (`All`, `Hackathon`, `Project Expo`, `Certification`; active pill `#2563EB` with white text).
  - **Card Grid:** `1 col` mobile, `2 cols` tablet, **`3 cols` desktop**, `20px` gap.
    - Each card is a full-card clickable `<button>` containing:
      - Top **`aspect-[16/10]`** framed certificate image (`12px` inner padding over `--bg-subtle`, rounded `6px` image, subtle `1.02` hover zoom).
      - Bottom info (`16px` padding): top row with category (mono sky-blue) & date (mono slate), title (`14px` semibold), issuer (`12px` slate).
    - **6 real certificates:** IBM SkillsBuild (`Feb 02, 2026`), Internal SIH 2025 (`13 Sep 2025`), AiMORA Project Expo 2026 (`26 Oct 2026`), HACKXPRESS 1.0 (`30 Sep 2026`), SIGNAL SHIFT 2K26 (`27 Aug 2026`), INNOHACK 2.0 (`20–21 Aug 2026`).
  - **Certificate Modal:** Centered dark-backdrop modal (`max-width: 672px`, `max-height: 90svh`, scrollable). Displays full certificate image with left/right arrows (`←`/`→` keyboard support), counter (`1 / 6`), description, and **`Verify on Credly ↗`** primary button for the IBM SkillsBuild credential.

---

### Band 6 — About Section (`#about`)
- **Band Style:** Semi-transparent `--bg-subtle-tint` over global grid. Padding `80px` desktop.
- **Asymmetric 12-column row:**
  - **Columns 1–4 (Left):** Eyebrow `ABOUT`, heading **`Background`** (`30px`, weight `700`).
  - **Columns 5–12 (Right):**
    - Paragraph (`max-width: 672px`, `18px` desktop / `16px` mobile, `#94A3B8`, line-height `1.625`): B.Tech CSE (AI & ML) at SRM Ramapuram (Expected May 2029 · CGPA 7.8/10), published Indian patent application co-inventor, Top 3 of 40 at AiMORA 2026, focus on backend APIs, Android systems, automated testing, and ML pipelines.
    - Below (`24px` gap): **2 metadata pills** (`rounded-full`, `--bg-surface`, `1px` `--border-strong`, `12px` medium text, sky-blue icons):
      1. `[GraduationCap] SRM Institute of Science and Technology, Ramapuram · Class of 2029`
      2. `[MapPin] Chennai, Tamil Nadu, India`

---

### Band 7 — Contact Section (`#contact`)
- **Band Style:** Transparent over primary `--bg-primary` + grid. Padding `80px` desktop.
- **Header Block:** Eyebrow `CONTACT`, heading **`Get in Touch`**, subtitle *"Open to internship opportunities, collaborations, and engineering discussions."*
- **12-column split (`32px` gap):**
  - **Columns 1–5 (Left) — 3 Stacked Channel Cards** (`16px` vertical gap, `20px` padding):
    1. **Email card:** `40×40px` blue-tinted mail icon box, `Email` label + `inishk3@gmail.com` link, right-aligned **`[Copy] Copy`** compact secondary button.
    2. **LinkedIn card:** `40×40px` slate icon box, `linkedin.com/in/k-inish-kumar`.
    3. **GitHub card:** `40×40px` slate icon box, `github.com/inish2007`.
  - **Columns 6–12 (Right) — EmailJS Contact Form Card** (`.surface-card`, `24px` mobile / `32px` desktop padding):
    - Invisible off-screen honeypot input (`left: -9999px; tabIndex: -1; autoComplete: off`) for spam bots.
    - 3 vertically stacked inputs (`16px` gap): **Name**, **Email**, **Message** (with right-aligned `0/1000` monospace counter, `4` rows, resizable vertically).
    - Submit button: primary blue **`[Send icon] Send Message`**. While transmitting, shows spinning `Loader2` + `Sending...`. After send, switches to green checkmark confirmation card with a **`30s` cooldown** timer before allowing another send.

---

### Band 8 — Footer
- Full-width `--bg-subtle-tint` strip, `1px` top border, `32px` vertical padding.
- Horizontal flex row (stacked on mobile, space-between on `640px+`):
  - **Left:** `© 2026 K Inish Kumar. Built with React & Tailwind CSS.` (`14px`, `#94A3B8`).
  - **Right:** `GitHub` icon · `LinkedIn` icon · `Mail` icon (`18px` each, `20px` gap) · compact **`[↑] Top`** secondary button (smooth-scrolls to `y = 0`).

---

## 3. Alternate Modes

### Recruiter View (`/?view=recruiter` or `/recruiter`)
- Strips out the `24px` background grid, Hero spotlight, Intro Reel, MeshDemo, Certificate Album thumbnails, Contact form, and all decorative transitions.
- Renders a single centered **`max-width: 768px` (`max-w-3xl`)** white/dark card containing:
  - Header with Name, Role, Availability, Degree/College/Class of 2029, Location, and right-aligned **`Resume PDF`** + **`Print`** buttons.
  - Contact strip (email, GitHub, LinkedIn).
  - Compact **Featured Projects** list (title, Live Demo / GitHub links, problem statement, role, inline mono stack).
  - **Skills** 2-column `<dl>` plain text list (`Python · C++ · SQL · ...`).
  - **Achievements & Credentials** bullet list.
- Automatically injects `<meta name="robots" content="noindex, follow">` to prevent duplicate search indexing.
- Under **`@media print`**, forces pure `#FFFFFF` background, `#0F172A` ink, `#1D4ED8` links, hides Navbar/Footer/buttons, and outputs a crisp paper/PDF resume summary.

### Theme Toggle Ripple
- Clicking the Sun/Moon toggle triggers a `document.startViewTransition` circular **`clip-path` wipe** expanding radially from the exact `(x, y)` center of the toggle button to the farthest viewport corner over **`450ms`** (`cubic-bezier(0.22, 1, 0.36, 1)`). Falls back to an instant switch on unsupported browsers, in Recruiter View, or when `prefers-reduced-motion: reduce` is enabled.

---

## 4. Minor Visual Observations (Current Snapshot)
1. **Hero Focus Pill Line Wrap:** At `360px` card width, `Current Focus: Winning Hackathons & Mastering Skills` wraps the single word `Skills` onto a second line.
2. **Portrait Backdrop Contrast:** `profile.jpg` has a solid pure-white studio background framed inside the dark `#111827` rounded card — clean and crisp like a framed headshot, though visually high-contrast against the `#090D16` dark canvas.
3. **LunaLearn Dashboard Slide:** Slide #2 (`dashboard.jpg`) contains a small red `Route GET /api/activity not found` warning text from when the screenshot was taken; it is placed second behind the clean `Interview Practice` slide.
