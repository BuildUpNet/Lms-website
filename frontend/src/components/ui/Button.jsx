import Link from "next/link";

/**
 * Standardized Lakshya Button Component
 * 
 * Variants:
 *  - "primary": Lakshya Crimson Red (#C8102E) with smooth hover darkening and shadow.
 *  - "gold": Sunshine Yellow (#F5C518) with dark navy text for high-contrast hero/admit CTAs.
 *  - "outline": Transparent with Crimson Red outline, fills on hover.
 *  - "dark": Deep Midnight Navy (#1a1a2e), transforms to crimson on hover.
 * 
 * Sizes:
 *  - "sm": Compact for cards and table rows
 *  - "md": Standard button size
 *  - "lg": Prominent hero banner / CTA size
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  className = "",
  disabled = false,
  ...props
}) {
  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-xs font-semibold",
    md: "px-6 py-2.5 text-sm font-bold",
    lg: "px-8 py-3.5 text-base font-extrabold",
  }[size] || "px-6 py-2.5 text-sm font-bold";

  const variantClassMap = {
    primary: "btn-primary",
    gold: "btn-gold",
    outline: "btn-outline",
    dark: "btn-dark",
  };

  const baseClass = `${variantClassMap[variant] || "btn-primary"} ${sizeClasses} ${className} ${
    disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""
  }`;

  if (href) {
    return (
      <Link href={href} className={baseClass} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
      {...props}
    >
      {children}
    </button>
  );
}
