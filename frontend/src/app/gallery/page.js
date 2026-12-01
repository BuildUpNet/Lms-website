"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { galleryAPI } from "@/services/api";
import { FaTimes, FaChevronRight, FaImage, FaSearchPlus } from "react-icons/fa";

const API_BASE =
  (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace("/api", "");

/* ── Lightbox ── */
function Lightbox({ image, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      <button
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
        onClick={onClose}
        aria-label="Close"
      >
        <FaTimes className="w-5 h-5" />
      </button>

      <div
        className="relative max-w-4xl w-full max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <img
          src={`${API_BASE}${image.image_url}`}
          alt={image.title}
          className="w-full h-auto object-contain max-h-[80vh] bg-black"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-6 py-4">
          <p className="text-white text-sm font-medium">{image.title}</p>
          <span className="text-xs text-gray-300">{image.category}</span>
        </div>
      </div>
    </div>
  );
}

/* ── Page ── */
export default function GalleryPage() {
  const [images,  setImages]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [active,  setActive]  = useState("All");
  const [lightbox,setLightbox]= useState(null);

  useEffect(() => {
    galleryAPI.getAll()
      .then(data => { if (data.success) setImages(data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Build category list dynamically from fetched data
  const categories = ["All", ...Array.from(new Set(images.map(i => i.category)))];
  const filtered   = active === "All" ? images : images.filter(i => i.category === active);

  return (
    <>
      <Navbar />

      <main>
        {/* ── Breadcrumb ── */}
        <section className="bg-[#f7f8fc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-gray-500 hover:text-[#C8102E] transition-colors font-medium">
                Home
              </Link>
              <FaChevronRight className="w-2.5 h-2.5 text-gray-400" />
              <span className="text-[#C8102E] font-semibold">Gallery</span>
            </nav>
            <p className="hidden sm:block text-xs text-gray-400 font-medium tracking-wide uppercase">
              IIT-JEE · NEET · Foundation
            </p>
          </div>
        </section>

        {/* ── Heading + Filters ── */}
        <section className="bg-[#f7f8fc] pt-10 pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <p className="text-[#C8102E] font-semibold text-sm uppercase tracking-widest mb-2">
                Life at Lakshya
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] section-title-underline">
                Our Gallery
              </h1>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                A glimpse into our classrooms, campus, events, and the moments that make Lakshya special.
              </p>
            </div>

            {/* Dynamic category filter buttons */}
            {!loading && categories.length > 1 && (
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      active === cat
                        ? "bg-[#C8102E] text-white shadow-sm"
                        : "bg-white border border-gray-200 text-gray-600 hover:border-[#C8102E] hover:text-[#C8102E]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── Gallery Grid ── */}
        <section className="py-10 bg-[#f7f8fc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-10 h-10 border-4 border-[#C8102E] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <FaImage className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">No images in this category yet.</p>
              </div>
            ) : (
              /* Masonry column layout */
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
                {filtered.map(img => (
                  <button
                    key={img.id}
                    onClick={() => setLightbox(img)}
                    className="relative w-full mb-4 break-inside-avoid rounded-2xl overflow-hidden group cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#C8102E] block"
                    aria-label={`View: ${img.title}`}
                  >
                    <img
                      src={`${API_BASE}${img.image_url}`}
                      alt={img.title}
                      className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500 bg-white"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <div>
                        <p className="text-white text-xs font-semibold leading-tight">{img.title}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 bg-[#C8102E] text-white text-xs rounded-full">
                          {img.category}
                        </span>
                      </div>
                      <div className="ml-auto w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-white">
                        <FaSearchPlus className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {lightbox && <Lightbox image={lightbox} onClose={() => setLightbox(null)} />}
      <Footer />
    </>
  );
}
