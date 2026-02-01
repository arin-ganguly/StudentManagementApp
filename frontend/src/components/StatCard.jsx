export default function StatCard({ title, value, subtitle, gradient }) {
  return (
    <div
      className={`p-6 rounded-xl shadow-lg text-white ${gradient}`}
    >
      <p className="text-sm opacity-90">{title}</p>
      <h3 className="text-3xl font-bold">{value}</h3>
      <p className="text-sm mt-1">{subtitle}</p>
    </div>
  );
}
