export const PROFILE = {
  name: 'K Inish Kumar',
  monogram: 'IK',
  role: 'AI/ML & Full-Stack Developer',
  availability: 'Open to Internships',
  intro:
    'B.Tech CSE (AI & ML) student building practical software and intelligent web applications — from machine learning workflows to clean, responsive interfaces.',
  college: 'SRM Institute of Science and Technology, Ramapuram',
  degree: 'B.Tech in Computer Science Engineering (AI & ML)',
  cgpa: '7.8 / 10.0',
  graduationYear: '2029',
  location: 'Chennai, Tamil Nadu, India',
  email: 'inishk3@gmail.com',
  github: 'https://github.com/inish2007',
  linkedin: 'https://www.linkedin.com/in/k-inish-kumar/',
  resumeUrl: '/resume.pdf',
  focusPill: 'Current Focus: Winning Hackathons & Mastering Skills',
  portrait: {
    src: '/profile.jpg',
    alt: 'Portrait of K Inish Kumar in a black blazer and white shirt',
    width: 768,
    height: 1024,
  },
  about:
    'I am a B.Tech CSE (AI & ML) student at SRM Institute of Science and Technology, Ramapuram (Expected May 2029 · CGPA 7.8/10). Co-inventor on a published Indian patent application (Locatra Extension: XR Digital Twin) and Top 3 finalist out of 40 teams at AiMORA 2026. I focus on backend APIs, Android systems, automated testing, and practical ML data pipelines.',
};

/*
 * FEATURED PROJECTS
 * - Sourced directly from public GitHub repos under github.com/inish2007
 * - Live Demo links are rendered ONLY when `liveUrl` is non-null (never "Demo TBD")
 * - RescueMesh-AI uses `slides` + `videoUrl` for an interactive Android app slideshow & demo
 */
export const PROJECTS = [
  {
    id: 'form-ai',
    title: 'FORM AI',
    category: 'AI/ML · Computer Vision',
    problem:
      'Real-time squat biomechanics and injury risk coaching running directly in the browser using MediaPipe Pose Landmarker.',
    role: 'Instruction fine-tuned Nemotron on squat coaching datasets and built a Python MediaPipe pipeline processing 2,000+ images into CSVs.',
    tech: ['Python', 'Nemotron', 'MediaPipe', 'React', 'TypeScript'],
    githubUrl: 'https://github.com/inish2007/buildathon-ai-fitness-spotter',
    liveUrl: 'https://inish2007.github.io/buildathon-ai-fitness-spotter/',
    image: '/projects/form-ai.jpg',
    imageAlt: 'FORM AI real-time squat biomechanics coach interface',
  },
  {
    id: 'rescuemesh-ai',
    title: 'RescueMesh-AI',
    category: 'Top 3 of 40 · AiMORA 2026',
    problem:
      'Offline-first disaster-response Android app. Stores messages when a peer disconnects and sends them when it\'s back.',
    role: 'Full-Stack Developer — peer discovery, Google Nearby Connections messaging, and local Room SOS persistence.',
    tech: ['Kotlin', 'Compose', 'Room', 'Nearby'],
    githubUrl: 'https://github.com/inish2007/RescueMesh-AI',
    liveUrl: null,
    image: '/projects/rescuemesh/home.jpg',
    imageAlt: 'RescueMesh-AI offline disaster response Android application',
    videoUrl: '/projects/rescuemesh/demo.mp4',
    slides: [
      {
        src: '/projects/rescuemesh/home.jpg',
        label: 'SOS Home Dashboard',
        alt: 'RescueMesh-AI Home screen showing active mission and emergency SOS broadcast',
      },
      {
        src: '/projects/rescuemesh/map.jpg',
        label: 'Radar & Compass Map',
        alt: 'RescueMesh-AI Map screen showing radar range rings and North-Up compass',
      },
      {
        src: '/projects/rescuemesh/chat.jpg',
        label: 'Offline Mesh Chat',
        alt: 'RescueMesh-AI Mesh Chat showing queued broadcast messages for nearby peers',
      },
      {
        src: '/projects/rescuemesh/offline-map.jpg',
        label: 'Offline Map Download',
        alt: 'RescueMesh-AI dialog to download 500m to 5km offline map sectors',
      },
    ],
  },
  {
    id: 'lunalearn',
    title: 'LunaLearn',
    category: 'EdTech · Full-Stack AI',
    problem:
      'AI-powered academic readiness dashboard, adaptive study planner, RAG assistant, quizzes, and live interview prep.',
    role: 'Backend Developer (Team of 3) — auth, CRUD APIs, deterministic readiness/risk engine, planner-context API, and 100 passing test assertions.',
    tech: ['Node.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    githubUrl: 'https://github.com/inish2007/lunalearn',
    liveUrl: 'https://lunalearn-delta.vercel.app',
    image: '/projects/lunalearn/interview.jpg',
    imageAlt: 'LunaLearn AI academic readiness and interview practice platform',
    slides: [
      {
        src: '/projects/lunalearn/interview.jpg',
        label: 'Interview Practice',
        alt: 'LunaLearn Interview Practice screen with Gemini Live Voice and Text Chat modes',
      },
      {
        src: '/projects/lunalearn/dashboard.jpg',
        label: 'Workspace Dashboard',
        alt: 'LunaLearn Dashboard showing academic workspace, upcoming exams, and study planner',
      },
      {
        src: '/projects/lunalearn/learning.jpg',
        label: 'My Learning',
        alt: 'LunaLearn Syllabus Navigator to track subjects, units, and topic mastery',
      },
      {
        src: '/projects/lunalearn/materials.jpg',
        label: 'My Materials (RAG)',
        alt: 'LunaLearn Personal Academic Library for uploading PDF notes to the AI assistant',
      },
      {
        src: '/projects/lunalearn/settings.jpg',
        label: 'Settings',
        alt: 'LunaLearn Settings screen with study preferences, focus hours, and theme toggle',
      },
    ],
  },
];

/*
 * SKILLS — Strictly grouped, NO percentage bars
 */
export const SKILL_GROUPS = [
  {
    category: 'Languages & Web Core',
    items: ['Python', 'C++', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'AI / ML & Automation',
    items: ['AI Fine-Tuning', 'Prompt Engineering', 'Google Colab', 'n8n'],
  },
  {
    category: 'Frameworks & Styling',
    items: ['React', 'Astro', 'Tailwind CSS'],
  },
  {
    category: 'Tools & Infrastructure',
    items: ['Git', 'Docker', 'Linux'],
  },
];

/*
 * ACHIEVEMENTS — 4-card overview (NCC certificate removed per request)
 */
export const ACHIEVEMENTS = [
  {
    id: 'patent',
    icon: 'award',
    title: 'Patent & Research',
    featured: true,
    summary:
      'Co-inventor on published Indian patent application IN202641142647 A1 (Locatra Extension: XR Digital Twin); research paper under review.',
    meta: 'Patent App. · Dec 2026',
    link: null,
    linkLabel: null,
  },
  {
    id: 'hackathons',
    icon: 'trophy',
    title: 'Hackathons & Expos',
    featured: true,
    summary:
      'Top 3 of 40 at AiMORA 2026 (RescueMesh AI). Also competed in SIH 2025, INNOHACK 2.0, SIGNAL SHIFT 2K26 & HACKXPRESS 1.0.',
    meta: 'Top 3 · AiMORA',
    link: '#certificate-album',
    linkLabel: 'View certs',
  },
  {
    id: 'leadership',
    icon: 'presentation',
    title: 'Leadership',
    summary:
      'Secretary, INNOV8 Club — SRM IST Ramapuram (Nov 2026 – Present), leading technical operations and hackathon initiatives.',
    meta: 'INNOV8 Club',
    link: null,
    linkLabel: null,
  },
  {
    id: 'freelancing',
    icon: 'briefcase',
    title: 'Freelancing',
    summary:
      'Delivered Cupcakes Amore (bakery site, Chennai) and an editable artist portfolio landing page built with Astro, CSS & JS.',
    meta: '2 Client Sites',
    link: 'https://landing-page-build-pied.vercel.app',
    linkLabel: 'Live site',
    secondaryLink: 'https://github.com/inish2007/web-lancing',
    secondaryLinkLabel: 'Cupcakes repo',
  },
];

/*
 * CERTIFICATE ALBUM — All 6 verified uploaded credentials (NCC removed)
 */
export const CERTIFICATES = [
  {
    id: 'ibm-ai',
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    category: 'Certification',
    year: 'Feb 02, 2026',
    image: '/certificates/ibm-ai.jpg',
    isBadge: false,
    verifyUrl: 'https://www.credly.com/badges/4868e767-3be9-44b6-a2a1-65656bd2dd17',
    description:
      'Completed the IBM SkillsBuild foundational credential in Artificial Intelligence concepts and workflows.',
  },
  {
    id: 'sih-2025',
    title: 'Internal Smart India Hackathon 2025',
    issuer: 'SRM IST Ramapuram · MoE Innovation Cell',
    category: 'Hackathon',
    year: '13 Sep 2025',
    image: '/certificates/sih-2025.jpg',
    isBadge: false,
    description:
      'Certificate of Appreciation for participating in the Internal Smart India Hackathon 2025.',
  },
  {
    id: 'aimora-2026',
    title: 'AiMORA Project Expo 2026',
    issuer: 'SRM IST Ramapuram · IEEE CIS',
    category: 'Project Expo',
    year: '26 Oct 2026',
    image: '/certificates/aimora-2026.jpg',
    pdfUrl: null,
    isBadge: false,
    description:
      'Participated in AiMORA Project Expo 2026 organized by Dept. of CSE (AI & ML) and Dept. of AI.',
  },
  {
    id: 'hackxpress-2026',
    title: 'HACKXPRESS 1.0 — Train-Based Hackathon',
    issuer: 'SIMATS Engineering, Chennai',
    category: 'Hackathon',
    year: '30 Sep 2026',
    image: '/certificates/hackxpress-2026.jpg',
    pdfUrl: null,
    isBadge: false,
    description:
      'One-day train-based hackathon from Chennai to Pondicherry organized by Dept. of Predictive Engineering.',
  },
  {
    id: 'signal-shift-2026',
    title: 'SIGNAL SHIFT 2K26 — National Level Hackathon',
    issuer: 'SIMATS Engineering, Chennai',
    category: 'Hackathon',
    year: '27 Aug 2026',
    image: '/certificates/signal-shift-2026.jpg',
    pdfUrl: null,
    isBadge: false,
    description:
      'National level hackathon organized by Dept. of Signal and Image Processing, SIMATS Engineering.',
  },
  {
    id: 'innohack-2026',
    title: 'INNOHACK 2.0 — World Entrepreneurs\' Day',
    issuer: 'VIT Vellore · IIC & EDC',
    category: 'Hackathon',
    year: '20–21 Aug 2026',
    image: '/certificates/innohack-2026.jpg',
    pdfUrl: null,
    isBadge: false,
    description:
      'Participated in INNOHACK 2.0 under the Health Tech / Agri / Digi Tech track at VIT Vellore.',
  },
];
