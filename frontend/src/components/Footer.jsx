import Image from "next/image";
import Link from "next/link";
import { 
  FaInstagram, 
  FaChevronRight, 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope 
} from "react-icons/fa";

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Courses", href: "/courses" },
    { label: "Results", href: "/results" },
    { label: "Scholarship", href: "/scholarship" },
    { label: "Olympiad", href: "/olympiad" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ],
  Resources: [
    { label: "Study Material", href: "#" },
    { label: "Practice Papers", href: "#" },
    { label: "Previous Year Papers", href: "#" },
    { label: "Video Lectures", href: "#" },
    { label: "Test Series", href: "#" },
  ],
  Programs: [
    { label: "IIT-JEE Mains & Advanced", href: "/results/iit-jee" },
    { label: "NEET (UG)", href: "/results/neet" },
    { label: "Foundation (VI–X)", href: "/results/class-9-10" },
    { label: "All Courses", href: "/courses" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-gray-300">
      {/* Top CTA strip */}
      <div className="bg-[#C8102E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white font-semibold text-lg">
            Start your journey to IIT / NEET today — seats are limited!
          </p>
          <Link
            href="/login"
            className="px-6 py-2.5 bg-[#F5C518] text-[#1a1a2e] font-bold rounded-full text-sm hover:bg-yellow-400 transition-colors shadow-lg"
          >
            Enroll Now
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="space-y-4">
            {/* Logo */}
            <div>
              <Image
                src="/images/footer-logo.png"
                alt="Lakshya — IIT-JEE / NEET / Foundation"
                width={120}
                height={40}
                className=" object-contain"
              />
  
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Empowering students since 2005 with focused IIT-JEE, NEET, and Foundation coaching.
              Our proven pedagogy and dedicated faculty have produced thousands of top rankers.
            </p>
            {/* Social icons */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://www.instagram.com/lakshya.sangrur?dmpr=Y2N2YTh3bW9jOTly"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Lakshya on Instagram"
                title="Follow Lakshya on Instagram"
                className="w-9 h-9 rounded-full bg-[#C8102E] text-white flex items-center justify-center hover:bg-[#a50d24] shadow-md hover:scale-110 transition-all duration-200"
              >
                <FaInstagram className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white font-semibold text-base mb-4 relative">
                {heading}
                <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-[#F5C518] rounded" />
              </h4>
              <ul className="space-y-2.5 mt-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-gray-400 hover:text-[#F5C518] transition-colors flex items-center gap-1.5 group"
                    >
                      <FaChevronRight className="w-2.5 h-2.5 text-[#C8102E] group-hover:translate-x-1 transition-transform" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info row */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              Icon: FaMapMarkerAlt,
              text: "Jindal Complex, Near Blackstone, Bus Stand Road, Mubarik Mehal Colony, Sangrur, Punjab — 148001",
            },
            {
              Icon: FaPhoneAlt,
              iconHref: "tel:+919823300034",
              phones: [
                { label: "+91 98233-00034", href: "tel:+919823300034" },
                { label: "+91 97679-00030", href: "tel:+919767900030" },
              ],
            },
            {
              Icon: FaEnvelope,
              iconHref: "mailto:admissions@lakshya.ac.in",
              text: "admissions@lakshya.ac.in",
            },
          ].map((item, idx) => {
            const ItemIcon = item.Icon;
            return (
              <div key={idx} className="flex items-start gap-3">
                {/* Icon Wrapper */}
                {item.iconHref ? (
                  <a
                    href={item.iconHref}
                    aria-label="Call or Email"
                    className="w-8 h-8 rounded-full bg-[#C8102E]/20 hover:bg-[#C8102E]/40 transition-colors flex items-center justify-center flex-shrink-0 mt-0.5 text-[#C8102E]"
                  >
                    <ItemIcon className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#C8102E]/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#C8102E]">
                    <ItemIcon className="w-3.5 h-3.5" />
                  </div>
                )}

              {/* Text / Links */}
              {item.phones ? (
                <p className="text-sm text-gray-400">
                  {item.phones.map((phone, i) => (
                    <span key={phone.href}>
                      <a href={phone.href} className="hover:text-white transition-colors">
                        {phone.label}
                      </a>
                      {i < item.phones.length - 1 && ", "}
                    </span>
                  ))}
                </p>
              ) : (
                <p className="text-sm text-gray-400">{item.text}</p>
              )}
            </div>
          );
        })}
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© 2025 Lakshya Institute. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-[#F5C518] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#F5C518] transition-colors">Terms of Use</Link>
            <Link href="#" className="hover:text-[#F5C518] transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
