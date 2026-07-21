export const money = (value = 0) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export const date = (value) => (value ? new Date(value).toLocaleDateString('en-IN') : 'Not set');

export const progress = (status) => {
  const map = { Pending: 10, Warehouse: 20, Packed: 40, 'In Transit': 65, 'Out For Delivery': 85, Delivered: 100 };
  return map[status] || 0;
};
