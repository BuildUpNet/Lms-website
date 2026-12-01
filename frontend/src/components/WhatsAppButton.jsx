"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "9198233-00034"; 
const WHATSAPP_MESSAGE = "Hello! I'd like to know more about Lakshya's courses.";

export default function WhatsAppButton() {
  const pathname = usePathname();
  
  const isHidden =
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/student") ||
    pathname?.startsWith("/teacher") ||
    pathname?.startsWith("/staff") ||
    pathname?.startsWith("/parent") ||
    pathname === "/login";

  if (isHidden) return null;

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="whatsapp-float group"
    >
      {/* Tooltip */}
      <span className="whatsapp-tooltip">
        Chat with us!
      </span>

      {/* WhatsApp React Icon */}
      <FaWhatsapp className="w-8 h-8 text-white drop-shadow" />

      {/* Pulse ring */}
      <span className="whatsapp-pulse" aria-hidden="true" />
    </a>
  );
}
