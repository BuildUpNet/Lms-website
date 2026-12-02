"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  FaQuestionCircle,
  FaChevronDown,
  FaSearch,
  FaTimes,
  FaCompass,
  FaLaptop,
  FaBookOpen,
  FaCalendarCheck,
  FaChartBar,
  FaPlayCircle,
  FaTrophy,
  FaLifeRing,
  FaCheckCircle,
  FaThumbsUp,
  FaArrowRight,
  FaLayerGroup,
  FaPhoneAlt,
} from "react-icons/fa";

const FAQ_CATEGORIES = [
  { id: "all", label: "All Topics" },
  { id: "batches", label: "Batches & Mode" },
  { id: "academics", label: "Exams & Books" },
  { id: "support", label: "Doubts & Tracking" },
];

const QUICK_BATCH_GUIDE = {
  "6-7": {
    label: "Classes 6–7",
    track: "Junior & Foundation Olympiad Wing",
    exams: "SOF IMO/NSO, NSTSE, Homi Bhabha & Early NSEJS",
    mode: "Classroom & Live Online · Weekly Mental Ability Drills",
  },
  "8-10": {
    label: "Classes 8–10",
    track: "Mathematics & Junior Science Olympiad",
    exams: "IOQM, RMO, NSEJS, INJSO, NSTSE & Homi Bhabha",
    mode: "Classroom & Live Online · Proof-Writing & HOTS Clinics",
  },
  "11-12": {
    label: "Classes 11–12",
    track: "Senior National Stage & Camp Prep",
    exams: "IOQM/INMO, NSEP, NSEC, NSEB, INPhO & JEE/NEET Synergy",
    mode: "Intensive Stage-2 Modules · 1-on-1 Faculty Mentorship",
  },
};

const OLYMPIAD_FAQS = [
  {
    id: "batch-right",
    category: "batches",
    icon: FaCompass,
    shortTag: "Batch Fit",
    question: "Which Olympiad batch is right for my child?",
    answer:
      "Lakshya places students by class band and current problem-solving comfort: Classes 6–7 start with our Junior & Foundation Wing, Classes 8–10 branch into IOQM/NSEJS/Homi Bhabha tracks, and Classes 11–12 join Senior Stage-2 Olympiad batches. If you are unsure between two levels, our academic counselor conducts a short aptitude check and recommends the best fit.",
    takeaway: "Class-banded tracks for Classes 6–12 with guided counselor placement",
    quickChip: "Which batch?",
  },
  {
    id: "live-classes",
    category: "batches",
    icon: FaLaptop,
    shortTag: "Class Format",
    question: "Are the classes live, and do students get recordings?",
    answer:
      "Yes. Both our Classroom and Live Online batches are fully interactive—students solve non-routine problems in real time and ask doubts directly during class. Every lecture recording and annotated board note is uploaded after the session so students can revise tough derivations anytime.",
    takeaway: "Interactive Classroom + Live Online sessions with full revision recordings",
    quickChip: "Live & recordings?",
  },
  {
    id: "printed-books",
    category: "academics",
    icon: FaBookOpen,
    shortTag: "Study Material",
    question: "Will my child get printed Olympiad books and HOTS sheets?",
    answer:
      "Yes. Enrolled students receive curated printed Olympiad booklets alongside weekly graded HOTS (Higher Order Thinking Skills) assignments and solved 10+ year national and international archives—structured cleanly from Level 1 school rounds up to Stage-2 proof exams.",
    takeaway: "Printed modules + graded HOTS worksheets + 10+ years solved archives",
    quickChip: "Printed books?",
  },
  {
    id: "join-midway",
    category: "batches",
    icon: FaCalendarCheck,
    shortTag: "Admissions",
    question: "Can my child join an Olympiad batch midway through the session?",
    answer:
      "Yes. Our Junior Foundation topics run in structured concept modules, making it easy to step in at a fresh module start. For senior IOQM, NSEP, and NSEJS batches, students get access to recorded foundational lectures plus 1-on-1 bridge doubt clinics so they catch up smoothly without stress.",
    takeaway: "Modular entry for juniors & bridge recording + mentor catch-up for seniors",
    quickChip: null,
  },
  {
    id: "track-progress",
    category: "support",
    icon: FaChartBar,
    shortTag: "Parent Updates",
    question: "How do parents track progress and test performance?",
    answer:
      "After every simulated national-stage mock test, parents and students receive a 360° diagnostic breakdown showing topic-wise accuracy, time spent per question, and peer percentile benchmarking—paired with monthly parent-mentor alignment calls.",
    takeaway: "Diagnostic test analytics + monthly parent-mentor feedback calls",
    quickChip: null,
  },
  {
    id: "free-demo",
    category: "batches",
    icon: FaPlayCircle,
    shortTag: "Demo Class",
    question: "Is there a free demo session before enrolling?",
    answer:
      "Yes. You can book a free Olympiad demo class or academic counseling session to experience Lakshya's first-principles teaching style, interact with our IITian and Olympiad faculty, and review the study roadmap for your child's class.",
    takeaway: "Book a free demo & roadmap consultation before choosing a batch",
    quickChip: "Free demo?",
  },
  {
    id: "exams-covered",
    category: "academics",
    icon: FaTrophy,
    shortTag: "Exam Coverage",
    question: "Which Olympiad exams does Lakshya prepare students for?",
    answer:
      "We cover the complete Olympiad pathway: SOF (IMO, NSO), NSTSE, SilverZone, and Homi Bhabha Balvaidnyanik for juniors; IOQM, RMO, INMO, NSEJS, INJSO, NSEP, NSEC, and NSEB for middle and senior stages—with strong synergy for IIT-JEE and NEET fundamentals.",
    takeaway: "Covers SOF, NSTSE, Homi Bhabha, IOQM/RMO/INMO & NSEJS/NSEP/C/B",
    quickChip: "Which exams?",
  },
  {
    id: "missed-class",
    category: "support",
    icon: FaLifeRing,
    shortTag: "Doubt Desk",
    question: "What if my child misses a class or gets stuck on a proof?",
    answer:
      "Every session is recorded for instant catch-up, and doubts are never left pending—students can use same-day faculty doubt desks after class, weekly proof-writing review clinics, or batch doubt groups for step-by-step guidance.",
    takeaway: "Recorded backup + same-day doubt desks & proof-review clinics",
    quickChip: "Missed a class?",
  },
];

export default function OlympiadFaqSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState(["batch-right"]);
  const [helpfulIds, setHelpfulIds] = useState({});
  const [quickClass, setQuickClass] = useState("8-10");

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OLYMPIAD_FAQS.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.shortTag.toLowerCase().includes(q) ||
        item.takeaway.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts = { all: OLYMPIAD_FAQS.length };
    OLYMPIAD_FAQS.forEach((f) => {
      counts[f.category] = (counts[f.category] || 0) + 1;
    });
    return counts;
  }, []);

  const visibleOpenCount = filteredFaqs.filter((f) => openIds.includes(f.id)).length;
  const allVisibleOpen =
    filteredFaqs.length > 0 && visibleOpenCount === filteredFaqs.length;

  const toggleFaq = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      const visibleSet = new Set(filteredFaqs.map((f) => f.id));
      setOpenIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([...openIds, ...filteredFaqs.map((f) => f.id)]);
      setOpenIds(Array.from(merged));
    }
  };

  const handleQuickJump = (faqId) => {
    setSelectedCategory("all");
    setSearchQuery("");
    setOpenIds((prev) => (prev.includes(faqId) ? prev : [...prev, faqId]));
    const target = document.getElementById(`olympiad-faq-${faqId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const toggleHelpful = (id) => {
    setHelpfulIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeGuide = QUICK_BATCH_GUIDE[quickClass];

  return (
    <section
      id="olympiad-faq"
      className="py-16 sm:py-20 bg-white border-t border-gray-100 scroll-mt-20"
      aria-label="Lakshya Olympiad Frequently Asked Questions"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-[#C8102E] text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
              <FaQuestionCircle className="w-3.5 h-3.5 text-[#C8102E]" />
              Parent &amp; Student Helpdesk
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] tracking-tight">
              Have Questions?{" "}
              <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[#F5C518] text-[#1a1a2e]">
                We Have Answers.
              </span>
            </h2>
            <p className="text-base text-gray-600 mt-2.5 max-w-2xl">
              Filter by topic, search any exam or batch query, and click any dropdown below to open or close detailed answers.
            </p>
          </div>

          {/* Open Count + Expand/Collapse All Control */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f7f8fc] border border-gray-200 text-xs sm:text-sm font-bold text-[#1a1a2e]">
              <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
              {visibleOpenCount} of {filteredFaqs.length} Open
            </span>
            <button
              type="button"
              onClick={handleToggleAll}
              disabled={filteredFaqs.length === 0}
              className="px-4 py-2 rounded-xl bg-[#1a1a2e] text-[#F5C518] hover:bg-[#16213e] disabled:opacity-40 text-xs sm:text-sm font-extrabold transition-all shadow-xs cursor-pointer"
            >
              {allVisibleOpen ? "Collapse All" : "Expand All"}
            </button>
          </div>
        </div>

        {/* Interactive Search + Category Filter Bar */}
        <div className="bg-[#f7f8fc] border border-gray-200/80 rounded-2xl p-3 sm:p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-3.5">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FAQ_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#1a1a2e] text-[#F5C518] shadow-sm"
                      : "bg-white text-[#1a1a2e] border border-gray-200 hover:border-[#F5C518] hover:bg-[#fff9e6]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[11px] font-extrabold ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Keyword Search Input */}
          <div className="relative w-full md:w-72 lg:w-80">
            <FaSearch className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search IOQM, demo, books, online..."
              aria-label="Search Olympiad FAQs"
              className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-[#C8102E] focus:outline-none text-sm text-[#1a1a2e] placeholder:text-gray-400 font-medium transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear FAQ search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center cursor-pointer"
              >
                <FaTimes className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Main Asymmetric 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Sticky Interactive Quick Guide & Expert Desk */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-[#1a1a2e] text-white p-6 sm:p-7 shadow-xl border-2 border-[#1a1a2e] relative overflow-hidden">
            {/* Subtle Ambient Brand Glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#F5C518]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 w-48 h-48 rounded-full bg-[#C8102E]/20 blur-3xl" />

            <div className="relative z-10">
              {/* Quick Jump Popular Chips */}
              <div className="mb-6">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#F5C518] mb-2.5">
                  Instant Question Jump
                </p>
                <div className="flex flex-wrap gap-2">
                  {OLYMPIAD_FAQS.filter((f) => f.quickChip).map((faq) => {
                    const isOpen = openIds.includes(faq.id);
                    return (
                      <button
                        key={faq.id}
                        type="button"
                        onClick={() => handleQuickJump(faq.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                          isOpen
                            ? "bg-[#F5C518] text-[#1a1a2e] border-[#F5C518]"
                            : "bg-white/[0.07] text-gray-200 border-white/15 hover:border-[#F5C518]/70 hover:text-white"
                        }`}
                      >
                        {faq.quickChip}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Class-to-Batch Finder */}
              <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-4 sm:p-5 mb-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F5C518]">
                    <FaLayerGroup className="w-3.5 h-3.5" />
                    Quick Batch Matcher
                  </span>
                  <span className="text-[11px] font-semibold text-gray-300">
                    Select class
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  {Object.entries(QUICK_BATCH_GUIDE).map(([key, info]) => {
                    const active = quickClass === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setQuickClass(key)}
                        className={`py-2 px-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                          active
                            ? "bg-[#F5C518] text-[#1a1a2e] shadow-sm"
                            : "bg-white/10 text-gray-200 hover:bg-white/15"
                        }`}
                      >
                        {info.label}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2 border-t border-white/10 pt-3.5">
                  <p className="text-sm sm:text-base font-black text-white leading-snug">
                    {activeGuide.track}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    <span className="font-bold text-[#F5C518]">Target Exams:</span>{" "}
                    {activeGuide.exams}
                  </p>
                  <p className="text-xs text-gray-300 flex items-center gap-2 pt-0.5">
                    <FaCheckCircle className="w-3.5 h-3.5 text-[#F5C518] shrink-0" />
                    <span>{activeGuide.mode}</span>
                  </p>
                </div>

                <a
                  href="#olympiad-programs"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F5C518] hover:underline"
                >
                  <span>View Matching Programs</span>
                  <FaArrowRight className="w-3 h-3" />
                </a>
              </div>

              {/* Expert Counseling CTA */}
              <div className="border-t border-white/10 pt-5">
                <h3 className="text-lg font-black text-white mb-1">
                  Still unsure about a batch or exam?
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4">
                  Speak directly with a Lakshya Olympiad mentor for a personalized roadmap for your child.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C8102E] hover:bg-[#a50d25] text-white text-sm font-extrabold transition-all shadow-md hover:-translate-y-0.5"
                  >
                    <FaPhoneAlt className="w-3.5 h-3.5" />
                    <span>Ask an Olympiad Expert</span>
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Interactive Collapsible FAQ Dropdowns */}
          <div className="lg:col-span-7 space-y-3.5">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-[#f7f8fc] p-8 text-center">
                <p className="text-lg font-extrabold text-[#1a1a2e] mb-1">
                  No matching questions found
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  Try another keyword or reset filters to browse all Olympiad FAQs.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="px-4 py-2 rounded-xl bg-[#C8102E] text-white text-sm font-bold hover:bg-[#a50d25] transition-colors cursor-pointer"
                >
                  Reset Search &amp; Filters
                </button>
              </div>
            ) : (
              filteredFaqs.map((item, idx) => {
                const Icon = item.icon;
                const isOpen = openIds.includes(item.id);
                const isHelpful = Boolean(helpfulIds[item.id]);

                return (
                  <div
                    key={item.id}
                    id={`olympiad-faq-${item.id}`}
                    className={`rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-white border-[#1a1a2e] shadow-lg"
                        : "bg-[#fcfdff] border-gray-200 hover:border-[#F5C518] hover:bg-white hover:shadow-sm"
                    }`}
                  >
                    {/* Dropdown Trigger Header */}
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen
                              ? "bg-[#F5C518] text-[#1a1a2e] shadow-xs scale-105"
                              : "bg-red-50 text-[#C8102E] group-hover:bg-[#1a1a2e] group-hover:text-[#F5C518]"
                          }`}
                        >
                          <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[11px] font-black uppercase tracking-wider text-[#C8102E]">
                              0{idx + 1} · {item.shortTag}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-extrabold text-[#1a1a2e] leading-snug">
                            {item.question}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-[#1a1a2e] text-[#F5C518] rotate-180"
                            : "bg-gray-100 text-gray-600 group-hover:bg-[#F5C518]/30 group-hover:text-[#1a1a2e]"
                        }`}
                      >
                        <FaChevronDown className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    {/* Smooth Collapsible Dropdown Content */}
                    <div
                      id={`faq-panel-${item.id}`}
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-gray-100">
                          <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed mt-3">
                            {item.answer}
                          </p>

                          {/* Key Takeaway + Helpful Feedback Bar */}
                          <div className="mt-4 pt-3.5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="inline-flex items-start sm:items-center gap-2 text-xs font-bold text-[#1a1a2e] bg-[#fff9e6] border border-[#F5C518]/60 rounded-xl px-3 py-2">
                              <FaCheckCircle className="w-3.5 h-3.5 text-[#C8102E] mt-0.5 sm:mt-0 shrink-0" />
                              <span>{item.takeaway}</span>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleHelpful(item.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all self-start sm:self-auto cursor-pointer border ${
                                isHelpful
                                  ? "bg-[#1a1a2e] text-[#F5C518] border-[#1a1a2e]"
                                  : "bg-white text-gray-600 border-gray-200 hover:border-[#1a1a2e] hover:text-[#1a1a2e]"
                              }`}
                            >
                              <FaThumbsUp className="w-3 h-3" />
                              <span>{isHelpful ? "Marked Helpful" : "Helpful?"}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
