import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThreeBackgroundScene from "./ThreeBackgroundScene";
import ThreeHeroVisual from "./ThreeHeroVisual";
import ThreeAICube from "./ThreeAICube";
import CustomCursor from "./CustomCursor";
import LoadingScreen from "./LoadingScreen";
import {
  Mail, Phone, MapPin, Link as Linkedin, GitBranch as Github,
  Search, SlidersHorizontal, Code2, Sparkles, Layout as LayoutIcon,
  Cloud, ExternalLink, Send, Award, GraduationCap, Briefcase, Database,
  Terminal, Brain, MapPinned, Languages, ChevronRight, ArrowUpRight, X,
  Smartphone, Cpu, Download, CheckCircle2, User, BookOpen, Menu
} from "lucide-react";

// --- DATA ---
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const QUICK_FACTS = [
  { icon: MapPin, label: "Location", val: "Bidar, Karnataka, India" },
  { icon: GraduationCap, label: "Education", val: "B.E. AI & DS (2026)" },
  { icon: Briefcase, label: "Status", val: "Open for Full-Time Roles" },
  { icon: Mail, label: "Email", val: "vinodsutar3881@gmail.com" },
];

const SKILL_GROUPS = [
  {
    icon: Terminal,
    title: "Java",
    sub: "Object-Oriented Programming & Spring",
    desc: "Core OOP, Collections, Multithreading, Enterprise Architecture",
    tags: ["Java", "OOP", "Collections", "Multithreading"],
    color: "#5B8CFF",
  },
  {
    icon: Brain,
    title: "Python",
    sub: "Data Analysis & Machine Learning",
    desc: "NumPy, Pandas, Scikit-learn, Model Pipelines, Prompt Eng.",
    tags: ["Python", "FastAPI", "ML Kit", "RAG"],
    color: "#8B5CF6",
  },
  {
    icon: LayoutIcon,
    title: "HTML / CSS",
    sub: "Web Structure & Semantic UI",
    desc: "Responsive Design, CSS Grid/Flexbox, Design Systems",
    tags: ["HTML5", "Modern CSS", "Accessibility"],
    color: "#EC4899",
  },
  {
    icon: Code2,
    title: "Tailwind CSS",
    sub: "Styling & Design Engineering",
    desc: "Utility-first architecture, Dark Mode, Micro-interactions",
    tags: ["Tailwind", "Responsive", "Glassmorphism"],
    color: "#22D3EE",
  },
  {
    icon: Cpu,
    title: "JavaScript",
    sub: "Interactive Web & ES6+",
    desc: "DOM manipulation, Asynchronous JS, Events, Web APIs",
    tags: ["ES6+", "Promises", "Async/Await"],
    color: "#F59E0B",
  },
  {
    icon: Sparkles,
    title: "React",
    sub: "Frontend Library & Component Architecture",
    desc: "Hooks, State Management, Vite, Framer Motion, Three.js",
    tags: ["React 19", "Hooks", "Vite", "Three.js"],
    color: "#06B6D4",
  },
  {
    icon: Cloud,
    title: "Spring Boot / Node",
    sub: "Backend Microservices & APIs",
    desc: "Spring Security, REST APIs, JWT Auth, Microservices, JPA",
    tags: ["Spring Boot", "JWT Auth", "REST APIs", "Node.js"],
    color: "#10B981",
  },
  {
    icon: Database,
    title: "Databases",
    sub: "SQL & NoSQL Solutions",
    desc: "PostgreSQL, MySQL, MongoDB, Supabase, SQLite data modeling",
    tags: ["MySQL", "PostgreSQL", "MongoDB", "Supabase"],
    color: "#3B82F6",
  },
];

const EXPERIENCE = [
  {
    role: "Cloud Native Java Microservices Engineer Intern",
    company: "Robomanthan Pvt. Ltd, Bangalore",
    period: "Feb 2026 – May 2026",
    badge: "Internship",
    desc: "Built Grama-Vasathi, a full-stack rural homestay booking platform using Java, Spring Boot, and React.js.",
    points: [
      "Engineered 12+ secure REST API endpoints with Spring Data JPA for booking flows, homestay directories, and user transactions.",
      "Configured Spring Security with JWT for role-based authorization across guest, host, and admin tiers.",
      "Wired dynamic React UI components with responsive state handling and live booking status updates.",
    ],
  },
  {
    role: "AWS Academy Trainee",
    company: "Karnataka German Technical Training Institute (KGTTI)",
    period: "May 2024 – Jun 2024",
    badge: "Cloud Training",
    desc: "Completed intensive coursework in AWS Cloud Foundations and Cloud Architecture fundamentals.",
    points: [
      "Configured IAM roles, VPC subnets, EC2 instances, and S3 secure storage buckets.",
      "Gained hands-on knowledge in cloud security, scalability, and automated deployments.",
    ],
  },
  {
    role: "AI & Full-Stack Independent Developer",
    company: "Personal & Academic Projects",
    period: "2023 – Present",
    badge: "Project Work",
    desc: "Engineered multiple end-to-end applications spanning AI/ML, healthcare, and resource coordination.",
    points: [
      "Built AI Study Planner with Flutter & SQLite, deploying local ML scheduling algorithms.",
      "Developed RAG-driven Medical AI Service using FastAPI, Llama 3.1, and vector embeddings.",
      "Led a 4-person engineering team to ship a centralized academic material management platform.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.E. — Artificial Intelligence & Data Science",
    school: "Government Engineering College (GEC), Bidar",
    period: "2023 – 2026",
    grade: "Final Year Student · AIDS",
    details: "Core focus on Machine Learning, Neural Networks, Deep Learning, Data Structures & Algorithms, Operating Systems, DBMS.",
  },
  {
    degree: "Diploma — Mechanical Engineering",
    school: "Government Polytechnic, Bidar",
    period: "2020 – 2023",
    grade: "Completed with Distinction",
    details: "Strong problem-solving foundation, CAD design, mathematics, and analytical engineering logic.",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    school: "Government Adarsh Vidyalaya, Janwada, Bidar",
    period: "2020",
    grade: "Completed",
    details: "Foundational mathematics, science, and computer fundamentals.",
  },
];

const PROJECTS = [
  {
    title: "AI Study Planner",
    tag: "Flutter · Dart · ML Kit · SQLite",
    desc: "An intelligent study companion app featuring difficulty-weighted scheduling, Pomodoro timers, and exam analytics.",
    longDesc: "An intelligent, end-to-end mobile study companion app built using Flutter and Dart. Designed to streamline academic preparation, it dynamically calculates study workloads using difficulty weighting, schedules custom Pomodoro sessions, and provides rich analytics for upcoming examinations.",
    image: "/projects/ai_study_planner.png",
    accent: "#06b6d4",
    github: "https://github.com/vinod881/aistudyplanner",
    demo: "https://github.com/vinod881/aistudyplanner",
  },
  {
    title: "Medical AI Service (RAG)",
    tag: "FastAPI · RAG · LLM · ChromaDB",
    desc: "A RAG-powered medical assistant with patient chatbot, MCQ generator, and clinical simulator endpoints.",
    longDesc: "A high-performance medical assistant service engineered with FastAPI, LangChain, and vector embeddings. It retrieves accurate clinical data from medical literature, powers simulated patient consultations, and generates practice questions dynamically for medical students.",
    image: "/projects/medical_ai.png",
    accent: "#6366f1",
    github: "https://github.com/vinod881/Ai-agent",
    demo: "https://github.com/vinod881/Ai-agent",
  },
  {
    title: "Grama-Vasathi Homestay Booking",
    tag: "Java · Spring Boot · React · MySQL",
    desc: "A full-stack rural homestay platform with JWT + OAuth2 authentication and live booking workflows.",
    longDesc: "Grama-Vasathi is a complete booking ecosystem designed for rural tourism. Features include role-based authentication (Host/Guest/Admin), calendar reservation management, and REST APIs connected to MySQL via Hibernate.",
    image: "/projects/grama_vasathi.png",
    accent: "#8b5cf6",
    github: "https://github.com/vinod881/gram-vasati",
    demo: "https://github.com/vinod881/gram-vasati",
  },
    {
    title: "E-Commerce Microservices Platform",
    tag: "Java · Spring Boot · Spring Cloud · Docker · Kafka",
    desc: "A scalable backend microservices platform built with Spring Boot, API Gateway, Eureka Service Discovery, JWT security, Kafka messaging, Redis caching, and Docker deployment.",
    longDesc: "A production-style microservices application developed using Java and Spring Boot. The system follows distributed architecture with API Gateway, Eureka Service Discovery, User Service, Product Service, Order Service, Payment Service, and Notification Service. It includes JWT authentication, Redis caching, Kafka-based communication, MySQL databases, and Docker containerization.",
    image: "/projects/ecommerce_microservices.png",
    accent: "#f97316",
    github: "https://github.com/vinod881/E--commerce-microservices",
    demo: "https://github.com/vinod881/E--commerce-microservices",
  },
  {
   title: "BC Management System",
   tag: "Java · Spring Boot · React · MySQL",
   desc: "A business management platform for tracking BC groups, member payments, monthly collections, winner selection, reports, and WhatsApp reminders.",
   longDesc:
    "A production-ready BC (Business Collection) Management System built using Java Spring Boot and React. It enables administrators to manage BC groups, members, monthly collections, payment history, winner selection, reports, WhatsApp reminders, authentication, dashboards, audit logs, backups, and secure role-based access using a scalable full-stack architecture.",
   image: "/projects/bc_management_system.png",
   accent: "#14b8a6",
   github: "https://github.com/vinod881/BC_Platform",
   demo: "https://github.com/vinod881/BC_Platform",
 },
  {
    title: "Nutri-Vision AI Nutrition Tracker",
    tag: "React · TypeScript · Supabase · AI",
    desc: "An AI nutrition tracker with Recharts dashboards and serverless food analysis functions.",
    longDesc: "An intelligent health tracking dashboard built with React and TypeScript. Edge functions analyze food inputs and compute macro nutritional metrics with interactive visual trend charts.",
    image: "/projects/nutri_vision.png",
    accent: "#ec4899",
    github: "https://github.com/vinod881/nutri-vision",
    demo: "https://github.com/vinod881/nutri-vision",
  },
  {
    title: "Pacemaker Medical Platform",
    tag: "Full-Stack · React · Node · Postgres",
    desc: "A collaborative Marrow-style medical learning system with interactive question banks and test analytics.",
    longDesc: "A full-scale medical learning platform engineered to handle continuous practice tests, timed mock examinations, and structured review materials for medical exam aspirants.",
    image: "/projects/pacemaker.png",
    accent: "#10b981",
    github: "https://github.com/vinod881",
    demo: "https://pacemaker-testing.vercel.app/",
  },
  {
    title: "Academic Course Material Hub",
    tag: "React · Node · MongoDB",
    desc: "Led a 4-person engineering team to design and ship a centralized academic resource repository.",
    longDesc: "A unified system enabling university students and faculty to categorize, upload, and search study guides, past exams, and subject notes with indexed search.",
    image: "/projects/course_material.png",
    accent: "#0ea5e9",
    github: "https://github.com/vinod881/cource-matrial",
    demo: "https://github.com/vinod881/cource-matrial",
  },
];

// --- ANIMATION VARIANTS (Subtle & Apple-like) ---
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const TECH_TICKER = [
  "Java & Spring Boot", "Generative AI", "FastAPI", "React 19", "Microservices",
  "RAG & LLMs", "Python", "Docker & AWS", "PostgreSQL", "Tailwind CSS", "REST APIs"
];

const ROLES = [
  "AI & Data Science Engineer",
  "Generative AI Developer",
  "Cloud Native Microservices Builder",
  "Full-Stack Software Engineer"
];

export default function PortfolioSite() {
  const [loading, setLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Typewriter effect state
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === currentRole) {
      const timeout = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  // Scroll Progress Bar & Nav Blur
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);
      setScrolled(currentScroll > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSend = (e) => {
    e.preventDefault();
    setSending(true);
    const mailSubject = encodeURIComponent(form.subject || `Portfolio Message from ${form.name || "Visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— From: ${form.name} (${form.email})`);
    setTimeout(() => {
      window.location.href = `mailto:vinodsutar3881@gmail.com?subject=${mailSubject}&body=${body}`;
      setSending(false);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 400);
  };

  const handleSubmit = handleSend;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-hidden font-sans">
      <CustomCursor />
      <ThreeBackgroundScene />

      {/* Ambient background glows */}
      <div className="ambient-glow-cyan top-10 left-[-150px] opacity-40 pointer-events-none" />
      <div className="ambient-glow-purple top-[400px] right-[-150px] opacity-40 pointer-events-none" />

      {/* Reading Progress Indicator */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* NAVIGATION BAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? "bg-[#030712]/90 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Logo Badge */}
          <a href="#home" className="flex items-center gap-3 font-bold text-white group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-600 p-[1.5px] shadow-[0_0_20px_rgba(56,189,248,0.25)] group-hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all">
              <div className="w-full h-full bg-[#0a0f1d] rounded-2xl flex items-center justify-center font-black text-xs text-cyan-300 tracking-wider">
                VS.
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-wide text-white group-hover:text-cyan-400 transition-colors">
                Vinod Sutar
              </span>
              <span className="text-[10px] font-mono text-cyan-400/80">AI & DS Engineer</span>
            </div>
          </a>

          {/* Floating Pill Navigation */}
          <div className="hidden lg:flex items-center gap-1.5 bg-[#0e172a]/80 border border-white/[0.1] rounded-full px-4 py-1.5 backdrop-blur-xl shadow-lg">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-4 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] rounded-full transition-all"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href="mailto:vinodsutar3881@gmail.com"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/[0.08] hover:border-cyan-400/40 transition-all"
            >
              <Download size={13} className="text-cyan-400" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white text-xs font-semibold shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:scale-105 transition-all"
            >
              Hire me →
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-slate-300 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-b border-white/[0.08] bg-[#030712]/98 backdrop-blur-2xl px-6 py-4 space-y-2 overflow-hidden shadow-2xl"
            >
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-2 border-t border-white/[0.08] flex items-center gap-3">
                <a
                  href="mailto:vinodsutar3881@gmail.com"
                  className="flex-1 py-2 text-center rounded-xl bg-white/[0.05] border border-white/[0.1] text-xs font-semibold text-white"
                >
                  Contact Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative z-10 pt-32 lg:pt-40 pb-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Column */}
          <motion.div initial="hidden" animate="visible" variants={stagger} className="lg:col-span-7">
            {/* Pulsing Pill Status (Just like Nainesh's, but richer) */}
            <motion.div variants={fadeUp} className="mb-6 inline-block">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-medium backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                </span>
                <span>Open for Full-Stack & Generative AI Roles</span>
              </div>
            </motion.div>

            {/* Sub-label */}
            <motion.p
              variants={fadeUp}
              className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-cyan-400 font-bold mb-3"
            >
              DATA SCIENCE · MICROSERVICES · GENERATIVE AI
            </motion.p>

            {/* Main Name Heading (Noticeably Bigger) */}
            <motion.h1
              variants={fadeUp}
              className="text-6xl sm:text-8xl lg:text-9xl font-black text-white leading-[1.02] tracking-tight mb-4"
            >
              Vinod <br />
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                Sutar
              </span>
            </motion.h1>

            {/* Animated Dynamic Typewriter Role */}
            <motion.div variants={fadeUp} className="h-10 sm:h-12 flex items-center mb-6">
              <span className="text-xl sm:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {displayText}
              </span>
              <span className="w-0.5 h-6 sm:h-8 ml-1.5 bg-cyan-400 animate-cursor-blink" />
            </motion.div>

            {/* Value Proposition Description */}
            <motion.p variants={fadeUp} className="text-slate-300 text-base sm:text-lg max-w-xl mb-9 leading-relaxed font-normal">
              I architect high-throughput <strong className="text-white font-semibold">Java Spring Boot microservices</strong> and build production <strong className="text-cyan-300 font-semibold">Generative AI systems</strong> end-to-end — from RAG vector knowledge bases to responsive full-stack software.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-12">
              <a
                href="#portfolio"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-semibold text-sm shadow-[0_0_30px_rgba(56,189,248,0.35)] hover:shadow-[0_0_40px_rgba(168,85,247,0.55)] hover:scale-105 transition-all flex items-center gap-2"
              >
                View Selected Work <ChevronRight size={16} />
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-full bg-white/[0.04] border border-white/[0.12] text-white font-semibold text-sm hover:bg-white/[0.08] hover:border-cyan-400/40 transition-all"
              >
                Let's Talk
              </a>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-6 pt-6 border-t border-white/[0.08] max-w-lg">
              <div>
                <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent mb-1">6+</p>
                <p className="text-xs text-slate-400 font-medium">Shipped Projects</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-1">12+</p>
                <p className="text-xs text-slate-400 font-medium">REST Endpoints Built</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-1">2026</p>
                <p className="text-xs text-slate-400 font-medium">B.E. AI & DS Batch</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Interactive 3D Quantum Neural Core + Architecture Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 w-full flex justify-center lg:justify-end"
          >
            <ThreeHeroVisual />
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              About Me
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Turning Ideas into <span className="text-[#5B8CFF]">Intelligent</span> Solutions
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Narrative */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-5 space-y-4">
              <p className="text-slate-300 text-base leading-relaxed">
                I am an AI & DS student with a passion for building innovative web applications and exploring the world of artificial intelligence. I love solving real-world problems using technology and continuously learning new skills to grow as a developer.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Hands-on with Java Spring Boot backend architectures, React frontends, and AI pipelines (RAG, LLM integrations, and computer vision). I strive for clean, maintainable code and robust software systems.
              </p>
              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-white text-xs font-semibold hover:border-blue-500/40 transition-colors"
                >
                  More About Me <ChevronRight size={14} className="text-blue-400" />
                </a>
              </div>
            </motion.div>

            {/* Middle Quick Info Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-3 bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 backdrop-blur-md space-y-5"
            >
              {QUICK_FACTS.map((q, i) => {
                const Icon = q.icon;
                return (
                  <div key={i} className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                      <Icon size={15} />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">{q.label}</p>
                      <p className="text-xs font-semibold text-white">{q.val}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Right: Holographic 3D AI Cube (Exact match to reference) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-4 flex justify-center"
            >
              <ThreeAICube />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="relative z-10 py-24 px-6 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              My Skills
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Technologies I <span className="text-[#5B8CFF]">Work</span> With
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {SKILL_GROUPS.map((s, idx) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  variants={fadeUp}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="group relative bg-[#090d21]/70 border border-white/[0.08] hover:border-blue-500/50 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 shadow-lg hover:shadow-[0_10px_30px_rgba(91,140,255,0.15)] flex flex-col justify-between"
                >
                  {/* Subtle active neon hover border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div>
                    {/* Icon with 8deg tilt on hover */}
                    <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-blue-400 mb-4 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                      <Icon size={22} style={{ color: s.color }} />
                    </div>

                    <h3 className="text-base font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mb-2">{s.sub}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-slate-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section id="experience" className="relative z-10 py-24 px-6 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              My Experience
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              My Professional <span className="text-[#5B8CFF]">Journey</span>
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Timeline Left */}
            <div className="lg:col-span-7 relative pl-8 border-l border-white/[0.12] space-y-10">
              {EXPERIENCE.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative group"
                >
                  {/* Glowing Node on timeline line */}
                  <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-[#050816] border-2 border-blue-500 flex items-center justify-center group-hover:border-cyan-400 group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(91,140,255,0.6)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 group-hover:bg-cyan-400" />
                  </div>

                  <div className="bg-white/[0.02] border border-white/[0.08] group-hover:border-blue-500/30 rounded-2xl p-6 backdrop-blur-md transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-cyan-400 font-semibold">{exp.period}</span>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 font-semibold">
                        {exp.badge}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-0.5">{exp.role}</h3>
                    <p className="text-xs text-slate-400 mb-3">{exp.company}</p>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">{exp.desc}</p>

                    <ul className="space-y-1.5">
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx} className="text-xs text-slate-400 flex items-start gap-2">
                          <span className="text-blue-400 mt-0.5">▹</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Side Visual & Quote Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#090d21]/60 backdrop-blur-md p-8 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                <p className="text-slate-300 text-lg font-serif italic mb-4 leading-relaxed">
                  "Small steps every day lead to big results."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                    VS
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Vinod Sutar</p>
                    <p className="text-[11px] text-slate-400 font-mono">B.E. AI & DS (2026)</p>
                  </div>
                </div>
              </div>

              {/* Terminal-style snippet */}
              <div className="rounded-2xl border border-white/[0.08] bg-slate-950/80 p-5 font-mono text-xs text-slate-400">
                <div className="flex items-center gap-1.5 pb-3 border-b border-white/[0.06] mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                  <span className="text-[11px] text-slate-500 ml-2">engineer_status.sh</span>
                </div>
                <p className="text-blue-400">$ whoami</p>
                <p className="text-slate-300">Vinod Sutar · AI & Data Science Engineer</p>
                <p className="text-blue-400 mt-2">$ status</p>
                <p className="text-emerald-400">● Ready to deploy & open for opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="relative z-10 py-24 px-6 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              My Education
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Academic <span className="text-[#5B8CFF]">Background</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative bg-[#090d21]/60 border border-white/[0.08] hover:border-blue-500/40 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <GraduationCap size={20} />
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 font-semibold mb-1 block">{edu.period}</span>
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-slate-400 mb-3">{edu.school}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{edu.details}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06]">
                  <span className="text-[11px] font-mono text-slate-400">{edu.grade}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="portfolio" className="relative z-10 py-24 px-6 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <motion.div variants={fadeUp} className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                My Projects
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Featured <span className="text-[#5B8CFF]">Projects</span>
              </motion.h2>
            </div>
            <a
              href="https://github.com/vinod881"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-400 hover:text-cyan-400 transition-colors"
            >
              View GitHub Profile <ArrowUpRight size={14} />
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {PROJECTS.map((proj, idx) => (
              <motion.div
                key={proj.title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative bg-[#090d21]/70 border border-white/[0.08] hover:border-blue-500/50 rounded-2xl overflow-hidden backdrop-blur-md transition-all duration-300 shadow-xl flex flex-col"
              >
                {/* Project Image Container with subtle zoom & overlay */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  {/* Subtle Dark Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090d21] via-transparent to-transparent opacity-90" />

                  {/* Hover Overlay with Live Demo and Code Links */}
                  <div className="absolute inset-0 bg-[#050816]/75 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md"
                    >
                      <ExternalLink size={13} /> Live Demo
                    </a>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Github size={13} /> GitHub
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 font-semibold mb-1 block">
                      {proj.tag}
                    </span>
                    <h3 className="text-base font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">
                      {proj.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="text-xs font-semibold text-blue-400 hover:text-white transition-colors"
                    >
                      Details & Architecture →
                    </button>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      <Github size={15} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="relative z-10 py-24 px-6 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              Get In Touch
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let's Work <span className="text-[#5B8CFF]">Together</span>
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-slate-300 text-base leading-relaxed">
                I'm always open to new opportunities, interesting projects, and collaborations. Feel free to reach out directly!
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:vinodsutar3881@gmail.com"
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-blue-500/40 text-slate-300 hover:text-white transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-slate-400 uppercase">Email</p>
                    <p className="text-xs font-semibold text-white">vinodsutar3881@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://linkedin.com/in/vinod-sutar-092671357/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-blue-500/40 text-slate-300 hover:text-white transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Linkedin size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-slate-400 uppercase">LinkedIn</p>
                    <p className="text-xs font-semibold text-white">linkedin.com/in/vinod-sutar</p>
                  </div>
                </a>

                <a
                  href="https://github.com/vinod881"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-blue-500/40 text-slate-300 hover:text-white transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Github size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-slate-400 uppercase">GitHub</p>
                    <p className="text-xs font-semibold text-white">github.com/vinod881</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-[#090d21]/70 border border-white/[0.08] rounded-2xl p-8 backdrop-blur-md shadow-2xl">
              <form onSubmit={handleSend} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange("name")}
                      placeholder="e.g. John Doe"
                      className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Your Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange("email")}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={handleChange("subject")}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange("message")}
                    placeholder="Write your message here..."
                    className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="group w-full py-3 rounded-xl bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] hover:from-[#4c7ef3] hover:to-[#7c4ae6] text-white font-semibold text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
                >
                  <span>{sending ? "Opening Mail..." : "Send Message"}</span>
                  <Send size={15} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.08] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5B8CFF] to-[#8B5CF6] flex items-center justify-center text-xs font-black text-white">
              VS
            </div>
            <div>
              <p className="text-xs font-bold text-white">Vinod Sutar</p>
              <p className="text-[10px] font-mono text-slate-400">AI & ML Student · Web Developer</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-400 font-medium">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          <p className="text-[11px] font-mono text-slate-500">
            © 2026 Vinod Sutar. All rights reserved.
          </p>
        </div>
      </footer>

      {/* PROJECT DETAILS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-[#050816]/85"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#090d21] border border-white/[0.12] rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>

              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold block mb-2">
                {selectedProject.tag}
              </span>
              <h3 className="text-2xl font-bold text-white mb-4">{selectedProject.title}</h3>

              <div className="w-full h-56 rounded-2xl overflow-hidden bg-slate-950 mb-6">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {selectedProject.longDesc || selectedProject.desc}
              </p>

              <div className="flex gap-4 pt-4 border-t border-white/[0.08]">
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-2"
                >
                  <ExternalLink size={14} /> Open Demo
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white text-xs font-semibold flex items-center gap-2"
                >
                  <Github size={14} /> GitHub Repository
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
