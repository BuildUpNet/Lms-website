/**
 * Global Frontend Application Constants
 */

export const APP_CONFIG = {
  name: "Lakshya Institute",
  tagline: "India's Premier Coaching for IIT-JEE, NEET & Foundation",
  shortName: "Lakshya",
  phone: "+91 98765 43210",
  email: "admissions@lakshyainstitute.com",
  address: "Lakshya Tower, Knowledge Park, New Delhi, India",
  establishedYear: 2005,
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  {
    label: "Results",
    href: "/results",
    dropdown: [
      { label: "IIT-JEE Advanced", href: "/results/iit-jee" },
      { label: "NEET Medical", href: "/results/neet" },
      { label: "Foundation (8th-10th)", href: "/results/class-9-10" },
    ],
  },
  {
    label: "Scholarship",
    href: "/scholarship",
    dropdown: [
      { label: "LTSE (Lakshya Talent Search)", href: "/scholarship/ltse" },
      { label: "FAST (Fast Academic Scholarship)", href: "/scholarship/fast" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "About Us", href: "/about" },
];

export const EXAM_TRACKS = [
  { id: "iit-jee", label: "IIT-JEE (Main & Adv)", badge: "Engineering" },
  { id: "neet", label: "NEET-UG", badge: "Medical" },
  { id: "foundation", label: "Foundation (8th - 10th)", badge: "Olympiad / NTSE" },
];

export const BRAND_COLORS = {
  red: "#C8102E",
  yellow: "#F5C518",
  navy: "#1a1a2e",
};
