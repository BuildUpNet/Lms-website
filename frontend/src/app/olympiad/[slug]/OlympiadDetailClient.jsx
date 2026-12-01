"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { olympiadCategories } from "@/data/olympiads";
import {
  FaAtom,
  FaCalculator,
  FaLightbulb,
  FaTrophy,
  FaCheckCircle,
  FaChevronRight,
  FaArrowLeft,
  FaPhoneAlt,
  FaBookOpen,
  FaGraduationCap
} from "react-icons/fa";

const categoryIcons = {
  math: FaCalculator,
  science: FaAtom,
  junior: FaLightbulb
};

export default function OlympiadDetailClient({ slug }) {
  const program = olympiadCategories.find((item) => item.id === slug);

  if (!program) {
    return (
      <>
        <Navbar />
        <main className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center font-sans bg-[#fcfdff]">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1a2e]">Olympiad Program Not Found</h1>
          <p className="text-base text-gray-600 mt-2 mb-6">
            The Olympiad program you requested does not exist.
          </p>
          <Link
            href="/olympiad"
            className="px-6 py-3 bg-[#C8102E] hover:bg-[#a50d25] text-white font-bold rounded-xl text-sm sm:text-base transition-colors"
          >
            View All Olympiad Programs
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const Icon = categoryIcons[program.id] || FaTrophy;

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
              <Link href="/olympiad" className="text-gray-500 hover:text-[#C8102E] transition-colors font-medium">
                Olympiad
              </Link>
              <FaChevronRight className="w-2.5 h-2.5 text-gray-400" />
              <span className="text-[#C8102E] font-semibold truncate">{program.title}</span>
            </nav>
            <p className="hidden sm:block text-xs sm:text-sm text-gray-500 font-semibold tracking-wide uppercase">
              Lakshya Olympiad Wing
            </p>
          </div>
        </section>

        {/* Hero Banner */}
        <section className={`bg-gradient-to-br ${program.color} text-white py-14 sm:py-20`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/olympiad"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors mb-6"
            >
              <FaArrowLeft className="w-3.5 h-3.5" />
              Back to Olympiad Programs
            </Link>

            <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs sm:text-sm font-bold text-yellow-300 uppercase tracking-wider">
                    <Icon className="text-base" />
                    {program.badge}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-black/25 text-xs sm:text-sm font-semibold text-white">
                    Target: {program.targetClasses}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-3">
                  {program.title}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-yellow-300 mb-4">
                  {program.subtitle}
                </p>
                <p className="text-base sm:text-lg text-gray-100 leading-relaxed max-w-2xl mb-8">
                  {program.overview}
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="px-7 py-3.5 bg-[#F5C518] text-[#1a1a2e] font-extrabold rounded-xl hover:bg-yellow-400 transition-colors shadow-lg text-sm sm:text-base"
                  >
                    Enroll Now
                  </Link>
                  <a
                    href="tel:+919823300034"
                    className="px-6 py-3.5 bg-white/15 hover:bg-white/25 text-white font-bold rounded-xl border border-white/25 transition-colors flex items-center gap-2 text-sm sm:text-base"
                  >
                    <FaPhoneAlt className="text-sm" />
                    Call +91 98233-00034
                  </a>
                </div>
              </div>

              {/* Quick Summary Card */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-7 space-y-4">
                <h2 className="text-lg font-extrabold text-white border-b border-white/15 pb-3">
                  Program Snapshot
                </h2>
                <div className="space-y-3.5 text-sm sm:text-base">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/70 font-bold">Eligibility</p>
                    <p className="font-bold text-white mt-0.5">{program.targetClasses}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/70 font-bold">Learning Mode</p>
                    <p className="font-bold text-white mt-0.5">{program.batchMode}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/70 font-bold">Program Duration</p>
                    <p className="font-bold text-white mt-0.5">{program.duration}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Covered Competitions & Key Advantages */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#C8102E] flex items-center justify-center text-lg">
                  <FaTrophy />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#1a1a2e]">
                  Covered Competitions
                </h2>
              </div>
              <ul className="space-y-3">
                {program.exams.map((exam) => (
                  <li key={exam} className="flex items-start gap-3 text-sm sm:text-base text-gray-800 font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#C8102E] mt-2 shrink-0" />
                    <span>{exam}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">
                  <FaGraduationCap />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#1a1a2e]">
                  Program Highlights
                </h2>
              </div>
              <ul className="space-y-3">
                {program.programHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-gray-800 font-medium">
                    <FaCheckCircle className="text-emerald-500 text-base mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Syllabus & Topics */}
        <section className="bg-gray-50 py-14 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-sm font-bold uppercase tracking-wider text-[#C8102E]">
                Curriculum Breakdown
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a2e] mt-1">
                Core Topics &amp; Focus Areas
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {program.syllabusTopics.map((topic) => (
                <div key={topic.area} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
                  <div className="flex items-center gap-2.5 mb-2">
                    <FaBookOpen className="text-[#C8102E] text-base shrink-0" />
                    <h3 className="text-lg font-bold text-[#1a1a2e]">{topic.area}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{topic.topics}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Olympiad Exam Pathway */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center mb-10">
            <span className="text-sm font-bold uppercase tracking-wider text-[#C8102E]">
              Stage-by-Stage Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a2e] mt-1">
              Qualification Pathway
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {program.pathway.map((item, idx) => (
              <div key={item.stage} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative">
                <span className="text-2xl font-black text-red-100 absolute top-4 right-4">
                  0{idx + 1}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#1a1a2e] mb-2 pr-8">
                  {item.stage}
                </h3>
                <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-14 bg-[#1a1a2e] text-white text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-black mb-3">
              Ready to Join {program.title}?
            </h2>
            <p className="text-base text-gray-300 mb-8 leading-relaxed">
              Speak with our Olympiad counsellors to book a diagnostic assessment and reserve your seat in the upcoming batch.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-[#C8102E] rounded-xl hover:bg-[#a50d25] transition-colors shadow-md"
              >
                Enroll Now
              </Link>
              <Link
                href="/olympiad"
                className="px-7 py-3.5 text-sm sm:text-base font-bold text-[#1a1a2e] bg-white rounded-xl hover:bg-gray-100 transition-colors"
              >
                Explore Other Olympiads
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
