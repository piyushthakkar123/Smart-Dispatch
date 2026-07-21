import Loading from '../components/Loading';
import api from '../services/api';
import { money } from '../utils/format';
import { useFetch } from '../hooks/useFetch';

export default function AdminCashback() {
  const { data, loading, refresh } = useFetch(async () => (await api.get('/admin/cashback')).data, []);
  const update = async (id, payload) => {
    await api.put(`/admin/cashback/${id}`, payload);
    refresh();
  };
  if (loading) return <Loading />;
  return (
    <>
      <h1>Cashback Management</h1>
      <div className="card table-responsive"><table className="table mb-0 align-middle"><thead><tr><th>Tracking</th><th>Customer</th><th>Saving</th><th>Cashback 40%</th><th>Status</th><th /></tr></thead>
        <tbody>{data.map((s) => <tr key={s._id}>
          <td>{s.trackingId}</td><td>{s.customerId?.name}</td><td>{money(s.transportationSaving)}</td><td>{money(s.cashback)}</td><td>{s.cashbackStatus}</td>
          <td><button className="btn btn-sm btn-success me-2" onClick={() => update(s._id, { cashbackStatus: 'Approved' })}>Approve</button><button className="btn btn-sm btn-outline-danger" onClick={() => update(s._id, { cashbackStatus: 'Rejected' })}>Reject</button></td>
        </tr>)}</tbody>
      </table></div>
    </>
  );
}
