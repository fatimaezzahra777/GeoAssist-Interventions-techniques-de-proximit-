export default function StatCard({ label, value }) {
  return (
    <div className="rounded-lg border border-line bg-white p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}
