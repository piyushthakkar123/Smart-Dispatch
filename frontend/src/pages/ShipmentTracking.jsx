import { useParams } from 'react-router-dom';
import Loading from '../components/Loading';
import ShipmentProgress from '../components/ShipmentProgress';
import Timeline from '../components/Timeline';
import api from '../services/api';
import { date, money } from '../utils/format';
import { useFetch } from '../hooks/useFetch';

export default function ShipmentTracking() {
  const { id } = useParams();
  const { data, loading } = useFetch(async () => (await api.get(`/shipments/${id}`)).data, [id]);
  if (loading) return <Loading />;
  return (
    <>
      <h1>{data.trackingId}</h1>
      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card"><div className="card-body">
            <ShipmentProgress status={data.status} />
            <div className="row mt-4 g-3">
              {[
                ['Customer ID', data.customerId?._id],
                ['Warehouse', data.warehouseId?.warehouseName],
                ['Source', data.source],
                ['Destination', data.destination],
                ['Driver', data.driver],
                ['Vehicle', data.vehicle],
                ['Current Location', data.currentLocation],
                ['Estimated Delivery', date(data.estimatedDelivery)],
                ['Delivery Date', date(data.deliveryDate)],
                ['Cashback', money(data.cashback)]
              ].map(([k, v]) => <div className="col-md-6" key={k}><small className="text-secondary">{k}</small><div className="fw-semibold">{v}</div></div>)}
            </div>
          </div></div>
        </div>
        <div className="col-lg-4"><div className="card"><div className="card-body"><h5>Timeline History</h5><Timeline items={data.timeline} /></div></div></div>
      </div>
    </>
  );
}
