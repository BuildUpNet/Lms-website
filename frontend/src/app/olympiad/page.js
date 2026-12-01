"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { olympiadCategories } from "@/data/olympiads";
import {
  FaTrophy,
  FaMedal,
  FaBookOpen,
  FaAtom,
  FaCalculator,
  FaLightbulb,
  FaPhoneAlt,
  FaGraduationCap,
  FaCheckCircle,
  FaChevronRight
} from "react-icons/fa";

const categoryIcons = {
  math: FaCalculator,
  science: FaAtom,
  junior: FaLightbulb
};

const highlights = [
  {
    icon: FaTrophy,
    title: "310+ Qualifiers",
    desc: "Students clearing Stage 1 & Stage 2 Olympiads across North India."
  },
  {
    icon: FaMedal,
    title: "45+ Gold Medals",
    desc: "National and zonal gold, silver, and bronze medalists in SOF & SilverZone."
  },
  {
    icon: FaGraduationCap,
    title: "IITian Mentors",
    desc: "Direct guidance by ex-Olympiad participants and senior master faculties."
  },
  {
    icon: FaBookOpen,
    title: "Exclusive Material",
    desc: "Specially curated HOTS assignments, mock olympiads & diagnostic tests."
  }
];

const olympiadStages = [
  {
    step: "01",
    stage: "Foundation & Concepts",
    focus: "Mastering NCERT & school syllabus concepts with higher-depth conceptual clarity."
  },
  {
    step: "02",
    stage: "Analytical & HOTS Skills",
    focus: "Solving non-routine, multi-concept problems that challenge critical thinking."
  },
  {
    step: "03",
    stage: "National Stage Mock Tests",
    focus: "Time-bound national level simulated tests with step-marking and error analysis."
  },
  {
    step: "04",
    stage: "Camp & Final Guidance",
    focus: "Intensive training for national orientation-cum-selection camps and stage-2 qualifiers."
  }
];

export default function OlympiadPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fcfdff] font-sans">
        {/* Breadcrumb */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
            <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-gray-500 hover:text-[#C8102E] transition-colors font-medium">
                Home
              </Link>
              <FaChevronRight className="w-2.5 h-2.5 text-gray-400" />
              <span className="text-[#C8102E] font-semibold">Olympiad</span>
            </nav>
            <p className="hidden sm:block text-xs sm:text-sm text-gray-500 font-semibold tracking-wide uppercase">
              Lakshya Olympiad Wing
            </p>
          </div>
        </section>

        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-br from-[#1a1a2e] via-[#241432] to-[#C8102E] text-white">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-yellow-300 text-sm sm:text-base font-bold tracking-wide uppercase mb-6">
              <FaTrophy className="text-yellow-400" />
              Lakshya Olympiad Excellence Wing
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
              Empowering India&apos;s Brightest <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-red-300">
                Olympiad Champions
              </span>
            </h1>

            <p className="max-w-3xl mx-auto text-lg sm:text-xl text-gray-100 leading-relaxed mb-8">
              Targeted training for IOQM, NSO, IMO, NTSE, and International Science &amp; Mathematics Olympiads.
              Build unshakeable problem-solving aptitude from Classes 6 to 12.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-7 py-3.5 bg-[#F5C518] text-[#1a1a2e] font-extrabold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg hover:shadow-yellow-500/20 text-base"
              >
                Inquire for Olympiad Batches
              </Link>
              <a
                href="tel:+919823300034"
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 transition-all duration-200 flex items-center gap-2 text-base"
              >
                <FaPhoneAlt className="text-sm" />
                Call +91 98233-00034
              </a>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 flex flex-col items-center text-center hover:translate-y-[-2px] transition-transform"
                >
                  <div className="w-14 h-14 rounded-xl bg-red-50 text-[#C8102E] flex items-center justify-center mb-3 text-2xl">
                    <Icon />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1a1a2e]">{item.title}</h3>
                  <p className="text-base text-gray-700 leading-relaxed mt-2">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Olympiad Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 text-[#C8102E] text-sm font-bold uppercase tracking-wider mb-3">
              Explore Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e]">
              Olympiad Disciplines We Train For
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3 leading-relaxed">
              Structured courses crafted to take students from school textbooks to national-level medals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {olympiadCategories.map((cat) => {
              const Icon = categoryIcons[cat.id] || FaTrophy;
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300"
                >
                  {/* Card Header */}
                  <div className={`p-6 bg-gradient-to-br ${cat.color} text-white`}>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-xl">
                        <Icon />
                      </div>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full border ${cat.badgeColor}`}>
                        {cat.badge}
                      </span>
                    </div>
                    <h3 className="text-2xl font-extrabold leading-snug">{cat.title}</h3>
                    <p className="text-base text-gray-100 mt-1 font-medium">{cat.subtitle}</p>
                    <div className="mt-3.5 inline-block px-3 py-1 rounded-md bg-white/15 text-sm font-semibold text-yellow-300">
                      Target: {cat.targetClasses}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      <p className="text-base text-gray-700 leading-relaxed mb-5">
                        {cat.description}
                      </p>

                      <div className="space-y-2.5">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-600">
                          Covered Competitions:
                        </h4>
                        <ul className="space-y-2">
                          {cat.exams.map((ex, i) => (
                            <li key={i} className="text-[15px] sm:text-base text-gray-800 font-medium leading-snug flex items-start gap-2.5">
                              <span className="w-2 h-2 rounded-full bg-[#C8102E] mt-2 shrink-0" />
                              <span>{ex}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-gray-100">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-2.5">
                        Lakshya Advantage:
                      </h4>
                      <ul className="space-y-2 text-[15px] sm:text-base text-gray-700 font-medium mb-6">
                        {cat.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2 leading-snug">
                            <FaCheckCircle className="text-emerald-500 text-base mt-1 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <Link
                          href={`/olympiad/${cat.id}`}
                          className="w-full text-center py-3 px-2.5 text-sm xl:text-[15px] font-bold text-[#1a1a2e] bg-white border-2 border-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white rounded-xl transition-colors flex items-center justify-center whitespace-nowrap"
                        >
                          View All Details
                        </Link>
                        <Link
                          href="/contact"
                          className="w-full text-center py-3 px-2.5 text-sm xl:text-[15px] font-bold text-white bg-[#C8102E] hover:bg-[#a50d25] rounded-xl transition-colors shadow-sm flex items-center justify-center whitespace-nowrap"
                        >
                          Enroll Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4-Step Methodology */}
        <section className="bg-gray-50 py-16 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-sm font-bold uppercase tracking-wider text-[#C8102E]">
                Our Pedagogy
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mt-1.5">
                How We Prepare Olympiad Champions
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {olympiadStages.map((step) => (
                <div
                  key={step.step}
                  className="bg-white rounded-2xl p-6 border border-gray-100 relative shadow-xs hover:shadow-md transition-shadow"
                >
                  <span className="text-3xl font-black text-red-100 absolute top-4 right-4">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a2e] mb-2 relative z-10 pr-8">
                    {step.stage}
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed relative z-10">
                    {step.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 bg-white text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] mb-3">
              Give Your Child the Olympiad Edge Today
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              Admissions are open for our specialized Foundation &amp; Olympiad classroom and online batches.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#C8102E] rounded-xl hover:bg-[#a50d25] transition-colors shadow-md"
              >
                Enroll Now
              </Link>
              <Link
                href="/courses"
                className="px-6 py-3.5 text-sm sm:text-base font-bold text-gray-800 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
              >
                View All Courses
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
