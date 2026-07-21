export const shipmentStatuses = [
  'Warehouse',
  'Packed',
  'In Transit',
  'Out For Delivery',
  'Delivered'
];

export const nextStatus = (status) => {
  const index = shipmentStatuses.indexOf(status);
  return index >= 0 && index < shipmentStatuses.length - 1
    ? shipmentStatuses[index + 1]
    : status;
};

export const locationForStatus = (status, destination) => {
  const map = {
    Warehouse: 'Warehouse hub',
    Packed: 'Dispatch bay',
    'In Transit': 'On route',
    'Out For Delivery': `Near ${destination}`,
    Delivered: destination
  };
  return map[status] || 'Processing';
};
