export const inputClass = (hasError) =>
  `w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none transition placeholder:text-muted/70 focus:ring-4 ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-200"
      : "border-line focus:border-brand focus:ring-brand/15"
  }`;

export default function Field({ label, id, error, className = "", children, ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          className={`${inputClass(Boolean(error))} ${children ? "pr-16" : ""}`}
          aria-invalid={Boolean(error)}
          {...props}
        />
        {children}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
