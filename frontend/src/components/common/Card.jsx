export default function Card({ title, children, className = "" }) {
  return (
    <div className={`rounded-3xl border border-line bg-white p-6 ${className}`}>
      {title && <h2 className="mb-5 text-lg font-bold">{title}</h2>}
      {children}
    </div>
  );
}