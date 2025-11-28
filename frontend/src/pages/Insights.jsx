import { useEffect, useMemo, useState } from 'react';
import { getProducts, getTransactions } from '../api/client.js';
import StatCard from '../components/StatCard.jsx';

function Insights() {
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [p, t] = await Promise.all([getProducts(), getTransactions()]);
      setProducts(p);
      setTransactions(t);
      setLoading(false);
    };
    load();
  }, []);

  const computed = useMemo(() => {
    const locationMap = new Map();
    products.forEach(product => {
      const qty = product.quantity || 0;
      locationMap.set(product.location, (locationMap.get(product.location) || 0) + qty);
    });

    const locationRanking = [...locationMap.entries()]
      .map(([location, quantity]) => ({ location, quantity }))
      .sort((a, b) => b.quantity - a.quantity);

    const velocity = transactions.reduce(
      (acc, tx) => {
        if (tx.type === 'INWARD') acc.inward += tx.quantity;
        if (tx.type === 'OUTWARD') acc.outward += tx.quantity;
        if (tx.type === 'DAMAGED') acc.damaged += tx.quantity;
        return acc;
      },
      { inward: 0, outward: 0, damaged: 0 }
    );

    const lastSeven = transactions
      .filter(tx => tx.dateOfReceipt)
      .reduce((acc, tx) => {
        const day = new Date(tx.dateOfReceipt).toLocaleDateString();
        if (!acc[day]) {
          acc[day] = { inward: 0, outward: 0, damaged: 0 };
        }
        acc[day][tx.type.toLowerCase()] += tx.quantity;
        return acc;
      }, {});

    const timeline = Object.entries(lastSeven)
      .slice(-7)
      .map(([day, data]) => ({ day, ...data }));

    return { locationRanking, velocity, timeline };
  }, [products, transactions]);

  if (loading) {
    return <p>Deriving insights…</p>;
  }

  return (
    <div className="page insights">
      <div className="page-header">
        <div>
          <p className="eyebrow">Intelligence</p>
          <h1>Operational insights</h1>
          <p className="muted">Understand where stock lives and how fast it moves.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="Inflow (lifetime)" value={computed.velocity.inward || 0} />
        <StatCard label="Outflow" value={computed.velocity.outward || 0} />
        <StatCard label="Damaged" value={computed.velocity.damaged || 0} />
      </div>

      <section className="grid-2-col">
        <article>
          <header className="section-heading">
            <h2>Top locations</h2>
            <p className="muted">Where stock is concentrated</p>
          </header>
          {computed.locationRanking.length ? (
            <ul className="card-list chunky">
              {computed.locationRanking.map(entry => (
                <li key={entry.location}>
                  <div>
                    <strong>{entry.location}</strong>
                    <span className="muted">{entry.quantity} units</span>
                  </div>
                  <div className="bar">
                    <span style={{ width: `${(entry.quantity / computed.locationRanking[0].quantity) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No location data available.</p>
          )}
        </article>
        <article>
          <header className="section-heading">
            <h2>7-day trend</h2>
            <p className="muted">Inward vs outward vs damaged</p>
          </header>
          {computed.timeline.length ? (
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Inward</th>
                  <th>Outward</th>
                  <th>Damaged</th>
                </tr>
              </thead>
              <tbody>
                {computed.timeline.map(row => (
                  <tr key={row.day}>
                    <td>{row.day}</td>
                    <td>{row.inward || 0}</td>
                    <td>{row.outward || 0}</td>
                    <td>{row.damaged || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="muted">Need at least one transaction to build a trend.</p>
          )}
        </article>
      </section>
    </div>
  );
}

export default Insights;
