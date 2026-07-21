import { date } from '../utils/format';

export default function Timeline({ items = [] }) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div className="timeline-item" key={`${item.status}-${index}`}>
          <strong>{item.status}</strong>
          <div className="text-secondary">{item.location}</div>
          <small>{item.note} {date(item.timestamp)}</small>
        </div>
      ))}
    </div>
  );
}
