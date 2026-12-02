"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OlympiadHeroBanner from "@/components/olympiad/OlympiadHeroBanner";
import OlympiadProgramsSection from "@/components/olympiad/OlympiadProgramsSection";
import OlympiadTestimonials from "@/components/olympiad/OlympiadTestimonials";
import OlympiadWhyChooseUs from "@/components/olympiad/OlympiadWhyChooseUs";
import OlympiadFaqSection from "@/components/olympiad/OlympiadFaqSection";
import { FaChevronRight } from "react-icons/fa";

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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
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

        {/* Top Full-Width Olympiad Hero Banner */}
        <OlympiadHeroBanner />

        {/* Compact Interactive Olympiad Programs */}
        <OlympiadProgramsSection />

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

        {/* Interactive Olympiad Testimonials */}
        <OlympiadTestimonials />

        {/* Unique Interactive Why Choose Us Section */}
        <OlympiadWhyChooseUs />

        {/* Interactive Olympiad FAQ Section */}
        <OlympiadFaqSection />

        {/* Bottom CTA */}
        <section className="py-16 bg-[#f7f8fc] border-t border-gray-100 text-center">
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
