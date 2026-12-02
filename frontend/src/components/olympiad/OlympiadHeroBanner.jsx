"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const HERO_SLIDES = [
  {
    id: "result-foundation",
    src: "/images/result-banner-foundation.png",
    alt: "Lakshya Foundation & Olympiad Results Banner",
    bgClass: "bg-[#fef6e4]",
  },
  {
    id: "result-jee",
    src: "/images/result-banner-jee.png",
    alt: "Lakshya JEE Advanced Result Banner",
    bgClass: "bg-[#f2f7ff]",
  },
  {
    id: "result-neet",
    src: "/images/result-banner-neet.png",
    alt: "Lakshya NEET Result Banner",
    bgClass: "bg-gradient-to-b from-[#fcd719] via-[#fcd719] to-[#094382]",
  },
  {
    id: "banner-1",
    src: "/images/banner1.png",
    alt: "Lakshya Student Achievers Banner",
    bgClass: "bg-[#072b61]",
  },
  {
    id: "banner-2",
    src: "/images/banner2.png",
    alt: "Lakshya Grand Scholarship & Aptitude Test Banner",
    bgClass: "bg-white",
  },
];

export default function OlympiadHeroBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative w-full bg-white"
      aria-label="Lakshya Olympiad Hero Banner"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: "16/5", minHeight: "200px" }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeSlide}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${slide.bgClass} ${
              idx === activeSlide ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              className="object-contain object-center"
              priority={idx === 0}
            />
          </div>
        ))}

        {/* Left Edge Carousel Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous banner"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 hover:bg-white text-[#C8102E] shadow-lg flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
        >
          <FaChevronLeft className="w-4 h-4" />
        </button>

        {/* Right Edge Carousel Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next banner"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 hover:bg-white text-[#C8102E] shadow-lg flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
        >
          <FaChevronRight className="w-4 h-4" />
        </button>

        {/* Bottom Center Slide Bar Indicators */}
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/25 backdrop-blur-xs px-3 py-1.5 rounded-full"
          role="tablist"
          aria-label="Olympiad banner slides"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Slide ${idx + 1}: ${slide.alt}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? "w-7 bg-[#C8102E]"
                  : "w-2.5 bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
