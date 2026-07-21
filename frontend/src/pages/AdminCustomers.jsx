import { useState } from 'react';
import Loading from '../components/Loading';
import api from '../services/api';
import { money } from '../utils/format';
import { useFetch } from '../hooks/useFetch';

export default function AdminCustomers() {
  const [search, setSearch] = useState('');
  const { data, loading, refresh } = useFetch(async () => (await api.get('/admin/customers', { params: { search } })).data, [search]);
  const remove = async (id) => {
    if (confirm('Delete this customer and related shipments?')) {
      await api.delete(`/admin/customers/${id}`);
      refresh();
    }
  };
  if (loading) return <Loading />;
  return (
    <>
      <h1>Customers</h1>
      <input className="form-control mb-3" placeholder="Search customers" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="card table-responsive"><table className="table mb-0"><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Cashback</th><th /></tr></thead>
        <tbody>{data.map((c) => <tr key={c._id}><td>{c.name}</td><td>{c.email}</td><td>{c.phone}</td><td>{money(c.totalCashback)}</td><td><button className="btn btn-sm btn-danger" onClick={() => remove(c._id)}>Delete</button></td></tr>)}</tbody>
      </table></div>
    </>
  );
}
