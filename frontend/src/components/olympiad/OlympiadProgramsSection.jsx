"use client";

import { useState } from "react";
import Link from "next/link";
import { olympiadCategories } from "@/data/olympiads";
import {
  FaTrophy,
  FaAtom,
  FaCalculator,
  FaLightbulb,
  FaCheckCircle,
  FaArrowRight,
  FaLayerGroup,
  FaLaptop,
} from "react-icons/fa";

const categoryIcons = {
  math: FaCalculator,
  science: FaAtom,
  junior: FaLightbulb,
};

const classRangeById = {
  math: [8, 9, 10, 11, 12],
  science: [8, 9, 10, 11, 12],
  junior: [6, 7, 8, 9, 10],
};

const filterPills = [
  { id: "all", label: "All Classes" },
  { id: "6-7", label: "Classes 6–7" },
  { id: "8-10", label: "Classes 8–10" },
  { id: "11-12", label: "Classes 11–12" },
];

export default function OlympiadProgramsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [cardTabs, setCardTabs] = useState({});
  const [selectedExamByCard, setSelectedExamByCard] = useState({});

  const visibleCategories = olympiadCategories.filter((cat) => {
    if (activeFilter === "all") return true;
    const supported = classRangeById[cat.id] || [];
    if (activeFilter === "6-7") return supported.some((c) => c >= 6 && c <= 7);
    if (activeFilter === "8-10") return supported.some((c) => c >= 8 && c <= 10);
    if (activeFilter === "11-12") return supported.some((c) => c >= 11 && c <= 12);
    return true;
  });

  const getCardTab = (id) => cardTabs[id] || "exams";

  const setCardTab = (id, tab) => {
    setCardTabs((prev) => ({ ...prev, [id]: tab }));
  };

  return (
    <section
      id="olympiad-programs"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 scroll-mt-20"
    >
      {/* Section Header */}
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5C518]/20 border border-[#F5C518] text-[#1a1a2e] text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-3">
          <FaLayerGroup className="w-3.5 h-3.5 text-[#1a1a2e]" />
          Explore Programs
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] tracking-tight">
          Find the Right{" "}
          <span className="relative inline-block px-2.5 py-0.5 rounded-xl bg-[#F5C518] text-[#1a1a2e]">
            Olympiad Batch
          </span>
        </h2>
        <p className="text-base text-gray-600 max-w-xl mx-auto mt-3 leading-relaxed">
          Filter by class and switch tabs inside any track to preview exams or key benefits.
        </p>

        {/* Class Filter Pills (Dark Navy/Black + Yellow combo) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
          {filterPills.map((pill) => {
            const isSelected = activeFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setActiveFilter(pill.id)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[#1a1a2e] text-[#F5C518] shadow-md -translate-y-0.5 border border-[#1a1a2e]"
                    : "bg-white text-[#1a1a2e] border border-gray-200 hover:border-[#F5C518] hover:bg-[#fff9e6]"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Interactive Program Cards */}
      <div
        className={`grid grid-cols-1 gap-6 ${
          visibleCategories.length === 2
            ? "lg:grid-cols-2 max-w-4xl mx-auto"
            : visibleCategories.length === 1
              ? "lg:grid-cols-1 max-w-lg mx-auto"
              : "lg:grid-cols-3"
        }`}
      >
        {visibleCategories.map((cat) => {
          const Icon = categoryIcons[cat.id] || FaTrophy;
          const activeTab = getCardTab(cat.id);
          const selectedExamIdx = selectedExamByCard[cat.id] ?? 0;
          const activeExamFull = cat.exams[selectedExamIdx] || cat.exams[0];

          return (
            <div
              key={cat.id}
              className="group relative bg-white rounded-2xl border-2 border-gray-200 hover:border-[#F5C518] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Animated Top Yellow-Red-Dark Accent Strip */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#F5C518] via-[#C8102E] to-[#1a1a2e] origin-left transition-transform duration-300 group-hover:scale-x-105" />

              {/* Compact Dark Header with Yellow Accents */}
              <div className="p-5 bg-[#1a1a2e] text-white">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5C518] text-[#1a1a2e] flex items-center justify-center text-lg shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-[#F5C518]/40 text-[#F5C518] text-xs font-extrabold">
                    {cat.targetClasses}
                  </span>
                </div>

                <h3 className="text-xl font-black text-white leading-snug">
                  {cat.title}
                </h3>
                <p className="text-sm text-gray-300 font-medium mt-0.5">
                  {cat.subtitle}
                </p>

                <div className="mt-3 flex items-center gap-2 text-xs text-gray-200">
                  <FaLaptop className="w-3.5 h-3.5 text-[#F5C518]" />
                  <span>{cat.batchMode}</span>
                </div>
              </div>

              {/* Concise Interactive Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-4">
                    {cat.description}
                  </p>

                  {/* Mini Interactive Switcher Inside Card */}
                  <div
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#f7f8fc] border border-gray-200 mb-4"
                    role="tablist"
                    aria-label={`${cat.title} details`}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "exams"}
                      onClick={() => setCardTab(cat.id, "exams")}
                      className={`py-1.5 px-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        activeTab === "exams"
                          ? "bg-[#1a1a2e] text-[#F5C518] shadow-xs"
                          : "text-gray-600 hover:text-[#1a1a2e]"
                      }`}
                    >
                      Covered Exams
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "highlights"}
                      onClick={() => setCardTab(cat.id, "highlights")}
                      className={`py-1.5 px-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        activeTab === "highlights"
                          ? "bg-[#1a1a2e] text-[#F5C518] shadow-xs"
                          : "text-gray-600 hover:text-[#1a1a2e]"
                      }`}
                    >
                      Key Highlights
                    </button>
                  </div>

                  {/* Tab Panel */}
                  {activeTab === "exams" ? (
                    <div className="space-y-2.5 min-h-[104px]">
                      <div className="flex flex-wrap gap-1.5">
                        {cat.exams.map((ex, idx) => {
                          const shortName = ex.split(" (")[0];
                          const isChipActive = selectedExamIdx === idx;
                          return (
                            <button
                              key={ex}
                              type="button"
                              onClick={() =>
                                setSelectedExamByCard((prev) => ({
                                  ...prev,
                                  [cat.id]: idx,
                                }))
                              }
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                                isChipActive
                                  ? "bg-[#F5C518] text-[#1a1a2e] border-[#F5C518] shadow-xs"
                                  : "bg-[#f7f8fc] text-[#1a1a2e] border-gray-200 hover:border-[#F5C518]"
                              }`}
                            >
                              {shortName}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs font-semibold text-gray-700 bg-[#fff9e6] border border-[#F5C518]/50 rounded-lg px-3 py-2">
                        {activeExamFull}
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-2 min-h-[104px]">
                      {cat.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm text-gray-700 font-medium leading-snug"
                        >
                          <FaCheckCircle className="text-[#1a1a2e] text-sm mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Compact Bottom Buttons (Yellow + Black/Navy combo) */}
                <div className="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-gray-100">
                  <Link
                    href={`/olympiad/${cat.id}`}
                    className="py-2.5 px-3 text-xs sm:text-sm font-bold text-[#1a1a2e] bg-white border-2 border-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-[#F5C518] rounded-xl transition-colors flex items-center justify-center whitespace-nowrap"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/contact"
                    className="py-2.5 px-3 text-xs sm:text-sm font-extrabold text-[#1a1a2e] bg-[#F5C518] hover:bg-yellow-400 rounded-xl transition-all shadow-xs hover:shadow-md flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Enroll Now</span>
                    <FaArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
