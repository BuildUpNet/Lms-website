"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { FaStar, FaQuoteRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Arjun Mehta",
    rank: "AIR 243 — IIT-JEE Advanced",
    course: "2-Year Classroom Program (XI-XII)",
    initials: "AM",
    color: "bg-[#C8102E]",
    badgeBg: "bg-red-50 text-[#C8102E] border-red-200/80",
    quote: (
      <>
        Lakshya&apos;s teachers didn&apos;t just teach formulas; they built my{" "}
        <strong className="text-gray-900 font-semibold">first-principles thinking in Physics &amp; Math</strong>.
        The daily practice problems, personalized doubt sessions, and weekly national CBTs were the single biggest reason for my rank.
      </>
    ),
  },
  {
    id: 2,
    name: "Sneha Patel",
    rank: "AIR 115 — NEET-UG (715/720)",
    course: "Target Medical Achievers Batch",
    initials: "SP",
    color: "bg-emerald-600",
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    quote: (
      <>
        The biology faculty at Lakshya is phenomenal. The rigorous{" "}
        <strong className="text-gray-900 font-semibold">NCERT line-by-line drills</strong> and 720-mark OMR simulation tests
        trained my speed and accuracy under real exam pressure. Forever grateful to my mentors.
      </>
    ),
  },
  {
    id: 3,
    name: "Rahul Singh",
    rank: "AIR 512 — 99.8%tile JEE Mains",
    course: "Pinnacle JEE Advanced Batch",
    initials: "RS",
    color: "bg-[#1a1a2e]",
    badgeBg: "bg-slate-100 text-slate-800 border-slate-200/80",
    quote: (
      <>
        I joined Lakshya in Class 11 and it was the best decision of my life. The{" "}
        <strong className="text-gray-900 font-semibold">systematic doubt resolution desk</strong> and 1-on-1 mentor guidance
        helped me eliminate negative marking and stay in the top 99.8 percentile throughout.
      </>
    ),
  },
  {
    id: 4,
    name: "Ananya Singhal",
    rank: "AIR 64 — AIIMS New Delhi",
    course: "NEET Super-30 Intensive",
    initials: "AS",
    color: "bg-purple-600",
    badgeBg: "bg-purple-50 text-purple-700 border-purple-200/80",
    quote: (
      <>
        The high-yield question series and full-length simulated mock tests taught me time management.
        Lakshya made my dream of securing a top medical seat at{" "}
        <strong className="text-gray-900 font-semibold">AIIMS New Delhi</strong> a reality.
      </>
    ),
  },
  {
    id: 5,
    name: "Divyansh Verma",
    rank: "State Rank 1 — NTSE & Olympiad",
    course: "Class 10 Foundation Batch",
    initials: "DV",
    color: "bg-blue-600",
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200/80",
    quote: (
      <>
        Starting early with Lakshya Foundation gave me an unbeatable conceptual edge. I scored{" "}
        <strong className="text-gray-900 font-semibold">98.8% in CBSE 10th Boards</strong> while qualifying for{" "}
        <strong className="text-gray-900 font-semibold">NSO &amp; NTSE Stage-2</strong> with complete ease.
      </>
    ),
  },
];

export default function TestimonialsSection() {
  const SLIDES = [
    ...TESTIMONIALS.slice(-3),
    ...TESTIMONIALS,
    ...TESTIMONIALS.slice(0, 3),
  ];

  // Index 3 corresponds to the first actual testimonial (Arjun Mehta)
  const [currentIndex, setCurrentIndex] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [cardWidth, setCardWidth] = useState(380);
  const [gap, setGap] = useState(24);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isActionLocked = useRef(false);

  // Responsive dimension tracking
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardWidth(Math.min(width - 56, 320));
        setGap(16);
      } else if (width < 1024) {
        setCardWidth(340);
        setGap(20);
      } else {
        setCardWidth(380);
        setGap(24);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalOriginal = TESTIMONIALS.length;
  const activeDot = (currentIndex - 3 + totalOriginal) % totalOriginal;

  const handlePrev = useCallback(() => {
    if (isActionLocked.current) return;
    isActionLocked.current = true;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  const handleNext = useCallback(() => {
    if (isActionLocked.current) return;
    isActionLocked.current = true;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handleDotClick = (dotIdx) => {
    if (isActionLocked.current) return;
    isActionLocked.current = true;
    setIsTransitioning(true);
    setCurrentIndex(dotIdx + 3);
  };

  const handleCardClick = (idx) => {
    if (idx === currentIndex || isActionLocked.current) return;
    isActionLocked.current = true;
    setIsTransitioning(true);
    setCurrentIndex(idx);
  };

  // Infinite seamless looping boundary reset
  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    isActionLocked.current = false;

    if (currentIndex >= 8) {
      // Loop forward: reset to beginning clone
      setIsTransitioning(false);
      setCurrentIndex(3);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    } else if (currentIndex <= 2) {
      // Loop backward: reset to end clone
      setIsTransitioning(false);
      setCurrentIndex(7);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  };

  // Autoplay every 5 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Touch swipe handling
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  // Center calculation formula: offset slides the track so card `currentIndex` is centered in the viewport
  const slotWidth = cardWidth + gap;
  const trackTransform = `translate3d(calc(50% - ${currentIndex * slotWidth + cardWidth / 2}px), 0, 0)`;

  return (
    <section
      className="py-20 bg-gradient-to-b from-[#f7f8fc] via-white to-[#f7f8fc] relative overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Student Testimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
            Success Stories
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1a1a2e] section-title-underline">
            What Our Students Say
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Real stories of transformation, discipline, and national ranks from students who trusted Lakshya Institute with their dreams.
          </p>
        </div>

        {/* Carousel Viewport Container with ample vertical headroom so cards never clip */}
        <div
          className="w-full relative overflow-hidden py-10 sm:py-14"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Subtle edge fade overlays for smooth aesthetic entry & exit */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#f7f8fc] to-transparent z-30" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#f7f8fc] to-transparent z-30" />

          {/* Sliding Track: moves physically horizontally with fluid ease-out physics */}
          <div
            className="flex items-stretch"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: trackTransform,
              transition: isTransitioning
                ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
              willChange: "transform",
            }}
          >
            {SLIDES.map((item, idx) => {
              const isCenter = idx === currentIndex;

              return (
                <div
                  key={`${item.id}-${idx}`}
                  style={{
                    width: `${cardWidth}px`,
                    marginRight: `${gap}px`,
                  }}
                  className="flex-shrink-0 flex items-stretch"
                >
                  <div
                    onClick={() => handleCardClick(idx)}
                    style={{
                      transition:
                        "opacity 400ms ease, box-shadow 400ms ease, border-color 400ms ease, transform 400ms ease",
                    }}
                    className={`w-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative text-left select-none ${
                      isCenter
                        ? "bg-white border-2 border-[#C8102E] ring-4 ring-red-100 shadow-2xl shadow-red-500/15 scale-100 sm:scale-105 opacity-100 z-20 cursor-default"
                        : "bg-white/85 border border-gray-200/90 shadow-sm scale-95 opacity-50 hover:opacity-75 cursor-pointer z-10 hover:bg-white"
                    }`}
                  >
                    {/* Header: Rank Badge & Watermark Quote Icon */}
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs ${item.badgeBg}`}
                        >
                          <FaStar className="w-3 h-3 text-[#F5C518]" />
                          {item.rank}
                        </span>
                        <FaQuoteRight
                          className={`w-6 h-6 transition-colors ${
                            isCenter ? "text-[#C8102E]/25" : "text-gray-300"
                          }`}
                        />
                      </div>

                      {/* Review Text */}
                      <p
                        className={`leading-relaxed italic mb-6 text-sm ${
                          isCenter
                            ? "text-gray-800 font-normal sm:text-base"
                            : "text-gray-600 sm:text-sm"
                        }`}
                      >
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    {/* Footer: Student Avatar, Name, Batch & Star Rating */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 ${item.color} rounded-full flex items-center justify-center text-white font-extrabold text-sm shadow-md ring-2 ring-white flex-shrink-0`}
                        >
                          {item.initials}
                        </div>
                        <div>
                          <h4 className="font-extrabold text-[#1a1a2e] text-sm leading-snug">
                            {item.name}
                          </h4>
                          <p className="text-xs text-gray-500 font-medium">
                            {item.course}
                          </p>
                        </div>
                      </div>

                      {/* 5 Clean Golden Stars */}
                      <div
                        className="flex items-center gap-0.5 flex-shrink-0"
                        aria-label="5 star rating"
                      >
                        {[1, 2, 3, 4, 5].map((s) => (
                          <FaStar key={s} className="w-3.5 h-3.5 text-[#F5C518]" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls: Previous Button, Navigation Dots, Next Button */}
        <div className="flex items-center justify-center gap-4 mt-8 sm:mt-10">
          <button
            type="button"
            onClick={handlePrev}
            className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition-all duration-200 flex items-center justify-center cursor-pointer active:scale-95"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleDotClick(i)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  activeDot === i
                    ? "w-8 h-2.5 bg-[#C8102E] shadow-sm"
                    : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition-all duration-200 flex items-center justify-center cursor-pointer active:scale-95"
            aria-label="Next testimonial"
          >
            <FaChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
