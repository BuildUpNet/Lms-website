"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroBanner from "@/components/HeroBanner";
import CourseCard from "@/components/CourseCard";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import { courseAPI, teacherAPI } from "@/services/api";
import {
  FaStar,
  FaCheckCircle,
  FaRocket,
  FaMedal,
  FaAward,
  FaAtom,
  FaBookOpen,
  FaTrophy,
  FaChalkboardTeacher,
  FaArrowRight,
  FaClock,
  FaUsers,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaCheck,
  FaQuoteRight,
  FaChevronLeft,
  FaChevronRight,
  FaInfoCircle,
  FaClipboardList,
  FaComments,
  FaCamera,
} from "react-icons/fa";
import { FaUserDoctor } from "react-icons/fa6";
import { HiLightBulb } from "react-icons/hi2";

/* ─── Data ────────────────────────────────────────────────────── */
const API_ORIGIN = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/api\/?$/, "");

const categories = [
  {
    id: "iit-jee",
    roadmapKey: "iit-jee",
    title: "IIT-JEE",
    subtitle: "Mains & Advanced",
    target: "Class 11, 12 & Droppers",
    count: "2,000+ Enrolled",
    badgeText: "Top Choice",
    BadgeIcon: FaStar,
    MainIcon: FaAtom,
    highlights: ["IITian Faculty", "Daily DPPs", "All-India CBTs"],
    color: "bg-red-50/50 hover:bg-white",
    borderColor: "border-red-100 hover:border-[#C8102E]",
    activeBorder: "border-[#C8102E] ring-2 ring-[#C8102E]/20 bg-white",
    iconBg: "bg-[#C8102E]",
    accentColor: "text-[#C8102E]",
    badgeBg: "bg-red-100 text-[#C8102E]",
    dotColor: "bg-[#C8102E]",
    glowShadow: "hover:shadow-xl hover:shadow-red-500/15",
  },
  {
    id: "neet",
    roadmapKey: "neet",
    title: "NEET (UG)",
    subtitle: "Medical Entrance",
    target: "Class 11, 12 & Repeaters",
    count: "3,200+ Enrolled",
    badgeText: "High Selection Rate",
    BadgeIcon: FaCheckCircle,
    MainIcon: FaUserDoctor,
    highlights: ["NCERT Line-by-Line", "Daily 90 MCQs", "720-Mark OMRs"],
    color: "bg-emerald-50/50 hover:bg-white",
    borderColor: "border-emerald-100 hover:border-emerald-500",
    activeBorder: "border-emerald-600 ring-2 ring-emerald-500/20 bg-white",
    iconBg: "bg-emerald-600",
    accentColor: "text-emerald-700",
    badgeBg: "bg-emerald-100 text-emerald-800",
    dotColor: "bg-emerald-500",
    glowShadow: "hover:shadow-xl hover:shadow-emerald-500/15",
  },
  {
    id: "foundation",
    roadmapKey: "foundation",
    title: "Foundation",
    subtitle: "Class VIII – X",
    target: "Olympiad & NTSE Primers",
    count: "4,100+ Enrolled",
    badgeText: "Early Advantage",
    BadgeIcon: FaRocket,
    MainIcon: FaBookOpen,
    highlights: ["Logic & Aptitude", "School Toppers", "Maths & Science"],
    color: "bg-blue-50/50 hover:bg-white",
    borderColor: "border-blue-100 hover:border-blue-500",
    activeBorder: "border-blue-600 ring-2 ring-blue-500/20 bg-white",
    iconBg: "bg-blue-600",
    accentColor: "text-blue-700",
    badgeBg: "bg-blue-100 text-blue-800",
    dotColor: "bg-blue-500",
    glowShadow: "hover:shadow-xl hover:shadow-blue-500/15",
  },
  {
    id: "olympiad",
    roadmapKey: "foundation",
    title: "Olympiad",
    subtitle: "National & Global",
    target: "Classes VI to XII",
    count: "900+ Enrolled",
    badgeText: "Medalist Mentors",
    BadgeIcon: FaMedal,
    MainIcon: FaTrophy,
    highlights: ["HOTS Question Sets", "NSO / IMO / NSEC", "Step Guidance"],
    color: "bg-purple-50/50 hover:bg-white",
    borderColor: "border-purple-100 hover:border-purple-500",
    activeBorder: "border-purple-600 ring-2 ring-purple-500/20 bg-white",
    iconBg: "bg-purple-600",
    accentColor: "text-purple-700",
    badgeBg: "bg-purple-100 text-purple-800",
    dotColor: "bg-purple-500",
    glowShadow: "hover:shadow-xl hover:shadow-purple-500/15",
  },
  {
    id: "ncert",
    roadmapKey: "foundation",
    title: "NCERT & Boards",
    subtitle: "School Curriculum",
    target: "Classes VI to XII",
    count: "1,200+ Enrolled",
    badgeText: "98%+ Board Target",
    BadgeIcon: FaAward,
    MainIcon: FaChalkboardTeacher,
    highlights: ["Concept Derivations", "Answer Writing", "Chapter Notes"],
    color: "bg-amber-50/50 hover:bg-white",
    borderColor: "border-amber-100 hover:border-amber-500",
    activeBorder: "border-amber-600 ring-2 ring-amber-500/20 bg-white",
    iconBg: "bg-amber-600",
    accentColor: "text-amber-700",
    badgeBg: "bg-amber-100 text-amber-800",
    dotColor: "bg-amber-500",
    glowShadow: "hover:shadow-xl hover:shadow-amber-500/15",
  },
];

const whyUs = [
  {
    icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
    title: "Proven Track Record",
    desc: "1000+ IIT selections and 2000+ NEET qualifiers in the last decade. Our results speak for themselves.",
  },
  {
    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
    title: "Expert Faculty",
    desc: "Learn from IITians, NITians, and doctors with 10–20 years of teaching experience in IIT-JEE and NEET.",
  },
  {
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
    title: "Structured Study Plan",
    desc: "Topic-wise daily practice problems, weekly tests, and monthly all-India mock exams with detailed analytics.",
  },
  {
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
    title: "24/7 Doubt Resolution",
    desc: "Ask doubts anytime via our app or WhatsApp group. Faculty-monitored doubt sessions every evening.",
  },
  {
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    title: "Performance Analytics",
    desc: "AI-powered student dashboard tracks your progress, rank prediction, and weak areas in real time.",
  },
  {
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    title: "Scholarship Programs",
    desc: "Up to 100% fee waiver for meritorious students. Apply through our annual Lakshya Scholarship Test.",
  },
];

const stats = [
  { value: "19+", label: "Years of Excellence", Icon: FaClock },
  { value: "50,000+", label: "Students Enrolled", Icon: FaUsers },
  { value: "1,000+", label: "IIT Selections", Icon: FaGraduationCap },
  { value: "2,500+", label: "NEET Qualifiers", Icon: FaUserDoctor },
  { value: "5+", label: "City Branches", Icon: FaMapMarkerAlt },
];

function AnimatedStatValue({ value }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const target = Number(value.replace(/[^\d]/g, ""));
  const suffix = value.replace(/[\d,]/g, "");

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let animationFrame;
    let observer;
    const startCounting = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCount(target);
        return;
      }

      const duration = 1600;
      let startTime;
      const animate = (timestamp) => {
        if (startTime === undefined) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        setCount(Math.floor(target * easedProgress));
        if (progress < 1) animationFrame = requestAnimationFrame(animate);
      };
      animationFrame = requestAnimationFrame(animate);
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          startCounting();
        }
      }, { threshold: 0.35 });
      observer.observe(element);
    } else {
      startCounting();
    }

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [target]);

  return <span ref={elementRef}>{count.toLocaleString("en-US")}{suffix}</span>;
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.floor(rating) ? "text-[#F5C518]" : "text-gray-300"}`}
        />
      ))}
      <span className="ml-1 text-xs font-semibold text-gray-600">{rating}</span>
    </div>
  );
}

const courseRoadmaps = {
  "iit-jee": {
    name: "IIT-JEE (Mains & Adv)",
    steps: [
      { step: "01", title: "Concept Mastery", desc: "Core Class 11-12 fundamentals & derivations with senior IITian faculty." },
      { step: "02", title: "Daily DPP Drills", desc: "40+ multi-concept problem sets daily with same-day 1-on-1 doubt clearing." },
      { step: "03", title: "All-India CBT Series", desc: "Proctored full-syllabus mocks on exact NTA test screen interface." },
      { step: "04", title: "Rank Booster Sprints", desc: "Last 15 years PYQ mastery & AI-driven error elimination for top AIR." },
    ]
  },
  "neet": {
    name: "NEET (UG Medical)",
    steps: [
      { step: "01", title: "NCERT Line-by-Line", desc: "Complete NCERT Biology retention with daily diagram and labeling tests." },
      { step: "02", title: "Timed MCQ Practice", desc: "60–90 daily MCQs mastering Assertion-Reason & numerical shortcuts." },
      { step: "03", title: "720-Mark OMR Mocks", desc: "Full 200-min exam rehearsals with OMR bubbling speed management." },
      { step: "04", title: "Negative Score Control", desc: "Targeted error clinics and high-frequency revisions to cross 680+." },
    ]
  },
  "foundation": {
    name: "Class 6–10 Foundation",
    steps: [
      { step: "01", title: "Mental Ability & Basics", desc: "Strengthening logical reasoning, math aptitude, and school syllabus." },
      { step: "02", title: "Olympiad Thinking", desc: "Tackling non-routine higher-order thinking (HOTS) questions for NSO/IMO." },
      { step: "03", title: "Board Writing Mastery", desc: "Step-wise descriptive answer writing to guarantee 98%+ in board exams." },
      { step: "04", title: "Pre-Boards & Class 11 Primer", desc: "Full-length mock board rehearsals and early transition to senior concepts." },
    ]
  },
  "droppers": {
    name: "Repeater / Dropper",
    steps: [
      { step: "01", title: "360° Flaw Diagnostic", desc: "Identifying past attempt weak spots and rapid foundation reset." },
      { step: "02", title: "100+ Daily Sprints", desc: "High-intensity multi-chapter problem solving and zero backlog." },
      { step: "03", title: "Weekly National CBTs", desc: "Twice-weekly full mocks tracking strike rate and percentile growth." },
      { step: "04", title: "Rank Turnaround", desc: "Final 60-day scoring chapters sprint to secure a top national rank." },
    ]
  }
};

/* ─── Page ───── */
export default function Home() {
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [selectedTrack, setSelectedTrack] = useState("iit-jee");
  const [activeCategory, setActiveCategory] = useState(null);
  const [faculty, setFaculty] = useState([]);
  const [facultyLoading, setFacultyLoading] = useState(true);

  useEffect(() => {
    courseAPI.getPublic()
      .then((data) => {
        const activeCourses = data.success && Array.isArray(data.data)
          ? data.data.filter((course) => course.status === "active")
          : [];
        setCourses(activeCourses);
      })
      .catch(() => setCourses([]))
      .finally(() => setCoursesLoading(false));
  }, []);

  useEffect(() => {
    teacherAPI.getPublic()
      .then((response) => {
        if (!response.success || !Array.isArray(response.data)) {
          throw new Error(response.message || "Could not load faculty");
        }
        setFaculty(response.data);
      })
      .catch((error) => {
        console.error("Failed to load public faculty:", error);
        setFaculty([]);
      })
      .finally(() => setFacultyLoading(false));
  }, []);

  const facultyCarouselMaxWidth = faculty.length
    ? `calc(${Array(faculty.length).fill("min(18rem, 82vw) + 1.5rem").join(" + ")})`
    : undefined;

  return (
    <>
      <Navbar />

      <main>
        {/* ── 1. HERO BANNER CAROUSEL ─────────────────────── */}
        <HeroBanner />

        {/* ── 2. BROWSE BY CATEGORY ───────────────────────────── */}
        <section id="about" className="py-20 bg-gradient-to-b from-white via-[#fcfdff] to-white relative overflow-hidden">
          {/* Subtle decorative background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-500/5 blur-[120px] pointer-events-none rounded-full" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#C8102E] text-xs font-bold uppercase tracking-wider mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E] animate-pulse" />
                Explore Our Programs
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] section-title-underline">
                Browse by Category
              </h2>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
                From school foundation to India&apos;s toughest competitive exams — click any program below to discover our curated curriculum and step-by-step preparation roadmap.
              </p>
            </div>

            {/* Interactive Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-7xl mx-auto">
              {categories.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <div
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSelectedTrack(cat.roadmapKey);
                      const el = document.getElementById("roadmap-section");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`group relative rounded-3xl p-5 border text-left cursor-pointer transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 ${cat.glowShadow} ${isSelected
                      ? cat.activeBorder
                      : `${cat.color} ${cat.borderColor}`
                      }`}
                  >
                    {/* Top row: Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2 py-0.5 rounded-md ${cat.badgeBg}`}>
                        <cat.BadgeIcon className="w-2.5 h-2.5" />
                        {cat.badgeText}
                      </span>
                      {isSelected && (
                        <span className="flex h-2 w-2 rounded-full bg-[#C8102E] ring-4 ring-red-100 animate-pulse" />
                      )}
                    </div>

                    {/* Middle: Icon & Titles */}
                    <div>
                      <div
                        className={`w-12 h-12 ${cat.iconBg} rounded-2xl flex items-center justify-center mb-3.5 shadow-md shadow-gray-200 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300`}
                      >
                        <cat.MainIcon className="w-6 h-6 text-white" />
                      </div>

                      <h3 className="font-extrabold text-[#1a1a2e] text-base group-hover:text-[#C8102E] transition-colors leading-tight">
                        {cat.title}
                      </h3>
                      <p className="text-xs font-semibold text-gray-500 mt-0.5">
                        {cat.subtitle}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1 line-clamp-1">
                        {cat.target}
                      </p>

                      {/* Micro Key Highlights */}
                      <div className="mt-3.5 pt-3 border-t border-gray-100 space-y-1">
                        {cat.highlights.map((hl) => (
                          <div key={hl} className="flex items-center gap-1.5 text-[11px] text-gray-600">
                            <span className={`w-1 h-1 rounded-full ${cat.dotColor}`} />
                            <span className="line-clamp-1">{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom: Student Count & Action Link */}
                    <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500">
                        <span className={`w-1.5 h-1.5 rounded-full ${cat.dotColor} animate-pulse`} />
                        {cat.count}
                      </span>

                      <span className={`text-xs font-bold inline-flex items-center gap-1.5 ${cat.accentColor} group-hover:translate-x-1 transition-transform`}>
                        View Track
                        <FaArrowRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick interactive note */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5">
                <FaInfoCircle className="w-4 h-4 text-[#C8102E] shrink-0" />
                Click any category above to synchronize and view the matching 4-step preparation roadmap below.
              </p>
            </div>
          </div>
        </section>

        {/* ── 4. COMPACT COURSE ROADMAP ──────────────────────────────── */}
        {(() => {
          const currentRoadmap = courseRoadmaps[selectedTrack] || courseRoadmaps["iit-jee"];
          return (
            <section id="roadmap-section" className="py-10 bg-[#f7f8fc] border-y border-gray-100 scroll-mt-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Compact Header */}
                <div className="text-center mb-6">
                  <p className="text-[#C8102E] font-bold text-xs uppercase tracking-widest mb-1">
                    Roadmap
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a2e]">
                    4-Step Preparation Roadmap
                  </h2>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1 max-w-lg mx-auto">
                    Select your target course to view the step-by-step path to success.
                  </p>
                </div>

                {/* Course Selection Pills */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {Object.entries(courseRoadmaps).map(([key, val]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedTrack(key)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${selectedTrack === key
                        ? "bg-[#C8102E] text-white shadow-sm"
                        : "bg-white text-gray-700 border border-gray-200 hover:border-[#C8102E] hover:text-[#C8102E]"
                        }`}
                    >
                      {val.name}
                    </button>
                  ))}
                </div>

                {/* 4 Steps Infographic Timeline with Concentric Circles (Inspired by 4 Steps UI Design) */}
                <div className="relative mt-14 mb-8">
                  {/* Desktop Horizontal Connecting Line running behind the centers of the circles */}
                  <div className="hidden lg:block absolute top-[72px] left-[12%] right-[12%] h-[3px] pointer-events-none z-0">
                    <div className="relative w-full h-full bg-gradient-to-r from-amber-300 via-orange-300 via-sky-300 to-red-400 opacity-70">
                      {/* Intermediate node connector dots */}
                      <span className="absolute left-[33.3%] top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-orange-500 shadow-sm" />
                      <span className="absolute left-[66.6%] top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-sky-500 shadow-sm" />
                    </div>
                  </div>

                  {/* 4 Circle Step Nodes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
                    {currentRoadmap.steps.map((st, idx) => {
                      const stepThemes = [
                        {
                          color: "#D97706",
                          text: "text-amber-600",
                          lightBg: "bg-amber-50",
                          badgeText: "text-amber-700",
                          phase: "Phase 01 • Concept Mastery",
                          stroke: "#D97706",
                        },
                        {
                          color: "#EA580C",
                          text: "text-orange-600",
                          lightBg: "bg-orange-50",
                          badgeText: "text-orange-700",
                          phase: "Phase 02 • Daily Rigor",
                          stroke: "#EA580C",
                        },
                        {
                          color: "#0284C7",
                          text: "text-sky-600",
                          lightBg: "bg-sky-50",
                          badgeText: "text-sky-700",
                          phase: "Phase 03 • National CBTs",
                          stroke: "#0284C7",
                        },
                        {
                          color: "#C8102E",
                          text: "text-[#C8102E]",
                          lightBg: "bg-red-50",
                          badgeText: "text-[#C8102E]",
                          phase: "Phase 04 • AIR Rank Booster",
                          stroke: "#C8102E",
                        },
                      ];
                      const theme = stepThemes[idx % stepThemes.length];

                      return (
                        <div
                          key={st.step}
                          className="group flex flex-col items-center text-center cursor-pointer transition-transform duration-300 hover:-translate-y-2"
                        >
                          {/* Concentric Double Outline Circle Node with Spacing Gap */}
                          <div className="relative w-36 h-36 flex items-center justify-center mb-5">

                            {/* Outer Outline 1: Dashed Rotating Border (Spins smoothly on hover) */}
                            <div
                              className="absolute inset-0 rounded-full border-2 border-dashed transition-all duration-700 group-hover:animate-spin-slow pointer-events-none"
                              style={{ borderColor: `${theme.color}55`, transformOrigin: "center center" }}
                            />

                            {/* Outer Outline 2: Color-Filling Circular SVG Ring with Gap */}
                            <svg
                              className="roadmap-step-circle-svg absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                              viewBox="0 0 144 144"
                            >
                              {/* Background subtle guide track */}
                              <circle
                                cx="72"
                                cy="72"
                                r="64"
                                stroke="#f1f5f9"
                                strokeWidth="4"
                                fill="none"
                              />
                              {/* Animated color fill progress ring (fills 360deg on hover) */}
                              <circle
                                cx="72"
                                cy="72"
                                r="64"
                                stroke={theme.stroke}
                                strokeWidth="4"
                                className="step-fill-circle"
                                strokeLinecap="round"
                                fill="none"
                              />
                            </svg>

                            {/* Spacing Gap naturally exists between r=64 (outer ring) and the inner 96px circle */}

                            {/* Inner Circle: Solid Ring & Step Number */}
                            <div
                              className="relative z-10 w-24 h-24 rounded-full bg-white flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-105"
                              style={{
                                borderWidth: "3.5px",
                                borderStyle: "solid",
                                borderColor: theme.color,
                                boxShadow: "0 8px 24px -4px rgba(0, 0, 0, 0.08)",
                              }}
                            >
                              <span
                                className="text-2xl font-black leading-none tracking-tight transition-colors"
                                style={{ color: theme.color }}
                              >
                                {st.step}
                              </span>
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-gray-700 transition-colors mt-1">
                                STEP
                              </span>
                            </div>

                            {/* Soft glowing backlight on hover */}
                            <div
                              className="absolute inset-4 rounded-full opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-25 pointer-events-none"
                              style={{ backgroundColor: theme.color }}
                            />

                            {/* Connector node for small screens */}
                            <span
                              className="lg:hidden absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border-2 bg-white"
                              style={{ borderColor: theme.color }}
                            />
                          </div>

                          {/* Phase Badge */}
                          <span className={`inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${theme.lightBg} ${theme.badgeText} mb-2 transition-transform duration-300 group-hover:scale-105`}>
                            {theme.phase}
                          </span>

                          {/* Step Title */}
                          <h3
                            className="font-extrabold text-[#1a1a2e] text-base transition-colors px-2 leading-snug group-hover:text-[#C8102E]"
                          >
                            {st.title}
                          </h3>

                          {/* Step Description */}
                          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed max-w-[240px] mx-auto px-2">
                            {st.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </section>
          );
        })()}

        {/* ── 5. POPULAR COURSES ──────────────────────────────── */}
        <section id="courses" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
                Our Programs
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] section-title-underline">
                Discover Popular Courses
              </h2>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                Handpicked by our academic board — these courses are designed for maximum rank improvement.
              </p>
            </div>

            {coursesLoading ? (
              <div className="text-center py-16">
                <div className="w-10 h-10 border-4 border-[#C8102E] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                <p className="text-gray-400 text-sm">Loading courses...</p>
              </div>
            ) : courses.length === 0 ? (
              <div className="text-center py-16">
                <FaBookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 text-sm font-medium">No courses available yet.</p>
                <p className="text-gray-300 text-xs mt-1">Check back soon or contact us for more info.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.slice(0, 3).map((c) => {
                  const bookIcon = "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253";
                  return (
                    <CourseCard key={c.id} course={c} />
                  );
                })}
              </div>
            )}
            <div className="text-center mt-10">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-7 py-3 border-2 border-[#C8102E] text-[#C8102E] font-bold rounded-full hover:bg-[#C8102E] hover:text-white transition-all duration-200"
              >
                View All Courses
                <FaArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── 6. WHY CHOOSE US (INTERACTIVE BENTO GRID) ────────────────────────────────── */}
        <WhyChooseUsSection />

        {/* ── 7. MEET OUR FACULTY ─────────────────────────────── */}
        <section id="faculty" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
                Expert Educators
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] section-title-underline">
                Meet Our Faculty
              </h2>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                Meet the educators who guide our students through focused preparation and academic growth.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-100 bg-gradient-to-b from-[#f7f8fc] to-white p-3 shadow-inner sm:p-5">
              <div
                className="faculty-carousel relative mx-auto w-full overflow-hidden rounded-2xl px-2 py-5 sm:px-3 sm:py-6"
                style={{ maxWidth: facultyCarouselMaxWidth }}
                role="region"
                aria-roledescription="carousel"
                aria-label="Meet Our Faculty"
                tabIndex={0}
              >
                {faculty.length > 0 ? (
                  <div
                    className="faculty-carousel-track"
                    style={{ animationDuration: `${faculty.length * 9}s` }}
                  >
                    {[0, 1].map((copy) => (
                      <div
                        key={`faculty-set-${copy}`}
                        className="flex shrink-0 items-stretch gap-6 pr-6"
                        aria-hidden={copy === 1}
                      >
                        {faculty.map((teacher) => {
                          const name = [teacher.first_name, teacher.last_name].filter(Boolean).join(" ");
                          const image = teacher.profile_image
                            ? (/^https?:\/\//i.test(teacher.profile_image)
                              ? teacher.profile_image
                              : `${API_ORIGIN}${teacher.profile_image}`)
                            : null;

                          return (
                            <div
                              key={`${teacher.id}-${copy}`}
                              className="w-72 max-w-[82vw] shrink-0 overflow-hidden rounded-2xl border border-white bg-white text-center shadow-[0_10px_28px_rgba(26,26,46,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(26,26,46,0.16)] group"
                            >
                              <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                                {image ? (
                                  <Image
                                    src={image}
                                    alt={name}
                                    fill
                                    sizes="(min-width: 1024px) 280px, 82vw"
                                    unoptimized
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                ) : (
                                  <span className="text-4xl font-extrabold text-[#C8102E]/50" aria-hidden="true">
                                    {name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2)}
                                  </span>
                                )}
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1a1a2e]/20 to-transparent" />
                              </div>
                              <div className="px-5 pb-6 pt-4">
                                <h3 className="font-bold text-[#1a1a2e] text-base">{name}</h3>
                                {teacher.specialization && (
                                  <p className="mt-1 text-xs font-semibold text-[#C8102E]">{teacher.specialization}</p>
                                )}
                                {teacher.years_experience != null && (
                                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-gray-700">
                                    <FaClock className="w-3 h-3 text-[#C8102E] shrink-0" aria-hidden="true" />
                                    {teacher.years_experience} {Number(teacher.years_experience) === 1 ? "year" : "years"} Experience
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="py-10 text-center text-sm text-gray-500">
                    {facultyLoading ? "Loading faculty..." : "Faculty profiles will be displayed here soon."}
                  </p>
                )}
                <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#f7f8fc] to-transparent sm:w-8" />
                <span className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#f7f8fc] to-transparent sm:w-8" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. TESTIMONIALS ─────────────────────────────────── */}
        <TestimonialsSection />

        {/* ── 8. STATS (BY THE NUMBERS) ────────────────────── */}
        <section className="py-14 bg-gradient-to-r from-[#111322] via-[#1c0f1c] to-[#0f1424] relative overflow-hidden border-y border-white/10">
          {/* Luminous ambient background glows */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[480px] h-[220px] bg-[#C8102E]/20 blur-[120px] pointer-events-none rounded-full" />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[420px] h-[200px] bg-[#F5C518]/15 blur-[120px] pointer-events-none rounded-full" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            {/* Heading */}
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F5C518] text-xs font-bold uppercase tracking-widest mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5C518] animate-pulse" />
                By the Numbers
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Lakshya&apos;s Impact Across India
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 mt-2 max-w-xl mx-auto">
                Transforming ambitions into top national ranks with unmatched consistency and academic excellence.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {stats.map(({ value, label, Icon }) => (
                <div
                  key={label}
                  className="group relative flex flex-col items-center text-center bg-gradient-to-b from-white/[0.08] to-white/[0.02] backdrop-blur-md border border-white/10 rounded-2xl px-4 py-7 transition-all duration-300 hover:border-[#F5C518]/60 hover:bg-white/[0.12] hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#C8102E]/25"
                >
                  {/* Top glowing accent line on hover */}
                  <div className="absolute top-0 inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-[#C8102E] to-transparent opacity-0 group-hover:opacity-100 group-hover:via-[#F5C518] transition-all duration-500 rounded-t-2xl" />

                  {/* Vibrant Icon badge */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#881337] text-white flex items-center justify-center mb-4 shadow-lg shadow-red-900/40 group-hover:from-[#F5C518] group-hover:to-amber-500 group-hover:text-[#1a1a2e] group-hover:shadow-amber-500/30 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
                  </div>

                  {/* Stat Value */}
                  <p className="text-3xl font-extrabold text-[#F5C518] leading-none group-hover:text-white transition-colors duration-300">
                    <AnimatedStatValue value={value} />
                  </p>

                  {/* Label */}
                  <p className="text-xs text-gray-300 mt-2 font-medium leading-tight group-hover:text-amber-200 transition-colors duration-300">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 9. CTA BANNER ───────────────────────────────────── */}
        <section id="contact" className="py-20 bg-gradient-to-br from-[#C8102E] via-red-700 to-[#1a1a2e] relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #F5C518 0%, transparent 50%), radial-gradient(circle at 80% 20%, #fff 0%, transparent 40%)" }} />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-white text-sm font-semibold rounded-full border border-white/20 mb-6">
              <FaStar className="w-4 h-4 text-[#F5C518]" />
              Trusted by 50,000+ Students
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
              Master the Skills to<br />
              <span className="text-[#F5C518]">Drive Your Career</span>
            </h2>
            <p className="text-red-100 text-lg max-w-2xl mx-auto mb-8">
              Your IIT or NEET dream is one decision away. Enroll today and get access to expert faculty,
              a structured study plan, and a community of achievers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="px-8 py-4 bg-[#F5C518] text-[#1a1a2e] font-extrabold rounded-full text-base hover:bg-yellow-400 transition-all duration-200 shadow-xl hover:-translate-y-0.5"
              >
                Enroll Now — Free Counselling
              </Link>
              <Link
                href="#courses"
                className="px-8 py-4 bg-white/10 text-white font-bold rounded-full text-base border border-white/30 hover:bg-white/20 transition-all duration-200"
              >
                Browse Courses
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              {[
                " 1000+ IIT Selections",
                " 2500+ NEET Qualifiers",
                " 4.9/5 Student Rating",
                "19 Years of Excellence",
              ].map((badge) => (
                <span key={badge} className="text-sm text-white/80 font-medium">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
