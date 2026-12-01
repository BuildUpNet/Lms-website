"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  FaChevronRight, 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaClock, 
  FaFacebookF, 
  FaYoutube, 
  FaInstagram, 
  FaTwitter 
} from "react-icons/fa";

const contactInfo = [
  {
    Icon: FaMapMarkerAlt,
    title: "Visit Us",
    lines: ["Jindal Complex, Near Blackstone", "Bus Stand Road / Dr. Ashok Hospital Road", "Mubarik Mehal Colony, Sangrur", "Punjab — 148001"],
  },
  {
    Icon: FaPhoneAlt,
    title: "Call Us",
    lines: ["+91 98233-00034", "+91 97679-00030"],
  },
  {
    Icon: FaEnvelope,
    title: "Email Us",
    lines: ["admissions@lakshya.ac.in", "support@lakshya.ac.in"],
  },
  {
    Icon: FaClock,
    title: "Office Hours",
    lines: ["Mon – Sat: 9:00 AM – 6:00 PM", "Sunday: 10:00 AM – 2:00 PM"],
  },
];

const programs = [
  "IIT-JEE Mains",
  "IIT-JEE Advanced",
  "NEET (UG)",
  "Foundation (VIII–X)",
  "Crash Course",
  "Online Batch",
  "Other",
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>

        {/* ── BREADCRUMB ───────────────────────────────── */}
        <section className="bg-[#f7f8fc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-gray-500 hover:text-[#C8102E] transition-colors font-medium">
                Home
              </Link>
              <FaChevronRight className="w-2.5 h-2.5 text-gray-400" />
              <span className="text-[#C8102E] font-semibold">Contact Us</span>
            </nav>
            <p className="hidden sm:block text-xs text-gray-400 font-medium tracking-wide uppercase">
              IIT-JEE · NEET · Foundation
            </p>
          </div>
        </section>

        {/* ── CONTACT SECTION ──────────────────────────── */}
        <section className="py-16 bg-[#f7f8fc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Heading */}
            <div className="text-center mb-12">
              <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
                Get in Touch
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] section-title-underline">
                Contact Us
              </h1>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                Have questions about admissions, courses, or fees? We're here to help. Visit us, call us, or connect on social media. Our counselling team is ready to assist you.
              </p>
            </div>

            {/* Contact Info Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {contactInfo.map(({ Icon, title, lines }) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#C8102E]/10 flex items-center justify-center mx-auto mb-4 text-[#C8102E]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-[#1a1a2e] text-base mb-3">{title}</p>
                  {lines.map((l) => (
                    <p key={l} className="text-sm text-gray-500 leading-relaxed">{l}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Social Links Card */}
            <div className="max-w-2xl mx-auto bg-[#1a1a2e] rounded-2xl p-8 text-center">
              <p className="text-white font-bold text-lg mb-2">Connect With Us</p>
              <p className="text-gray-400 text-sm mb-6">Follow us on social media for updates, tips, and success stories</p>
              <div className="flex gap-4 justify-center flex-wrap">
                {[
                  { label: "Facebook", Icon: FaFacebookF, color: "hover:bg-blue-600" },
                  { label: "YouTube", Icon: FaYoutube, color: "hover:bg-red-600" },
                  { label: "Instagram", Icon: FaInstagram, color: "hover:bg-pink-600" },
                  { label: "Twitter", Icon: FaTwitter, color: "hover:bg-sky-500" },
                ].map(({ label, Icon, color }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className={`w-12 h-12 rounded-xl bg-white/10 ${color} flex items-center justify-center transition-all duration-200 transform hover:scale-110 text-white`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── MAP ──────────────────────────────────────── */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-72">
              <iframe
                title="Lakshya Institute Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3446.446130008823!2d75.8406445112391!3d30.2528674049675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39105104b4833327%3A0x3ebedd6eadd0ad1!2sLakshay%20institute%20Sangrur!5e0!3m2!1sen!2sin!4v1793707641450!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
