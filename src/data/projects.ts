import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "proj-1",
    slug: "sankalp-study-library",
    title: "Sankalp Study Library — Seat & Fee Manager",
    category: "Web Apps",
    shortDescription:
      "Full-stack 72-seat study library management app with live floor plan, Neon PostgreSQL, partial fee billing, 1-page A5 receipts, WhatsApp reminders, and Admin + Staff RBAC.",
    description:
      "A complete production web application built to replace paper registers in Indian study libraries and reading rooms — combining a Warm Ivory & Emerald Neumorphic UI, hard PostgreSQL double-booking guards, attendance tracking, Excel import/export, and a live browser-only demo sandbox.",
    overview:
      "Study library owners juggle 50–100+ seats, rolling monthly renewals, partial payments, and daily check-ins on paper registers. Sankalp Study Library puts the entire hall on one fast, mobile-ready screen.",
    problem:
      "Paper registers caused accidental double bookings, missed fee renewals, messy payment calculations for partial fees, and slow receipt writing.",
    solution:
      "Built a Next.js 16 + Neon Serverless PostgreSQL app featuring a 4×18 interactive floor plan (zero horizontal scroll), PostgreSQL overlap triggers, Admin + max 1 Staff login security, 14-day Fee Renewal Calendar, printable A5 receipts, and 1-click WhatsApp reminder queues.",
    features: [
      "Interactive 72-seat reversed floor plan (zero horizontal scroll, arrow-key nav, Active & Inside Now filters)",
      "Hard PostgreSQL double-booking prevention trigger & Aadhaar last-4 privacy guard",
      "Cash/UPI fee collection with discounts, partial payment tracking & 1-page printable A5 receipts",
      "Guided WhatsApp Reminder Queue & 14-day Fee Renewal Calendar",
      "One-tap Check In / Check Out with permanent IST attendance history & tabbed student profile",
      "Excel/CSV bulk import with template validation, Recharts analytics & .xlsx export",
      "Warm Ivory & Deep Forest Emerald Hybrid Neumorphism with Light/Dark modes",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Neon PostgreSQL",
      "Recharts",
    ],
    integrations: ["Neon Serverless DB", "WhatsApp Click-to-Chat", "Excel (.xlsx) Import/Export"],
    challenges: [
      "Eliminating cumulative layout shift (CLS) across 72 interactive seat tiles and attendance check-in rows.",
      "Ensuring single-page A5 receipt printing from any route without printing the hall map or sidebar.",
    ],
    learnings: [
      "Isolated pub-sub hover bars and React.memo keep 72-seat grids silky smooth with 0.000 CLS.",
      "Deferring Next.js 16 GET route handlers with connection() eliminates build-time prerender errors on Vercel.",
    ],
    thumbnail: "/images/projects/sankalp-thumb.svg",
    heroImage: "/images/projects/sankalp-thumb.svg",
    liveUrl: "https://sankalpstudylibrary-demo.vercel.app/?v=2",
    githubUrl: "https://github.com/ysh024/Sankalp-Study-Library",
    year: "2026",
    featured: true,
    status: "Completed",
    metrics: [
      { label: "Hall Capacity", value: "72 Seats" },
      { label: "Layout Shift", value: "0.000 CLS" },
      { label: "Access Control", value: "Admin + Staff" },
    ],
  },
  {
    id: "proj-2",
    slug: "fileforge",
    title: "FileForge — Hybrid File, Scan & Crypto Suite",
    category: "Web Apps",
    shortDescription:
      "All-in-one local-first converter, code/doc editor, AES-256 encryptor, PDF merger/splitter, and OpenCV + Tesseract OCR document scanner.",
    description:
      "A hybrid Next.js + Python FastAPI workspace for converting, editing, encrypting, merging, splitting, and scanning documents and code files privately — zero files uploaded to third-party servers.",
    overview:
      "Users routinely jump between 6 shady websites just to merge a PDF, lock a file, or convert DOCX/JSON/XML. FileForge brings everything into one clean, private suite.",
    problem:
      "Online converters impose file limits, display ads, and upload sensitive personal or legal documents to unknown remote servers.",
    solution:
      "Engineered a dual-engine architecture: instant browser-side tools in Next.js (offline-capable & Vercel-deployable for $0) paired with an optional local Python FastAPI engine for OpenCV scanning, Hindi+English OCR, and native PDF AES-256 passwords.",
    features: [
      "Universal dropzone with automatic file-type detection",
      "Code & Markdown editor with prettify, minify, validation & DOMPurify-sanitized preview",
      "Multi-format converter: MD/HTML/TXT, JSON/XML/YAML/CSV, DOCX import & export",
      "AES-256-GCM .ffenc file vault, SHA-256 checksum & native PDF password lock/unlock",
      "PDF merge, page range extract, split to ZIP, rotate, compress & text extraction",
      "OpenCV auto-crop document scanner + Tesseract OCR (English & Hindi)",
    ],
    technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Python FastAPI", "OpenCV", "Tesseract OCR"],
    integrations: ["pdf-lib", "pikepdf", "mammoth", "Web Crypto AES-256"],
    thumbnail: "/images/projects/fileforge-thumb.svg",
    heroImage: "/images/projects/fileforge-thumb.svg",
    githubUrl: "https://github.com/ysh024/fileforge",
    year: "2026",
    featured: true,
    status: "Completed",
    metrics: [
      { label: "Data Privacy", value: "100% Local" },
      { label: "OCR Languages", value: "EN + Hindi" },
      { label: "Encryption", value: "AES-256-GCM" },
    ],
  },
  {
    id: "proj-3",
    slug: "docucollect",
    title: "DocuCollect — Client Document Portal",
    category: "Web Apps",
    shortDescription:
      "Secure client document collection portal for CAs, tax consultants, and law firms with zero-login upload links, checklists, and auto-purge retention.",
    description:
      "Multi-tenant workspace replacing messy WhatsApp photo dumps and endless email threads with structured document checklists, 1-click encrypted upload links, and instant verification.",
    overview:
      "Chartered Accountants and advisors collect hundreds of ITR, GST, PAN, and bank statement files every season. DocuCollect turns chaotic chasing into a 60-second workflow.",
    problem:
      "Blurry WhatsApp photos, login friction for non-technical clients, and sensitive financial documents lingering indefinitely on local drives.",
    solution:
      "Created zero-password upload links sent via WhatsApp Web, structured mandatory/optional checklists, rapid approve/reject feedback templates, and automated object-storage retention purges (7/30/90 days).",
    features: [
      "Pre-built checklists (ITR Filing, GST Audit, Company Incorporation) & custom templates",
      "Zero-login encrypted upload links usable from phone cameras or laptops",
      "1-click WhatsApp dispatch & instant approve/reject review templates",
      "In-browser PDF/image previews inside an organized client dossier grid",
      "Automated S3 retention cleanup & UPI/voucher subscription billing",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "S3 Storage"],
    integrations: ["WhatsApp Click-to-Chat", "UPI Billing", "Object Storage Auto-Purge"],
    thumbnail: "/images/projects/docucollect-thumb.svg",
    heroImage: "/images/projects/docucollect-thumb.svg",
    githubUrl: "https://github.com/ysh024/DocuCollect",
    year: "2026",
    featured: true,
    status: "Completed",
    metrics: [
      { label: "Case Launch", value: "< 60 sec" },
      { label: "Client Friction", value: "Zero Login" },
      { label: "Retention", value: "Auto-Purge" },
    ],
  },
  {
    id: "proj-4",
    slug: "sheetmail",
    title: "SheetMail — Bulk Email & Workflow Builder",
    category: "Integrations",
    shortDescription:
      "Connect Google Sheets to Gmail API for personalized bulk email campaigns with dynamic {{Variables}}, rate-limit protection, and a visual workflow builder.",
    description:
      "Full-stack email automation platform combining Google Drive/Sheets selection, live personalized previews, rate-limited Gmail API dispatch, Supabase campaign logs, and a drag-and-drop node workflow canvas.",
    overview:
      "Small teams and founders need personalized outreach directly from Google Sheets without paying expensive monthly Mailchimp or Zapier bills.",
    problem:
      "Sending personalized emails manually is slow and error-prone, while third-party email platforms get costly as contact lists grow.",
    solution:
      "Integrated Google OAuth2 with offline refresh tokens stored in Supabase, dynamic {{ColumnName}} template chips, a 1-second rate-limited dispatch engine, and a visual workflow runner.",
    features: [
      "Google OAuth2 offline token storage & seamless refresh via Supabase",
      "Google Drive spreadsheet picker, URL/ID import & auto column mapping",
      "Dynamic {{Variable}} composer chips, single test email & live row preview",
      "Rate-limited bulk Gmail dispatch with progress bar & CSV delivery log export",
      "Visual drag-and-drop node workflow builder (`WorkflowCanvas`)",
    ],
    technologies: ["Next.js 15", "TypeScript", "Supabase", "Google APIs"],
    integrations: ["Gmail API", "Google Sheets API", "Google Drive API", "Supabase"],
    thumbnail: "/images/projects/sheetmail-thumb.svg",
    heroImage: "/images/projects/sheetmail-thumb.svg",
    githubUrl: "https://github.com/ysh024/Sheetmail",
    year: "2026",
    featured: true,
    status: "Completed",
    metrics: [
      { label: "Rate Protection", value: "1s / Email" },
      { label: "Personalization", value: "Dynamic Tags" },
      { label: "Automation", value: "Node Builder" },
    ],
  },
  {
    id: "proj-5",
    slug: "html-to-video",
    title: "HTML → MP4 Offline Studio & MCP Server",
    category: "Integrations",
    shortDescription:
      "100% offline local web studio and zero-dependency MCP server converting any animated HTML into frame-accurate H.264 MP4 videos with audio.",
    description:
      "Local Node.js rendering studio powered by your installed Chrome/Edge and bundled FFmpeg, featuring a deterministic virtual clock for zero dropped frames plus an integrated stdio MCP server for AI chatbots.",
    overview:
      "Screen-recording CSS/Canvas animations drops frames and ruins quality. HTML → MP4 Offline Studio steps through every frame deterministically to export razor-sharp Reels, YouTube videos, and square posts.",
    problem:
      "Standard screen recorders stutter on slower CPUs and AI assistants had no reliable local connector to render finished MP4 videos from generated HTML.",
    solution:
      "Built a deterministic virtual clock overriding timers and scrubbing Web/CSS animations frame-by-frame, audio muxing (MP3/WAV/M4A → AAC 192k), and a zero-dependency MCP server.",
    features: [
      "Deterministic Virtual Clock for zero dropped frames at 24 / 30 / 60 FPS",
      "Presets for 9:16 Reels, 16:9 YouTube, 1:1 Square, 4:5 Feed & custom dimensions",
      "Audio track muxer, live SSE progress bar, ETA & in-browser Range video preview",
      "Built-in stdio MCP server so AI chatbots can trigger video renders directly",
    ],
    technologies: ["Node.js", "FFmpeg", "Chrome/Edge CDP", "MCP Protocol"],
    integrations: ["Bundled ffmpeg-static", "AI Chatbot MCP (stdio)", "SSE Progress"],
    thumbnail: "/images/projects/htmlvideo-thumb.svg",
    heroImage: "/images/projects/htmlvideo-thumb.svg",
    githubUrl: "https://github.com/ysh024/html-to-video",
    year: "2026",
    featured: true,
    status: "Completed",
    metrics: [
      { label: "Frame Accuracy", value: "0 Dropped" },
      { label: "Max Output", value: "1080p 60fps" },
      { label: "Cloud Cost", value: "₹0 Offline" },
    ],
  },
  {
    id: "proj-6",
    slug: "nevixcode",
    title: "NevixCode — Barcode & QR Code Studio",
    category: "Web Apps",
    shortDescription:
      "Offline-first barcode and QR code generator with batch processing, Avery sticker sheets, camera scanner, encrypted vault, and PNG/PDF/CSV/ZIP exports.",
    description:
      "A crisp React 19 + Vite 6 utility studio for retail shops, warehouses, and businesses needing fast, customizable barcode and QR code generation with print-ready layouts.",
    overview:
      "Generating dozens of clean product barcodes or QR sticker sheets usually requires clunky desktop software or paid subscriptions.",
    problem:
      "Businesses needed batch exports, error-correction controls, and printable Avery sticker sheets that work fast directly in the browser.",
    solution:
      "Built an offline-first studio using jsbarcode, qrcode, jsqr, jsPDF, and JSZip with instant camera scanning and a local encrypted vault.",
    features: [
      "Single & batch Barcode / QR code generation with error-correction levels",
      "Print-ready Avery sticker sheet PDF layouts",
      "Built-in camera QR scanner & encrypted local vault",
      "One-click exports to PNG, PDF, CSV & ZIP",
    ],
    technologies: ["React 19", "TypeScript", "Vite 6", "Tailwind CSS v4"],
    integrations: ["jsbarcode", "qrcode & jsqr", "jsPDF & JSZip"],
    thumbnail: "/images/projects/nevixcode-thumb.svg",
    heroImage: "/images/projects/nevixcode-thumb.svg",
    githubUrl: "https://github.com/ysh024/nevixcode",
    year: "2026",
    featured: false,
    status: "Completed",
    metrics: [
      { label: "Export Formats", value: "PNG/PDF/ZIP" },
      { label: "Mode", value: "Offline-First" },
    ],
  },
  {
    id: "proj-7",
    slug: "ironcore-fitness",
    title: "IronCore Fitness — Multi-Branch Gym Website",
    category: "Websites",
    shortDescription:
      "Modern gym website for 3 Ghaziabad branches featuring class schedules, membership plans, Razorpay checkout, and a 3-day free trial pass flow.",
    description:
      "High-energy Next.js 16 website built for IronCore Fitness (Indirapuram, Raj Nagar Extension, and Vaishali) with validated trial booking forms and online UPI/card payments.",
    overview:
      "Multi-branch fitness centers need transparent pricing, class schedules, and instant trial pass booking to convert local traffic into paying members.",
    problem:
      "Prospective members bounced when they had to call or visit just to learn membership rates or branch timings.",
    solution:
      "Built a sleek dark-themed showcase with branch-specific schedules, React Hook Form + Zod validated trial bookings, and Razorpay membership checkout.",
    features: [
      "Multi-branch info for Indirapuram, Raj Nagar Extension & Vaishali",
      "3-day free trial booking flow with Zod schema validation",
      "Membership plans integrated with Razorpay checkout",
      "Fast Next.js 16 Turbopack + Tailwind CSS v4 architecture",
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Razorpay"],
    integrations: ["Razorpay Checkout", "React Hook Form", "Zod"],
    thumbnail: "/images/projects/ironcore-thumb.svg",
    heroImage: "/images/projects/ironcore-thumb.svg",
    githubUrl: "https://github.com/ysh024/ironcore-fitness",
    year: "2026",
    featured: false,
    status: "Completed",
    metrics: [
      { label: "Branches", value: "3 Locations" },
      { label: "Payments", value: "Razorpay" },
    ],
  },
  {
    id: "proj-8",
    slug: "gov-services-portal",
    title: "Government Services Portal — India",
    category: "Websites",
    shortDescription:
      "Zero-build, WCAG 2.1 AA accessible portal indexing Indian government services with live Baserow DB, bookmarks, and external .gov.in safeguards.",
    description:
      "A maintenance-free public service directory built in pure HTML5, CSS3, and Vanilla ES6+ JavaScript powered by Baserow as a live relational backend.",
    overview:
      "Citizens often struggle to find genuine official links across fragmented central and state government websites.",
    problem:
      "Unofficial clone sites and confusing navigation mislead users searching for Passport, PAN, Aadhaar, or state services.",
    solution:
      "Built an ultra-fast zero-build directory with Baserow REST sync, category/department/state filtering, localStorage bookmarks, and a warning modal before leaving for external .gov.in / .nic.in domains.",
    features: [
      "Zero-build static architecture — deploys anywhere instantly",
      "Live Baserow REST API backend with visual spreadsheet administration",
      "Category, department & state/UT deep-linked directories",
      "External domain safeguard modal & client-side bookmarks (PWA ready)",
    ],
    technologies: ["HTML5", "CSS3", "Vanilla JS (ES6+)", "Baserow REST API"],
    integrations: ["Baserow Headless DB", "PWA Manifest", "LocalStorage Store"],
    thumbnail: "/images/projects/govportal-thumb.svg",
    heroImage: "/images/projects/govportal-thumb.svg",
    githubUrl: "https://github.com/ysh024/Government-Services-Portal-V2",
    year: "2026",
    featured: false,
    status: "Completed",
    metrics: [
      { label: "Accessibility", value: "WCAG 2.1 AA" },
      { label: "Build Step", value: "Zero Build" },
    ],
  },
  {
    id: "proj-9",
    slug: "nalanda-institute",
    title: "Nalanda Institute — Campus Website & Admin Portal",
    category: "Websites",
    shortDescription:
      "15+ page educational institute website covering courses, admissions, faculty, gallery, and results — paired with a Supabase-backed admin dashboard.",
    description:
      "Full multi-page academic website for Nalanda Institute of Technology & Sciences with complete student resources, admissions portal, and password-resettable admin dashboard.",
    overview:
      "Educational institutes need trustworthy, comprehensive web presence covering admissions, courses, results, faculty, and campus life — plus an easy way for staff to update content.",
    problem:
      "Static brochure sites were hard for institute staff to maintain and lacked structured pages for policies, FAQs, and student results.",
    solution:
      "Built a clean 15+ page modular HTML/CSS/JS site connected to Supabase SQL for dynamic admin management and deployed live on Vercel.",
    features: [
      "15+ structured pages: Admissions, Courses, Faculty, Facilities, Events, Gallery & Results",
      "Admin dashboard with forgot/reset password workflow",
      "Supabase SQL schema & seed scripts included",
      "Live deployment on Vercel with fast static page delivery",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Supabase"],
    integrations: ["Supabase Auth & SQL", "Vercel Hosting"],
    thumbnail: "/images/projects/nalanda-thumb.svg",
    heroImage: "/images/projects/nalanda-thumb.svg",
    liveUrl: "https://nalandainstitute.vercel.app/",
    githubUrl: "https://github.com/ysh024/nalanda_institute",
    year: "2026",
    featured: false,
    status: "Completed",
    metrics: [
      { label: "Public Pages", value: "15+ Pages" },
      { label: "Backend", value: "Supabase" },
    ],
  },
  {
    id: "proj-10",
    slug: "vance-cinema",
    title: "Vance Cinema — Video Editing Portfolio",
    category: "Websites",
    shortDescription:
      "Cinematic dark-mode portfolio for a video editor & motion designer showcasing YouTube documentaries, commercials, and short-form edits.",
    description:
      "High-craft Next.js 16 portfolio built with React 19, Tailwind CSS v4, and smooth Motion animations tailored for video editors and creative directors.",
    overview:
      "Video creators need a sleek, distraction-free dark portfolio that lets their editing reels and client projects take center stage.",
    problem:
      "Generic link-in-bio pages fail to communicate premium production quality to documentary and commercial clients.",
    solution:
      "Designed a minimalist cinema-inspired layout with fluid motion choreography, fast loading, and clear work categorization.",
    features: [
      "Cinema-inspired dark visual direction with crisp typography",
      "Dedicated showcases for documentaries, commercials & short-form reels",
      "Fluid transitions powered by Motion",
      "Next.js 16 Turbopack + Tailwind CSS v4",
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Motion"],
    integrations: ["Vercel Deployment"],
    thumbnail: "/images/projects/vance-thumb.svg",
    heroImage: "/images/projects/vance-thumb.svg",
    githubUrl: "https://github.com/ysh024/vence-cinema",
    year: "2026",
    featured: false,
    status: "Completed",
    metrics: [
      { label: "Stack", value: "Next.js 16" },
      { label: "Animations", value: "Motion" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
