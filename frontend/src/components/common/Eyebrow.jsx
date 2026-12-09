export default function Eyebrow({ children, className = "" }) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] ${className}`}
    >
      <span className="h-0.5 w-8 bg-brand" />
      {children}
    </p>
  );
}