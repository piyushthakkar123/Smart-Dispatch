import { useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import ShipmentProgress from '../components/ShipmentProgress';
import api from '../services/api';
import { date, money } from '../utils/format';
import { useFetch } from '../hooks/useFetch';

export default function Orders() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const { data, loading, error, refresh } = useFetch(async () => {
    await api.get('/shipments/auto-update');
    return (await api.get('/shipments', { params: { search: query, status } })).data;
  }, [query, status]);

  const combine = async () => {
    await api.post('/shipments/combine');
    refresh();
  };

  if (loading) return <Loading />;
  const pending = data.filter((s) => ['Pending', 'Warehouse', 'Packed'].includes(s.status)).length;
  return (
    <>
      <div className="d-flex justify-content-between flex-wrap gap-2 align-items-center">
        <h1>Orders</h1>
        {pending > 1 && <button className="btn btn-warning" onClick={combine}>Deliver All Orders Together</button>}
      </div>
      {pending > 1 && <Alert type="info" message="Combine all deliveries and receive Cashback." />}
      <Alert message={error} />
      <div className="d-flex gap-2 mb-3">
        <input className="form-control" placeholder="Search shipment" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Statuses</option>
          {['Warehouse', 'Packed', 'In Transit', 'Out For Delivery', 'Delivered'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="table-responsive card"><table className="table align-middle mb-0">
        <thead><tr><th>Tracking</th><th>Route</th><th>Status</th><th>Cashback</th><th>ETA</th><th /></tr></thead>
        <tbody>{data.map((s) => (
          <tr key={s._id}>
            <td>{s.trackingId}</td><td>{s.source} to {s.destination}</td><td><ShipmentProgress status={s.status} /></td>
            <td>{money(s.cashback)}</td><td>{date(s.estimatedDelivery)}</td><td><Link className="btn btn-sm btn-outline-primary" to={`/orders/${s._id}`}>Track</Link></td>
          </tr>
        ))}</tbody>
      </table></div>
    </>
  );
}
