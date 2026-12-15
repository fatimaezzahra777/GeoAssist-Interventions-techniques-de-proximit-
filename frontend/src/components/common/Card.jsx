export default function Card({ title, children, className = "" }) {
  return (
    <div className={`rounded-lg border border-line bg-white p-4 ${className}`}>
      {title && <h2 className="mb-4 text-base font-semibold">{title}</h2>}
      {children}
    </div>
  );
}
