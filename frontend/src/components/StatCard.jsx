export default function StatCard({ icon, label, value }) {
  return (
    <div className="card stat-card h-100">
      <div className="card-body d-flex align-items-center gap-3">
        <div className="stat-icon">{icon}</div>
        <div>
          <div className="text-secondary small">{label}</div>
          <div className="fs-4 fw-bold">{value}</div>
        </div>
      </div>
    </div>
  );
}
