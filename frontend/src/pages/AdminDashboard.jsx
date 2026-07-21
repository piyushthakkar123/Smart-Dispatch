import { FaBox, FaTruck, FaUser, FaWarehouse } from 'react-icons/fa6';
import Loading from '../components/Loading';
import StatCard from '../components/StatCard';
import api from '../services/api';
import { money } from '../utils/format';
import { useFetch } from '../hooks/useFetch';

export default function AdminDashboard() {
  const { data, loading } = useFetch(async () => (await api.get('/dashboard/admin')).data, []);
  if (loading) return <Loading />;
  return (
    <>
      <h1>Admin Dashboard</h1>
      <div className="row g-3 my-3">
        <div className="col-md-3"><StatCard icon={<FaUser />} label="Customers" value={data.customers} /></div>
        <div className="col-md-3"><StatCard icon={<FaWarehouse />} label="Warehouses" value={data.warehouses} /></div>
        <div className="col-md-3"><StatCard icon={<FaBox />} label="Shipments" value={data.shipments} /></div>
        <div className="col-md-3"><StatCard icon={<FaTruck />} label="Total Cashback" value={money(data.totalCashback)} /></div>
      </div>
      <div className="card table-responsive"><table className="table mb-0"><thead><tr><th>Tracking</th><th>Customer</th><th>Status</th><th>Warehouse</th></tr></thead>
        <tbody>{data.recentShipments.map((s) => <tr key={s._id}><td>{s.trackingId}</td><td>{s.customerId?.name}</td><td>{s.status}</td><td>{s.warehouseId?.warehouseName}</td></tr>)}</tbody>
      </table></div>
    </>
  );
}
