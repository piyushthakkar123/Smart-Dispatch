export default function InfoPage({ title }) {
  const text = title === 'Contact'
    ? 'Operations desk: support@smartdispatch.com | +91 90000 11111'
    : 'Smart Dispatch brings shipment visibility, warehouse utilization, admin controls, delivery consolidation, and rewards into a single responsive logistics workspace.';
  return (
    <section className="container py-5">
      <h1 className="mb-3">{title}</h1>
      <p className="lead text-secondary">{text}</p>
    </section>
  );
}
