import { Link } from "react-router-dom";

const styles = {
  primary: "bg-brand text-white hover:bg-brand-600",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white hover:bg-ink/85",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Button({ variant = "primary", arrow = false, className = "", children, ...props }) {
  return (
    <button type="button" className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

export function ButtonLink({ variant = "primary", arrow = false, className = "", children, ...props }) {
  return (
    <Link className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}