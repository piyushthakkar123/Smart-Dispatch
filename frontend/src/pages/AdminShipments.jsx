import { useState } from 'react';
import Loading from '../components/Loading';
import api from '../services/api';
import { date, money } from '../utils/format';
import { useFetch } from '../hooks/useFetch';

const empty = {
  customerId: '',
  warehouseId: '',
  source: '',
  destination: '',
  vehicle: '',
  driver: '',
  status: 'Warehouse',
  estimatedDelivery: '',
  transportationSaving: 0
};

export default function AdminShipments() {
  const [form, setForm] = useState(empty);
  const { data: shipments, loading, error, refresh } = useFetch(async () => (await api.get('/shipments')).data, []);
  const { data: customers } = useFetch(async () => (await api.get('/admin/customers')).data, []);
  const { data: warehouses } = useFetch(async () => (await api.get('/warehouses')).data, []);
  const shipmentRows = Array.isArray(shipments) ? shipments : [];

  const save = async (e) => {
    e.preventDefault();
    const payload = { ...form, transportationSaving: Number(form.transportationSaving) };
    form._id ? await api.put(`/shipments/${form._id}`, payload) : await api.post('/shipments', payload);
    setForm(empty);
    refresh();
  };

  const remove = async (id) => {
    if (confirm('Delete shipment?')) {
      await api.delete(`/shipments/${id}`);
      refresh();
    }
  };

  if (loading) return <Loading />;
  return (
    <>
      <h1>Shipments</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className="card mb-3" onSubmit={save}><div className="card-body row g-2">
        <div className="col-md-3"><select className="form-select" value={form.customerId?._id || form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })}><option value="">Customer ID</option>{customers?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
        <div className="col-md-3"><select className="form-select" value={form.warehouseId?._id || form.warehouseId} onChange={(e) => setForm({ ...form, warehouseId: e.target.value })}><option value="">Warehouse</option>{warehouses?.map((w) => <option key={w._id} value={w._id}>{w.warehouseName}</option>)}</select></div>
        {['source', 'destination', 'vehicle', 'driver'].map((key) => <div className="col-md-3" key={key}><input className="form-control" placeholder={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></div>)}
        <div className="col-md-3"><select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{['Warehouse', 'Packed', 'In Transit', 'Out For Delivery', 'Delivered'].map((s) => <option key={s}>{s}</option>)}</select></div>
        <div className="col-md-3"><input className="form-control" type="date" value={form.estimatedDelivery?.slice?.(0, 10) || form.estimatedDelivery} onChange={(e) => setForm({ ...form, estimatedDelivery: e.target.value })} /></div>
        <div className="col-md-3"><input className="form-control" type="number" placeholder="transportationSaving" value={form.transportationSaving} onChange={(e) => setForm({ ...form, transportationSaving: e.target.value })} /></div>
        <div className="col-md-3"><button className="btn btn-warning w-100">{form._id ? 'Update Shipment' : 'Create Shipment'}</button></div>
      </div></form>
      <div className="card table-responsive"><table className="table mb-0 align-middle"><thead><tr><th>Tracking</th><th>Customer</th><th>Route</th><th>Status</th><th>ETA</th><th>Cashback</th><th /></tr></thead>
        <tbody>{shipmentRows.map((s) => <tr key={s._id}><td>{s.trackingId}</td><td>{s.customerId?.name}</td><td>{s.source} to {s.destination}</td><td>{s.status}</td><td>{date(s.estimatedDelivery)}</td><td>{money(s.cashback)}</td><td><button className="btn btn-sm btn-outline-primary me-2" onClick={() => setForm(s)}>Edit</button><button className="btn btn-sm btn-danger" onClick={() => remove(s._id)}>Delete</button></td></tr>)}</tbody>
      </table></div>
      {shipmentRows.length === 0 && !error && <div className="text-secondary mt-3">No shipments yet. Create the first shipment above.</div>}
    </>
  );
}
