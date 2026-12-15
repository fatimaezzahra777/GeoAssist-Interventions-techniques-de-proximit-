import { Link } from "react-router-dom";

const styles = {
  primary: "bg-brand text-white hover:bg-brand-600",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white hover:bg-ink/85",
};

const base = "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";

export default function Button({ variant = "primary", className = "", children, ...props }) {
  return <button type="button" className={`${base} ${styles[variant]} ${className}`} {...props}>{children}</button>;
}

export function ButtonLink({ variant = "primary", className = "", children, ...props }) {
  return <Link className={`${base} ${styles[variant]} ${className}`} {...props}>{children}</Link>;
}
