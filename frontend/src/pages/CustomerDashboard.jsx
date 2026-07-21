import { FaBox, FaClock, FaRoute, FaTruck, FaWallet } from 'react-icons/fa6';
import Loading from '../components/Loading';
import StatCard from '../components/StatCard';
import api from '../services/api';
import { money } from '../utils/format';
import { useFetch } from '../hooks/useFetch';

export default function CustomerDashboard() {
  const { data, loading, error } = useFetch(async () => (await api.get('/dashboard/customer')).data, []);
  if (loading) return <Loading />;
  return (
    <>
      <h1>{data.welcome}</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-3 my-3">
        <div className="col-md-4"><StatCard icon={<FaBox />} label="Total Orders" value={data.totalOrders} /></div>
        <div className="col-md-4"><StatCard icon={<FaRoute />} label="Orders in Transit" value={data.inTransit} /></div>
        <div className="col-md-4"><StatCard icon={<FaTruck />} label="Delivered Orders" value={data.delivered} /></div>
        <div className="col-md-4"><StatCard icon={<FaClock />} label="Pending Orders" value={data.pending} /></div>
        <div className="col-md-4"><StatCard icon={<FaWallet />} label="Total Cashback" value={money(data.totalCashback)} /></div>
        <div className="col-md-4"><StatCard icon={<FaWallet />} label="Reward Points" value={data.rewardPoints} /></div>
      </div>
    </>
  );
}
