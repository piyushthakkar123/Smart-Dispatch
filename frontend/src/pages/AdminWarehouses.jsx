import { useState } from 'react';
import Loading from '../components/Loading';
import api from '../services/api';
import { useFetch } from '../hooks/useFetch';

const empty = { warehouseName: '', address: '', city: '', capacity: '', availableCapacity: '' };

export default function AdminWarehouses() {
  const [form, setForm] = useState(empty);
  const { data, loading, refresh } = useFetch(async () => (await api.get('/warehouses')).data, []);
  const save = async (e) => {
    e.preventDefault();
    const payload = { ...form, capacity: Number(form.capacity), availableCapacity: Number(form.availableCapacity) };
    form._id ? await api.put(`/warehouses/${form._id}`, payload) : await api.post('/warehouses', payload);
    setForm(empty);
    refresh();
  };
  const remove = async (id) => {
    if (confirm('Delete warehouse?')) {
      await api.delete(`/warehouses/${id}`);
      refresh();
    }
  };
  if (loading) return <Loading />;
  return (
    <>
      <h1>Warehouses</h1>
      <form className="card mb-3" onSubmit={save}><div className="card-body row g-2">
        {Object.keys(empty).map((key) => <div className="col-md" key={key}><input className="form-control" placeholder={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></div>)}
        <div className="col-md-auto"><button className="btn btn-warning">{form._id ? 'Update' : 'Add'}</button></div>
      </div></form>
      <div className="row g-3">{data.map((w) => <div className="col-md-6" key={w._id}><div className="card"><div className="card-body">
        <h5>{w.warehouseName}</h5><p>{w.address}, {w.city}</p><p>{w.availableCapacity} / {w.capacity} available</p>
        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => setForm(w)}>Edit</button><button className="btn btn-sm btn-danger" onClick={() => remove(w._id)}>Delete</button>
      </div></div></div>)}</div>
    </>
  );
}
