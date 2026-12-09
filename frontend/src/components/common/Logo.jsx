export default function Logo({ className = "" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="#0e0e0e" />
        <circle cx="16" cy="16" r="6" fill="#ff5b14" />
      </svg>
      <span className="text-lg font-bold tracking-tight">GeoAssist</span>
    </div>
  );
}