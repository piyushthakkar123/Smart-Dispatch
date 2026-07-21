import Loading from '../components/Loading';
import api from '../services/api';
import { useFetch } from '../hooks/useFetch';

export default function Analytics() {
  const { data, loading } = useFetch(async () => (await api.get('/dashboard/admin')).data, []);
  if (loading) return <Loading />;
  const max = Math.max(...data.analytics.map((a) => a.value), 1);
  return (
    <>
      <h1>Analytics</h1>
      <div className="card"><div className="card-body">
        {data.analytics.map((a) => (
          <div className="mb-3" key={a.label}>
            <div className="d-flex justify-content-between"><span>{a.label}</span><strong>{a.value}</strong></div>
            <div className="progress"><div className="progress-bar bg-warning" style={{ width: `${(a.value / max) * 100}%` }} /></div>
          </div>
        ))}
      </div></div>
    </>
  );
}
