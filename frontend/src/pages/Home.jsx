import { Link } from 'react-router-dom';
import { FaBoxesStacked, FaRoute, FaWallet } from 'react-icons/fa6';

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container py-5">
          <div className="hero-panel">
            <h1>Enterprise logistics, warehousing, and transport control</h1>
            <p>Track shipments, consolidate deliveries, manage warehouses, and reward customers from one operational platform.</p>
            <div className="d-flex gap-2 flex-wrap">
              <Link className="btn btn-warning btn-lg" to="/register">Start Shipping</Link>
              {/* <Link className="btn btn-outline-light btn-lg" to="/admin/login"></Link> */}
            </div>
          </div>
        </div>
      </section>
      <section className="container py-5">
        <div className="row g-4">
          {[
            [<FaRoute />, 'Real-time tracking', 'Status, location, progress, and timeline history for every shipment.'],
            [<FaBoxesStacked />, 'Warehouse operations', 'Capacity, locations, customer assignment, and dispatch readiness.'],
            [<FaWallet />, 'Cashback rewards', 'Delivery consolidation reduces cost and returns 40% savings to customers.']
          ].map(([icon, title, text]) => (
            <div className="col-md-4" key={title}>
              <div className="card h-100 feature-card"><div className="card-body">{icon}<h5>{title}</h5><p>{text}</p></div></div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
