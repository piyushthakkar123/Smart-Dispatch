import { useEffect, useState } from 'react';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import api from '../services/api';
import { useFetch } from '../hooks/useFetch';

export default function Profile() {
  const [message, setMessage] = useState('');
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const { data, loading, refresh } = useFetch(async () => (await api.get('/customer/profile')).data, []);
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (data) setForm({ name: data.name || '', email: data.email || '', phone: data.phone || '', address: data.address || '' });
  }, [data]);

  if (loading) return <Loading />;

  const save = async (e) => {
    e.preventDefault();
    await api.put('/customer/profile', form);
    setMessage('Profile updated');
    refresh();
  };

  const changePassword = async (e) => {
    e.preventDefault();
    await api.put('/customer/change-password', passwords);
    setPasswords({ currentPassword: '', newPassword: '' });
    setMessage('Password changed');
  };

  return (
    <div className="row g-3">
      <div className="col-lg-7">
        <form className="card" onSubmit={save}><div className="card-body">
          <h1>Profile</h1><Alert type="success" message={message} />
          {form && Object.keys(form).map((key) => <input key={key} className="form-control mb-2" value={form[key]} placeholder={key} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />)}
          <button className="btn btn-warning">Save Profile</button>
        </div></form>
      </div>
      <div className="col-lg-5">
        <form className="card" onSubmit={changePassword}><div className="card-body">
          <h4>Change Password</h4>
          <input className="form-control mb-2" type="password" placeholder="Current password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} />
          <input className="form-control mb-2" type="password" placeholder="New password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} />
          <button className="btn btn-primary">Change Password</button>
        </div></form>
      </div>
    </div>
  );
}
