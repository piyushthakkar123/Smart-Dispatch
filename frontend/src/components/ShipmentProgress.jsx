import { progress } from '../utils/format';

export default function ShipmentProgress({ status }) {
  return (
    <div>
      <div className="d-flex justify-content-between small mb-1">
        <span>{status}</span>
        <span>{progress(status)}%</span>
      </div>
      <div className="progress">
        <div className="progress-bar bg-warning text-dark fw-semibold" style={{ width: `${progress(status)}%` }} />
      </div>
    </div>
  );
}
