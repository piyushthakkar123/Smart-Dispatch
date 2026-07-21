import Loading from '../components/Loading';
import api from '../services/api';
import { date, money } from '../utils/format';
import { useFetch } from '../hooks/useFetch';

export default function Cashback() {
  const { data, loading } = useFetch(async () => (await api.get('/cashback')).data, []);
  if (loading) return <Loading />;
  return (
    <>
      <h1>Cashback & Rewards</h1>
      <div className="row g-3 mb-3">
        <div className="col-md-6"><div className="card"><div className="card-body"><small>Total Cashback</small><h2>{money(data.totalCashback)}</h2></div></div></div>
        <div className="col-md-6"><div className="card"><div className="card-body"><small>Reward Points</small><h2>{data.rewardPoints}</h2></div></div></div>
      </div>
      <div className="card table-responsive"><table className="table mb-0"><thead><tr><th>Tracking</th><th>Saving</th><th>Cashback</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>{data.history.map((h) => <tr key={h._id}><td>{h.trackingId}</td><td>{money(h.transportationSaving)}</td><td>{money(h.cashback)}</td><td>{h.cashbackStatus}</td><td>{date(h.updatedAt)}</td></tr>)}</tbody>
      </table></div>
    </>
  );
}
