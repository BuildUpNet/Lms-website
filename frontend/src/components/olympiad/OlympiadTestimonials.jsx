"use client";

import { useState, useEffect } from "react";
import {
  FaStar,
  FaQuoteLeft,
  FaTrophy,
  FaMedal,
  FaUserGraduate,
  FaUsers,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
} from "react-icons/fa";

const OLYMPIAD_TESTIMONIALS = [
  {
    id: "aarav-ioqm",
    role: "student",
    roleLabel: "Student",
    name: "Aarav Sharma",
    classInfo: "Class 10 · Sangrur",
    achievement: "IOQM & RMO Qualifier",
    track: "Mathematics Olympiad",
    initials: "AS",
    rating: 5,
    highlight: "Proof-writing workshops changed how I approach geometry & number theory.",
    quote:
      "Before joining Lakshya Olympiad Wing, non-routine Olympiad problems felt intimidating. Our IITian mentors broke every concept down from first principles and reviewed my written proofs every week. Clearing IOQM and qualifying for RMO gave me immense confidence.",
  },
  {
    id: "meera-parent",
    role: "parent",
    roleLabel: "Parent",
    name: "Mrs. Kavita Bansal",
    classInfo: "Parent of Vihaan (Class 8) · Patiala",
    achievement: "SOF NSO Zonal Gold",
    track: "Junior & Science Olympiad",
    initials: "KB",
    rating: 5,
    highlight: "Regular diagnostic feedback kept us informed without putting pressure on our son.",
    quote:
      "What sets Lakshya apart is personal attention. Every month, faculty shared exact topic-wise strengths and mistake analysis with us. Vihaan not only won a Zonal Gold Medal in NSO, his school science fundamentals also became effortless.",
  },
  {
    id: "rohan-nsep",
    role: "student",
    roleLabel: "Student",
    name: "Rohanpreet Singh",
    classInfo: "Class 11 · Barnala",
    achievement: "NSEP Top 1% State Merit",
    track: "Science Olympiad",
    initials: "RS",
    rating: 5,
    highlight: "Experimental physics sessions & 10-year archive drills made all the difference.",
    quote:
      "Lakshya's Physics Olympiad sheets go far beyond routine JEE numericals. The evening doubt clinics and simulated national-stage tests helped me manage time accurately and finish in the top 1% state merit list in NSEP.",
  },
  {
    id: "sunita-parent",
    role: "parent",
    roleLabel: "Parent",
    name: "Mr. Rajesh Garg",
    classInfo: "Parent of Ananya (Class 7) · Sangrur",
    achievement: "NSTSE All-India Top 50",
    track: "Junior Foundation",
    initials: "RG",
    rating: 5,
    highlight: "Built genuine curiosity and logical speed early without rote memorization.",
    quote:
      "We wanted Ananya to develop logical reasoning rather than just mugging up school chapters. Lakshya's mental ability workshops and weekly HOTS assignments sparked real excitement for Maths and Science in her.",
  },
  {
    id: "ishita-injso",
    role: "student",
    roleLabel: "Student",
    name: "Ishita Jindal",
    classInfo: "Class 9 · Dhuri",
    achievement: "NSEJS Qualifier",
    track: "Junior Science Olympiad",
    initials: "IJ",
    rating: 5,
    highlight: "Integrated Physics, Chemistry & Biology mentoring under one roof.",
    quote:
      "Preparing for NSEJS in Class 9 seemed tough because it covers Class 11 concepts too. The teachers at Lakshya paced every module smoothly and cleared even my smallest doubts after class. Qualifying NSEJS was my proudest milestone.",
  },
  {
    id: "dev-parent",
    role: "parent",
    roleLabel: "Parent",
    name: "Dr. Harpreet Kaur",
    classInfo: "Parent of Kabir (Class 10) · Sunam",
    achievement: "IMO International Rank 18",
    track: "Mathematics Olympiad",
    initials: "HK",
    rating: 5,
    highlight: "Structured balance between CBSE board prep and competitive Olympiads.",
    quote:
      "As parents, we worried Olympiad prep might clash with Class 10 board exams. Lakshya's curriculum aligned both seamlessly—Kabir scored 98.4% in pre-boards and achieved International Rank 18 in SOF IMO.",
  },
];

const FILTER_TABS = [
  { id: "all", label: "All Stories", icon: FaUsers },
  { id: "student", label: "Students", icon: FaUserGraduate },
  { id: "parent", label: "Parents", icon: FaTrophy },
];

export default function OlympiadTestimonials() {
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(OLYMPIAD_TESTIMONIALS[0].id);
  const [isHovered, setIsHovered] = useState(false);

  const filteredList =
    roleFilter === "all"
      ? OLYMPIAD_TESTIMONIALS
      : OLYMPIAD_TESTIMONIALS.filter((item) => item.role === roleFilter);

  const activeIndex = Math.max(
    0,
    filteredList.findIndex((item) => item.id === selectedId)
  );
  const activeItem = filteredList[activeIndex] || filteredList[0];

  useEffect(() => {
    if (isHovered || filteredList.length <= 1) return undefined;
    const timer = setInterval(() => {
      setSelectedId((prevId) => {
        const idx = filteredList.findIndex((item) => item.id === prevId);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % filteredList.length;
        return filteredList[nextIdx].id;
      });
    }, 5500);
    return () => clearInterval(timer);
  }, [isHovered, filteredList]);

  const handleFilterChange = (nextFilter) => {
    setRoleFilter(nextFilter);
    const nextList =
      nextFilter === "all"
        ? OLYMPIAD_TESTIMONIALS
        : OLYMPIAD_TESTIMONIALS.filter((item) => item.role === nextFilter);
    if (nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + filteredList.length) % filteredList.length;
    setSelectedId(filteredList[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % filteredList.length;
    setSelectedId(filteredList[nextIdx].id);
  };

  return (
    <section
      className="py-16 sm:py-20 bg-white border-t border-gray-100"
      aria-label="Olympiad Student and Parent Testimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-[#C8102E] text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
              <FaMedal className="w-3.5 h-3.5 text-[#C8102E]" />
              Voices of Lakshya Olympiad
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] tracking-tight">
              Real Stories from{" "}
              <span className="text-[#C8102E]">Champions &amp; Parents</span>
            </h2>
            <p className="text-base text-gray-600 mt-2 max-w-2xl">
              Hover or click any story card to inspect how Lakshya&apos;s mentorship builds stage-ready confidence.
            </p>
          </div>

          {/* Interactive Role Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2.5">
            {FILTER_TABS.map((tab) => {
              const TabIcon = tab.icon;
              const isSelected = roleFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#1a1a2e] text-[#F5C518] shadow-md -translate-y-0.5"
                      : "bg-[#f7f8fc] text-[#1a1a2e] border border-gray-200 hover:border-[#C8102E] hover:text-[#C8102E]"
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Deck: Featured Dark Spotlight + Hover Selector Grid */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left: Featured Spotlight Card (Black/Navy + Red + Yellow + White) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="group relative flex-1 rounded-3xl bg-[#1a1a2e] text-white p-7 sm:p-8 shadow-2xl border-2 border-[#1a1a2e] hover:border-[#F5C518] transition-all duration-300 flex flex-col justify-between overflow-hidden">
              {/* Decorative Red & Yellow Corner Glow */}
              <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#C8102E]/25 blur-2xl transition-transform duration-500 group-hover:scale-125" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-[#F5C518]/15 blur-2xl transition-transform duration-500 group-hover:scale-125" />

              <div className="relative z-10">
                {/* Top Row: Achievement Badge + Stars */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C8102E] text-white text-xs font-extrabold uppercase tracking-wide shadow-sm">
                    <FaTrophy className="w-3.5 h-3.5 text-[#F5C518]" />
                    {activeItem.achievement}
                  </span>

                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: activeItem.rating }).map((_, idx) => (
                      <FaStar key={idx} className="w-4 h-4 text-[#F5C518]" />
                    ))}
                  </div>
                </div>

                {/* Big Quote Mark + Highlighted Key Line */}
                <FaQuoteLeft className="w-8 h-8 text-[#F5C518]/80 mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />

                <p className="text-lg sm:text-xl font-extrabold text-[#F5C518] leading-snug mb-4">
                  &ldquo;{activeItem.highlight}&rdquo;
                </p>

                <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                  {activeItem.quote}
                </p>
              </div>

              {/* Bottom Profile + Controls */}
              <div className="relative z-10 mt-8 pt-6 border-t border-white/15">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-[#F5C518] text-[#1a1a2e] font-black text-base flex items-center justify-center shrink-0 shadow-md transition-transform duration-300 group-hover:scale-105">
                      {activeItem.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base sm:text-lg font-extrabold text-white truncate">
                          {activeItem.name}
                        </h3>
                        <FaCheckCircle className="w-3.5 h-3.5 text-[#F5C518] shrink-0" title="Verified" />
                      </div>
                      <p className="text-xs sm:text-sm text-gray-300 truncate">
                        {activeItem.classInfo}
                      </p>
                    </div>
                  </div>

                  {/* Prev / Next Spotlight Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C8102E] text-white border border-white/15 flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
                    >
                      <FaChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C8102E] text-white border border-white/15 flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
                    >
                      <FaChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progress Strip */}
                <div className="mt-4 flex items-center justify-between text-xs text-gray-300">
                  <span className="font-semibold text-white/90">{activeItem.track}</span>
                  <span className="font-bold text-[#F5C518]">
                    {activeIndex + 1} / {filteredList.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Hover-Animated Story Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredList.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  className={`group relative text-left rounded-2xl p-5 border-2 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between ${
                    isActive
                      ? "bg-[#fff9e6] border-[#C8102E] shadow-xl -translate-y-1"
                      : "bg-white border-gray-200 hover:border-[#1a1a2e] hover:shadow-lg hover:-translate-y-1.5"
                  }`}
                >
                  {/* Animated Top Accent Bar */}
                  <span
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8102E] via-[#F5C518] to-[#1a1a2e] origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  <div>
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide transition-colors ${
                          isActive
                            ? "bg-[#C8102E] text-white"
                            : "bg-[#f7f8fc] text-[#1a1a2e] group-hover:bg-[#1a1a2e] group-hover:text-[#F5C518]"
                        }`}
                      >
                        <FaMedal className="w-3 h-3" />
                        {item.roleLabel}
                      </span>

                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <FaStar
                            key={sIdx}
                            className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110 ${
                              isActive ? "text-[#C8102E]" : "text-[#F5C518]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Preview Quote */}
                    <p className="text-sm sm:text-[15px] font-bold text-[#1a1a2e] leading-snug line-clamp-2 mb-2">
                      &ldquo;{item.highlight}&rdquo;
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-2">
                      {item.quote}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                        isActive
                          ? "bg-[#1a1a2e] text-[#F5C518]"
                          : "bg-[#C8102E]/10 text-[#C8102E] group-hover:bg-[#C8102E] group-hover:text-white"
                      }`}
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[#1a1a2e] truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] font-semibold text-gray-500 truncate">
                        {item.achievement}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
