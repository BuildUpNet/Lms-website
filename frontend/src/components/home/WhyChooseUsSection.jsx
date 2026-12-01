"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaChalkboardTeacher,
  FaClipboardList,
  FaComments,
  FaCheck,
  FaArrowRight,
  FaTrophy,
  FaAward,
} from "react-icons/fa";

const CAMPUS_VIEWS = [
  {
    id: "smart-classes",
    label: "Smart Classrooms",
    tag: "Hybrid Smart Boards & Acoustic Halls",
    src: "/images/banner1.png",
  },
  {
    id: "cbt-labs",
    label: "CBT Testing Labs",
    tag: "NTA-Simulated High Speed Terminals",
    src: "/images/banner2.png",
  },
  {
    id: "doubt-desks",
    label: "Doubt & Library Desks",
    tag: "1-on-1 Faculty Cabins & Quiet Study",
    src: "/images/g1.png",
  },
];

const PROVEN_RESULTS = {
  all: [
    { category: "Engineering", value: "1,000+", label: "IIT Selections in last decade", dotColor: "bg-[#B91C1C]", textColor: "text-[#B91C1C]" },
    { category: "Medical", value: "2,000+", label: "NEET Qualifiers in top GMCs", dotColor: "bg-emerald-500", textColor: "text-emerald-700" },
    { category: "Excellence", value: "99.8%", label: "Highest All-India Percentile", dotColor: "bg-amber-500", textColor: "text-amber-600" },
  ],
  jee: [
    { category: "IIT-JEE Adv", value: "AIR 243", label: "Top Rank in JEE Advanced", dotColor: "bg-[#B91C1C]", textColor: "text-[#B91C1C]" },
    { category: "Top Ranks", value: "85+", label: "Selections in All-India Top 500", dotColor: "bg-blue-500", textColor: "text-blue-700" },
    { category: "Physics & Math", value: "100 %ile", label: "National Subject Percentile", dotColor: "bg-amber-500", textColor: "text-amber-600" },
  ],
  neet: [
    { category: "NEET Score", value: "715 / 720", label: "Top All-India Rank 115", dotColor: "bg-emerald-500", textColor: "text-emerald-700" },
    { category: "Govt Colleges", value: "320+", label: "Seats in AIIMS, MAMC & GMCs", dotColor: "bg-blue-500", textColor: "text-blue-700" },
    { category: "Bio Mastery", value: "99.9 %ile", label: "Highest Biology Percentile", dotColor: "bg-amber-500", textColor: "text-amber-600" },
  ],
};

const FACULTY_PREVIEWS = {
  iitd: {
    badge: "IIT-D",
    name: "Er. Arvind Sharma",
    role: "Senior Physics Faculty",
    exp: "18+ Yrs Ex-Kota Senior Mentor",
    tag: "Ex-Kota HOD",
  },
  aiims: {
    badge: "AIIMS",
    name: "Dr. Radhika Sen",
    role: "HOD Biology & Zoology",
    exp: "14+ Yrs AIIMS Entrance Specialist",
    tag: "Doctorate Mentor",
  },
  iitb: {
    badge: "IIT-B",
    name: "Prof. K. Verma",
    role: "Inorganic & Physical Chem",
    exp: "16+ Yrs Top Ranker Coach",
    tag: "Olympiad Trainer",
  },
};

export default function WhyChooseUsSection() {
  const [activeCampusIndex, setActiveCampusIndex] = useState(0);
  const [isCampusPaused, setIsCampusPaused] = useState(false);
  const [resultsFilter, setResultsFilter] = useState("all");
  const [hoveredFaculty, setHoveredFaculty] = useState("iitd");

  // Auto-rotation for campus spotlight
  useEffect(() => {
    if (isCampusPaused) return;
    const timer = setInterval(() => {
      setActiveCampusIndex((prev) => (prev + 1) % CAMPUS_VIEWS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isCampusPaused]);

  return (
    <section id="results" className="py-20 bg-[#F8FAFC] relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-red-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-amber-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
            Our Strengths
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] section-title-underline">
            Why Choose Lakshya?
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Thousands of top rankers chose Lakshya. Discover our infrastructure, proven faculty, and personalized academic ecosystem.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* 1. CAMPUS / SMART INFRASTRUCTURE IMAGE CARD */}
          <div
            className="md:col-span-2 lg:col-span-2 relative rounded-2xl overflow-hidden border border-[#E2E8F0] bento-card group min-h-[320px] sm:min-h-[350px] shadow-sm hover:shadow-md transition-all duration-300 select-none"
            onMouseEnter={() => setIsCampusPaused(true)}
            onMouseLeave={() => setIsCampusPaused(false)}
          >
            <Image
              key={CAMPUS_VIEWS[activeCampusIndex].src}
              src={CAMPUS_VIEWS[activeCampusIndex].src}
              alt={CAMPUS_VIEWS[activeCampusIndex].label}
              fill
              className="object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
              priority={false}
            />

            {/* Subtle bottom gradient only for tab legibility */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />

            {/* Bottom Interactive Facility Tabs */}
            <div className="absolute bottom-3.5 inset-x-3.5 z-10 flex items-center justify-between gap-2 p-1.5 rounded-xl bg-black/45 backdrop-blur-md border border-white/20">
              <div className="flex items-center gap-1.5 flex-wrap">
                {CAMPUS_VIEWS.map((view, idx) => (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveCampusIndex(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                      activeCampusIndex === idx
                        ? "bg-[#C8102E] text-white shadow-md scale-105"
                        : "text-white/85 hover:text-white hover:bg-white/15"
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>

              {/* Indicator dots */}
              <div className="hidden sm:flex items-center gap-1.5 pr-2">
                {CAMPUS_VIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveCampusIndex(idx)}
                    aria-label={`Go to facility ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activeCampusIndex === idx ? "w-6 bg-[#F5C518]" : "w-1.5 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 2. EXPERT FACULTY */}
          <div className="lg:col-span-1 md:col-span-1 bg-white rounded-2xl p-6 sm:p-7 border border-[#E2E8F0] bento-card flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-red-50 border border-red-100 rounded-xl flex items-center justify-center mb-4 text-[#B91C1C] group-hover:bg-[#B91C1C] group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-400">
                <FaChalkboardTeacher className="w-6 h-6" />
              </div>

              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-extrabold text-[#1a1a2e] group-hover:text-[#B91C1C] transition-colors leading-snug">
                  Expert Faculty (10–20 Yrs)
                </h3>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" title="Faculty Active" />
              </div>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-4">
                Learn from IITians, NITians, and doctors with decades of proven expertise shaping national rankers.
              </p>

              {/* Interactive Mentor Profile Preview */}
              <div className="bg-red-50/50 border border-red-100 rounded-xl p-3 mb-4 transition-all">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-bold text-[#1a1a2e]">{FACULTY_PREVIEWS[hoveredFaculty].name}</p>
                  <span className="text-[10px] font-bold text-[#C8102E] bg-white px-2 py-0.5 rounded-full border border-red-200 shadow-2xs">
                    {FACULTY_PREVIEWS[hoveredFaculty].tag}
                  </span>
                </div>
                <p className="text-[11px] text-gray-700 font-semibold">{FACULTY_PREVIEWS[hoveredFaculty].role}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">{FACULTY_PREVIEWS[hoveredFaculty].exp}</p>
              </div>
            </div>

            {/* Clickable Pedigree Badges */}
            <div className="pt-3 border-t border-gray-100">
              <p className="text-[11px] font-semibold text-gray-400 mb-2">Click mentor badge to preview:</p>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex space-x-1.5">
                  {Object.entries(FACULTY_PREVIEWS).map(([key, f]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setHoveredFaculty(key)}
                      className={`inline-flex h-8 px-2.5 items-center justify-center rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        hoveredFaculty === key
                          ? "bg-[#C8102E] text-white scale-105 shadow-sm"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {f.badge}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-gray-100 text-[11px] font-medium text-gray-700">Kota Methodology</span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-[11px] font-bold text-emerald-700">1-on-1 Guidance</span>
              </div>
            </div>
          </div>

          {/* 3. PROVEN TRACK RECORD */}
          <div className="md:col-span-2 lg:col-span-2 bg-gradient-to-br from-white via-[#fffdfd] to-red-50/40 rounded-2xl p-6 sm:p-8 border border-[#E2E8F0] bento-card relative overflow-hidden group">
            <div className="absolute -right-6 -bottom-6 w-44 h-44 text-red-500/5 group-hover:text-red-500/10 group-hover:scale-125 group-hover:rotate-6 pointer-events-none transition-all duration-700 ease-out">
              <FaTrophy className="w-full h-full text-red-500/10" />
            </div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#B91C1C] text-xs font-bold uppercase tracking-wider">
                  <FaAward className="w-3.5 h-3.5" />
                  Decade of Excellence
                </span>

                {/* Interactive Exam Switcher */}
                <div className="inline-flex p-1 rounded-xl bg-gray-100 border border-gray-200/90 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setResultsFilter("all")}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                      resultsFilter === "all" ? "bg-white text-[#C8102E] shadow-xs" : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    All Highlights
                  </button>
                  <button
                    type="button"
                    onClick={() => setResultsFilter("jee")}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                      resultsFilter === "jee" ? "bg-white text-[#C8102E] shadow-xs" : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    IIT-JEE
                  </button>
                  <button
                    type="button"
                    onClick={() => setResultsFilter("neet")}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                      resultsFilter === "neet" ? "bg-white text-[#C8102E] shadow-xs" : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    NEET-UG
                  </button>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a2e] mb-2 leading-tight group-hover:text-[#B91C1C] transition-colors duration-300">
                Proven Track Record of National AIRs
              </h3>
              <p className="text-sm text-gray-600 max-w-2xl leading-relaxed mb-6">
                Our scientific test series, rigorous doubt clinics, and individual student profiling have consistently generated top percentile scores across IIT-JEE and NEET every single academic year.
              </p>

              {/* Dynamic Highlight Stat Numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                {PROVEN_RESULTS[resultsFilter].map((m) => (
                  <div
                    key={m.label + resultsFilter}
                    className="bg-white/95 backdrop-blur-sm border border-red-100/90 rounded-xl p-4 shadow-xs hover:border-[#C8102E]/40 hover:shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-2 h-2 rounded-full ${m.dotColor} animate-pulse`} />
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{m.category}</span>
                    </div>
                    <p className={`text-3xl sm:text-4xl font-black ${m.textColor} tracking-tight`}>{m.value}</p>
                    <p className="text-xs font-semibold text-gray-700 mt-1">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Verified Trust Strip */}
              <div className="mt-5 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <FaCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified against Official NTA Scorecards
                </span>
                <span className="text-xs font-semibold text-gray-600">
                  500+ Top IITians &amp; Doctors Produced
                </span>
              </div>
            </div>
          </div>

          {/* 4. STRUCTURED STUDY PLAN */}
          <div className="lg:col-span-1 md:col-span-1 bg-white rounded-2xl p-6 sm:p-7 border border-[#E2E8F0] bento-card flex flex-col justify-between group cursor-pointer">
            <div>
              <div className="w-12 h-12 bg-red-50 border border-red-100 rounded-xl flex items-center justify-center mb-4 text-[#B91C1C] group-hover:bg-[#B91C1C] group-hover:text-white group-hover:scale-110 group-hover:-rotate-3 transition-all duration-400">
                <FaClipboardList className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-extrabold text-[#1a1a2e] mb-2 group-hover:text-[#B91C1C] transition-colors leading-snug">
                Structured Study Plan
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-4">
                Daily practice problems, weekly milestone evaluations, and national CBTs ensuring zero backlog.
              </p>
            </div>

            {/* Visual Checklist Pills */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50/80 group-hover:bg-red-50/50 group-hover:translate-x-1.5 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <FaCheck className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-xs font-semibold text-gray-700">Daily Practice Problems (DPPs)</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">98% Done</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50/80 group-hover:bg-blue-50/50 group-hover:translate-x-1.5 transition-all duration-300 delay-75">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <FaCheck className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-xs font-semibold text-gray-700">Weekly Chapter Tests</span>
                </div>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">Analysis</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50/80 group-hover:bg-purple-50/50 group-hover:translate-x-1.5 transition-all duration-300 delay-150">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                    <FaCheck className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-xs font-semibold text-gray-700">All-India Full Mocks</span>
                </div>
                <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">NTA CBT</span>
              </div>
            </div>
          </div>

          {/* 5. 24/7 DOUBT RESOLUTION */}
          <div className="lg:col-span-1 md:col-span-1 bg-white rounded-2xl p-6 sm:p-7 border border-[#E2E8F0] bento-card flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-red-50 border border-red-100 rounded-xl flex items-center justify-center mb-4 text-[#B91C1C] group-hover:bg-[#B91C1C] group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-400">
                <FaComments className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-extrabold text-[#1a1a2e] mb-2 group-hover:text-[#B91C1C] transition-colors leading-snug">
                24/7 Doubt Resolution
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-4">
                Round-the-clock academic assistance to ensure no student moves to the next chapter with concept gaps.
              </p>
            </div>

            {/* Feature highlights */}
            <div className="space-y-2.5 pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50/80 group-hover:bg-red-50/40 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <FaCheck className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-xs font-semibold text-gray-700">1-on-1 Offline Doubt Desks</span>
                </div>
                <span className="text-[10px] font-bold text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded-md">Campus</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50/80 group-hover:bg-red-50/40 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <FaCheck className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-xs font-semibold text-gray-700">App Photo Doubt Solver</span>
                </div>
                <span className="text-[10px] font-bold text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded-md">Online</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50/80 group-hover:bg-red-50/40 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <FaCheck className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-xs font-semibold text-gray-700">Zero Backlog Guarantee</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">Daily</span>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Faculty Desk Available
              </span>
              <span className="font-bold text-[#C8102E]">Avg. Time &lt; 15 mins</span>
            </div>
          </div>

          {/* 6. SCHOLARSHIP PROGRAMS */}
          <div className="md:col-span-2 lg:col-span-2 bg-gradient-to-r from-white via-red-50/30 to-amber-50/20 rounded-2xl p-6 sm:p-8 border border-[#E2E8F0] bento-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 group cursor-pointer">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold uppercase tracking-wider">
                  <FaAward className="w-3.5 h-3.5 text-amber-600" />
                  Meritorious Aid
                </span>
                <span className="text-xs text-gray-400 font-medium">LTSE &amp; FAST 2026</span>
              </div>

              <h3 className="text-2xl font-extrabold text-[#1a1a2e] mb-2 group-hover:text-[#B91C1C] transition-colors leading-tight">
                Scholarship Programs — Up to 100% Fee Waiver
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Financial constraints should never stand between talent and an IIT or AIIMS dream. Take our national scholarship aptitude exam and secure up to full fee concession plus study kits.
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-gray-700 shadow-2xs group-hover:border-red-200 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Class 6th to 10th
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-gray-700 shadow-2xs group-hover:border-red-200 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Offline &amp; Online Test Modes
                </span>
              </div>
            </div>

            {/* Prominent Badge & CTA Link */}
            <div className="shrink-0 flex flex-col items-start sm:items-end gap-3">
              <div className="px-5 py-3 rounded-2xl bg-gradient-to-br from-[#B91C1C] to-[#881337] text-white shadow-md shadow-red-500/20 text-center sm:text-right group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-red-500/30 transition-all duration-300">
                <p className="text-[10px] uppercase tracking-wider text-red-200 font-bold">Waiver Bracket</p>
                <p className="text-2xl font-black tracking-tight">Up to 100%</p>
              </div>

              <Link
                href="/scholarship"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1a1a2e] text-white text-xs font-bold group-hover:bg-[#B91C1C] transition-colors shadow-sm group-hover:shadow-md"
              >
                Apply for Scholarship Test
                <FaArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
