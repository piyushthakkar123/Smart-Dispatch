export default function Alert({ message, type = 'danger' }) {
  if (!message) return null;
  return <div className={`alert alert-${type} border-0 shadow-sm`}>{message}</div>;
}
