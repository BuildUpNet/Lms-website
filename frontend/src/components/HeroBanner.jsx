"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { heroBannerAPI } from "@/services/api";
import {
  FaClipboardList,
  FaBookOpen,
  FaPlayCircle,
  FaPenNib,
  FaLightbulb,
  FaClock,
  FaUserGraduate,
  FaComments,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const INTERVAL = 10000;
const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/api\/?$/, "");

function orderBannersForDisplay(banners) {
  const uploadedOrder = [...banners].sort((a, b) => Number(a.id) - Number(b.id));
  const positions = Array(uploadedOrder.length).fill(null);
  const automatic = [];

  uploadedOrder.forEach((banner) => {
    const displayOrder = Number(banner.display_order) || 0;
    if (displayOrder === 0) {
      automatic.push(banner);
      return;
    }

    let position = Math.min(displayOrder - 1, positions.length - 1);
    while (position < positions.length && positions[position]) position += 1;
    if (position === positions.length) position = positions.lastIndexOf(null);
    if (position >= 0) positions[position] = banner;
  });

  let automaticIndex = 0;
  for (let position = 0; position < positions.length; position += 1) {
    if (!positions[position]) positions[position] = automatic[automaticIndex++];
  }
  return positions.filter(Boolean);
}

const interactiveFeatures = [
  {
    id: "topic-tests",
    label: "Topic-wise Tests",
    subtext: "Chapter-wise mastery",
    badge: "500+ Tests",
    icon: <FaClipboardList className="h-4 w-4" />,
    details: "Chapter-by-chapter timed quizzes with real-time accuracy percentages, negative marking analysis, and AI recommendations.",
    highlights: ["Detailed Solutions", "Instant Percentile", "Difficulty Levels"],
  },
  {
    id: "homework",
    label: "Regular Homework",
    subtext: "Daily DPP drills",
    badge: "Daily DPP",
    icon: <FaBookOpen className="h-4 w-4" />,
    details: "Curated Daily Practice Problems (DPPs) tailored to every day's class topic, checked regularly by mentors.",
    highlights: ["Handpicked Questions", "Faculty Feedback", "Zero Backlog"],
  },
  {
    id: "videos",
    label: "Topic-wise Videos",
    subtext: "Full HD recorded lectures",
    badge: "4K Video",
    icon: <FaPlayCircle className="h-4 w-4" />,
    details: "High-definition recorded classes for seamless revision with variable playback speed, chapter markers, and downloadable notes.",
    highlights: ["Unlimited Rewatch", "Chapter Timestamps", "Downloadable PDFs"],
  },
  {
    id: "subjective-tests",
    label: "Subjective Tests",
    subtext: "Board exam writing",
    badge: "Descriptive",
    icon: <FaPenNib className="h-4 w-4" />,
    details: "Comprehensive pen-and-paper evaluations designed to build rigorous descriptive writing skills for CBSE/ICSE board toppers.",
    highlights: ["Step-wise Marking", "Examiner Comments", "Model Answer Keys"],
  },
  {
    id: "important-questions",
    label: "Important Questions",
    subtext: "PYQs & expected questions",
    badge: "High Yield",
    icon: <FaLightbulb className="h-4 w-4" />,
    details: "The most recurring exam questions from the past 15 years, along with predicted problems curated by senior Kota faculties.",
    highlights: ["15-Year Archive", "Shortcut Formulas", "Topic Weightage"],
  },
  {
    id: "mock-tests",
    label: "Mock Tests",
    subtext: "Real NTA exam screen",
    badge: "National CBT",
    icon: <FaClock className="h-4 w-4" />,
    details: "Full 3-hour computer-based mocks simulating the exact NTA/NEET test interface to eliminate exam-day anxiety.",
    highlights: ["Exact NTA UI", "AIR Rank Predictor", "Time-per-Question"],
  },
  {
    id: "career-guidance",
    label: "Career Guidance",
    subtext: "Mentorship & roadmaps",
    badge: "1-on-1 Mentor",
    icon: <FaUserGraduate className="h-4 w-4" />,
    details: "Strategic counseling with experienced educators, college cutoff guidance, and stress-management sessions.",
  },
  {
    id: "doubt-solving",
    label: "Doubt Solving",
    subtext: "24/7 dedicated support",
    badge: "Instant Help",
    icon: <FaComments className="h-4 w-4" />,
    details: "Dedicated physical doubt desks on campus and photo-upload instant clearing through our smart student portal.",
    highlights: ["Photo Upload Solves", "Faculty Desks", "Evening Clinics"],
  },
];

export default function HeroBanner() {
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    let active = true;
    const fetchHeroBanners = async () => {
      try {
        const response = await heroBannerAPI.getActive();
        if (!response.success || !Array.isArray(response.data)) {
          throw new Error(response.message || "Invalid hero banner response");
        }

        const banners = orderBannersForDisplay(response.data)
          .map((image) => ({
            src: /^https?:\/\//i.test(image.image_url)
              ? image.image_url
              : `${API_BASE}${image.image_url}`,
            alt: image.title || "Lakshya banner",
          }));

        if (active) {
          setSlides(banners);
          setIndex(0);
        }
      } catch (error) {
        console.error("Failed to load hero banners:", error);
      }
    };

    fetchHeroBanners();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides.length > 0 ? index % slides.length : 0;
  const next = () => setIndex((currentIndex) => (currentIndex + 1) % slides.length);
  const prev = () => setIndex((currentIndex) => (currentIndex - 1 + slides.length) % slides.length);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -260, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 260, behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full bg-white" aria-label="Hero banner">
      {/* ── Slideshow ──────────────────────────────────────────────── */}
      <div
        className={`relative w-full ${slides.length === 0 ? "hidden" : ""}`}
        style={{ aspectRatio: "16/5", minHeight: "200px" }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent z-[1]" />
          {slides.map((slide, slideIndex) => (
            <img
              key={`${slide.src}-${slideIndex}`}
              src={slide.src}
              alt={slide.alt}
              aria-hidden={slideIndex !== current}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${slideIndex === current ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>

        {/* Prev button */}
        {slides.length > 1 && (
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/80 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-105"
          >
            <FaChevronLeft className="w-4 h-4 text-[#C8102E]" />
          </button>
        )}

        {/* Next button */}
        {slides.length > 1 && (
          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/80 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-105"
          >
            <FaChevronRight className="w-4 h-4 text-[#C8102E]" />
          </button>
        )}

        {/* Dot indicators */}
        {slides.length > 1 && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
            {slides.map((_, slideIndex) => (
              <button
                key={slideIndex}
                onClick={() => setIndex(slideIndex)}
                aria-label={`Go to slide ${slideIndex + 1}`}
                className={`rounded-full transition-all duration-300 ${slideIndex === current ? "w-6 h-2.5 bg-[#C8102E]" : "w-2.5 h-2.5 bg-white/60 hover:bg-white"}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Interactive Feature Ribbon (Topic-wise Tests, DPPs, Live Classes...) ──────────────── */}
      <div className="relative border-b border-gray-100 bg-gradient-to-b from-white via-gray-50/50 to-white py-4 sm:py-5" role="region" aria-label="Core Academic Features">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          
          {/* Header indicator */}
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-[#C8102E] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Lakshya Learning Ecosystem
              </span>
            </div>
            
            {/* Scroll navigation arrows for small/medium screens */}
            <div className="flex items-center gap-1.5 sm:hidden">
              <button
                onClick={scrollLeft}
                aria-label="Scroll features left"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-xs hover:border-[#C8102E] hover:text-[#C8102E] active:scale-95 transition-all"
              >
                <FaChevronLeft className="h-3 w-3" />
              </button>
              <button
                onClick={scrollRight}
                aria-label="Scroll features right"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-xs hover:border-[#C8102E] hover:text-[#C8102E] active:scale-95 transition-all"
              >
                <FaChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Cards strip */}
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-none sm:grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 sm:gap-2.5 sm:overflow-visible"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {interactiveFeatures.map((feat) => (
              <div
                key={feat.id}
                className="group relative flex min-w-[150px] shrink-0 sm:min-w-0 sm:shrink flex-col justify-between rounded-xl p-2.5 text-left transition-all duration-300 border border-gray-200/80 bg-white hover:border-[#C8102E]/60 hover:bg-gradient-to-b hover:from-white hover:to-red-50/30 hover:shadow-md hover:-translate-y-1"
              >
                {/* Top row: Icon + Pill badge */}
                <div className="flex items-center justify-between mb-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#C8102E] group-hover:bg-[#C8102E] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    {feat.icon}
                  </span>

                  <span className="rounded-md bg-gray-100/90 px-1.5 py-0.5 text-[9px] font-semibold text-gray-500 group-hover:bg-red-50 group-hover:text-[#C8102E] transition-colors">
                    {feat.badge}
                  </span>
                </div>

                {/* Feature Label */}
                <div>
                  <h3 className="text-xs font-bold leading-tight text-[#1a1a2e] group-hover:text-[#C8102E] transition-colors line-clamp-1">
                    {feat.label}
                  </h3>
                  <p className="mt-0.5 text-[10px] text-gray-400 group-hover:text-gray-600 transition-colors line-clamp-1">
                    {feat.subtext}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
