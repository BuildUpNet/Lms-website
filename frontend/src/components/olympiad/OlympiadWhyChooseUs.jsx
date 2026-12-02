"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaBrain,
  FaLightbulb,
  FaChalkboardTeacher,
  FaChartLine,
  FaCheckCircle,
  FaTimesCircle,
  FaAward,
  FaExchangeAlt,
  FaRocket,
} from "react-icons/fa";

const PILLARS = [
  {
    id: "principles",
    num: "01",
    icon: FaBrain,
    title: "Understand the Why, Not Just Formulas",
    summary:
      "Build concepts from first principles so unfamiliar Olympiad twists never catch you off guard.",
    metric: "3x Better",
    metricLabel: "Multi-concept problem retention",
    image: "/images/banner1.png",
    imageFit: "object-contain bg-[#072b61]",
    imageAlt: "Lakshya students mastering conceptual Olympiad problems",
    outcomes: [
      "Derivation-first lectures before touching shortcuts",
      "Deep intuition across Algebra, Geometry, Physics & Bio",
      "Zero rote memorization — every rule is proven in class",
    ],
  },
  {
    id: "hots",
    num: "02",
    icon: FaLightbulb,
    title: "Think Beyond School Textbooks",
    summary:
      "Weekly non-routine HOTS assignments and proof-writing drills tailored for IOQM, NSEP & INJSO.",
    metric: "10+ Years",
    metricLabel: "Solved National & Int'l archives",
    image: "/images/g1.png",
    imageFit: "object-cover object-top",
    imageAlt: "Lakshya senior faculty mentors",
    outcomes: [
      "Graded problem sets from Level 1 school to INMO/INPhO",
      "Weekly proof-structuring & step-marking workshops",
      "Creative lateral-thinking puzzles to build speed & logic",
    ],
  },
  {
    id: "mentors",
    num: "03",
    icon: FaChalkboardTeacher,
    title: "Mentors Who Know the Olympiad Journey",
    summary:
      "Learn directly from IITians and senior Olympiad trainers who guide students through every stage.",
    metric: "1-on-1",
    metricLabel: "Dedicated doubt & strategy clinics",
    image: "/images/g4.png",
    imageFit: "object-cover object-top",
    imageAlt: "Lakshya Olympiad faculty team",
    outcomes: [
      "Small focused batches for personalized attention",
      "Same-day doubt resolution desks after classes",
      "Dedicated orientation for Stage-2 & National Camps",
    ],
  },
  {
    id: "analytics",
    num: "04",
    icon: FaChartLine,
    title: "Diagnostic Feedback After Every Test",
    summary:
      "Simulated national-stage mock tests with question-level time and accuracy breakdowns.",
    metric: "360°",
    metricLabel: "Topic & accuracy diagnostics",
    image: "/images/banner2.png",
    imageFit: "object-contain bg-white",
    imageAlt: "Lakshya student aptitude and scholarship achiever",
    outcomes: [
      "Exact time-per-question & silly-mistake tracking",
      "All-India percentile benchmarking with peer cohorts",
      "Monthly parent-mentor progress alignment calls",
    ],
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Conceptual Depth",
    lakshya: "First-principles derivations & proofs",
    routine: "Formula memorization for school tests",
  },
  {
    feature: "Question Quality",
    lakshya: "Non-routine HOTS & multi-concept drills",
    routine: "Repetitive textbook exercises",
  },
  {
    feature: "Doubt Support",
    lakshya: "1-on-1 faculty doubt clinics & proof review",
    routine: "Unresolved doubts in crowded rooms",
  },
  {
    feature: "Stage-2 Readiness",
    lakshya: "Dedicated IOQM/INMO/INPhO camp prep",
    routine: "Stops at basic Stage-1 MCQ tips",
  },
];

export default function OlympiadWhyChooseUs() {
  const [activeId, setActiveId] = useState(PILLARS[0].id);
  const [viewMode, setViewMode] = useState("spotlight");

  const activePillar = PILLARS.find((p) => p.id === activeId) || PILLARS[0];
  const ActiveIcon = activePillar.icon;

  return (
    <section
      className="py-16 sm:py-20 bg-[#f7f8fc] border-t border-gray-100"
      aria-label="Why Choose Lakshya Olympiad Wing"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row + Interactive Mode Switch */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5C518]/25 border border-[#F5C518] text-[#1a1a2e] text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-3">
              <FaAward className="w-3.5 h-3.5 text-[#1a1a2e]" />
              Why Choose Lakshya
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] tracking-tight">
              More Than Solving Questions —{" "}
              <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[#F5C518] text-[#1a1a2e]">
                Learning How to Think
              </span>
            </h2>
            <p className="text-base text-gray-600 mt-2.5 max-w-2xl">
              Select any pillar below or switch to our side-by-side comparison to see what sets Lakshya Olympiad Wing apart.
            </p>
          </div>

          {/* Interactive View Switcher */}
          <div className="inline-flex p-1 rounded-2xl bg-white border border-gray-200 shadow-xs self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("spotlight")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                viewMode === "spotlight"
                  ? "bg-[#1a1a2e] text-[#F5C518] shadow-sm"
                  : "text-[#1a1a2e] hover:bg-gray-50"
              }`}
            >
              <FaRocket className="w-3.5 h-3.5" />
              <span>Interactive Pillars</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("compare")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                viewMode === "compare"
                  ? "bg-[#1a1a2e] text-[#F5C518] shadow-sm"
                  : "text-[#1a1a2e] hover:bg-gray-50"
              }`}
            >
              <FaExchangeAlt className="w-3.5 h-3.5" />
              <span>Lakshya vs Routine</span>
            </button>
          </div>
        </div>

        {/* Main Interactive Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: 4 Interactive Pillar Selector Cards */}
          <div className="lg:col-span-6 space-y-3.5 flex flex-col justify-between">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isActive = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    setActiveId(pillar.id);
                    if (viewMode !== "spotlight") setViewMode("spotlight");
                  }}
                  onMouseEnter={() => {
                    setActiveId(pillar.id);
                    if (viewMode !== "spotlight") setViewMode("spotlight");
                  }}
                  className={`group w-full text-left rounded-2xl p-4 sm:p-5 border-2 transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                    isActive
                      ? "bg-white border-[#1a1a2e] shadow-lg translate-x-1"
                      : "bg-white/85 border-gray-200 hover:border-[#F5C518] hover:bg-white hover:shadow-md"
                  }`}
                >
                  {/* Number + Icon Badge */}
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                      isActive
                        ? "bg-[#F5C518] text-[#1a1a2e] shadow-sm"
                        : "bg-[#1a1a2e]/5 text-[#1a1a2e] group-hover:bg-[#1a1a2e] group-hover:text-[#F5C518]"
                    }`}
                  >
                    <Icon />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-black uppercase tracking-widest ${
                          isActive ? "text-[#C8102E]" : "text-gray-400"
                        }`}
                      >
                        Pillar {pillar.num}
                      </span>
                      <span
                        className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-[#1a1a2e] text-[#F5C518]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {pillar.metric}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-[#1a1a2e] mt-1 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Dynamic Dark Showcase OR Interactive Comparison Panel */}
          <div className="lg:col-span-6 flex">
            {viewMode === "spotlight" ? (
              <div className="w-full rounded-3xl bg-[#1a1a2e] text-white p-6 sm:p-8 shadow-2xl border-2 border-[#1a1a2e] flex flex-col justify-between relative overflow-hidden">
                {/* Ambient Yellow Glow */}
                <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#F5C518]/15 blur-3xl" />

                <div className="relative z-10">
                  {/* Top Visual Preview + Metric */}
                  <div className="relative h-44 sm:h-52 w-full rounded-2xl overflow-hidden border border-white/15 mb-6 bg-[#16213e]">
                    <Image
                      src={activePillar.image}
                      alt={activePillar.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className={`${activePillar.imageFit} transition-all duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/40 to-transparent" />

                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="inline-flex items-center gap-2.5">
                        <span className="w-10 h-10 rounded-xl bg-[#F5C518] text-[#1a1a2e] flex items-center justify-center text-lg shadow-md">
                          <ActiveIcon />
                        </span>
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#F5C518]">
                            Pillar {activePillar.num} Advantage
                          </p>
                          <p className="text-sm sm:text-base font-extrabold text-white leading-tight">
                            {activePillar.metric} · {activePillar.metricLabel}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pillar Details */}
                  <h3 className="text-xl sm:text-2xl font-black text-white leading-snug mb-2">
                    {activePillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-5">
                    {activePillar.summary}
                  </p>

                  {/* 3 Crisp Outcomes */}
                  <ul className="space-y-2.5">
                    {activePillar.outcomes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-gray-100 font-medium bg-white/[0.06] border border-white/10 rounded-xl px-3.5 py-2.5"
                      >
                        <FaCheckCircle className="w-4 h-4 text-[#F5C518] mt-0.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Quick Pillar Dots */}
                <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-300">
                    Hover or click any pillar on the left
                  </span>
                  <div className="flex items-center gap-1.5">
                    {PILLARS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        aria-label={`Select ${p.title}`}
                        onClick={() => setActiveId(p.id)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          p.id === activePillar.id
                            ? "w-6 bg-[#F5C518]"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full rounded-3xl bg-[#1a1a2e] text-white p-6 sm:p-8 shadow-2xl border-2 border-[#1a1a2e] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#F5C518]">
                        Side-by-Side Comparison
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                        Lakshya Olympiad vs Routine Tuition
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {COMPARISON_ROWS.map((row) => (
                      <div
                        key={row.feature}
                        className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 hover:border-[#F5C518]/60 transition-colors"
                      >
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#F5C518] mb-2">
                          {row.feature}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                          <div className="flex items-start gap-2 text-white font-semibold">
                            <FaCheckCircle className="w-4 h-4 text-[#F5C518] mt-0.5 shrink-0" />
                            <span>{row.lakshya}</span>
                          </div>
                          <div className="flex items-start gap-2 text-gray-400">
                            <FaTimesCircle className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
                            <span>{row.routine}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-300">
                  <span>Designed for Classes 6–12 Olympiad Aspirants</span>
                  <button
                    type="button"
                    onClick={() => setViewMode("spotlight")}
                    className="font-bold text-[#F5C518] hover:underline cursor-pointer"
                  >
                    Back to Pillars →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
