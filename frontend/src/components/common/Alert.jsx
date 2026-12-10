const styles = {
  error: "border-red-200 bg-red-50 text-red-700",
  success: "border-green-200 bg-green-50 text-green-800",
  info: "border-brand/30 bg-brand/10 text-ink",
};

export default function Alert({ variant = "info", className = "", children }) {
  return (
    <div role={variant === "error" ? "alert" : "status"} className={`rounded-2xl border px-4 py-3 text-sm ${styles[variant]} ${className}`}>
      {children}
    </div>
  );
}