import { useEffect, useMemo, useState } from 'react';
import { getProducts, getTransactions } from '../api/client.js';
import ProductTable from '../components/ProductTable.jsx';
import TransactionList from '../components/TransactionList.jsx';
import StatCard from '../components/StatCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import ActivityTimeline from '../components/ActivityTimeline.jsx';
import QuickActions from '../components/QuickActions.jsx';

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [productQuery, setProductQuery] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [backendOnline, setBackendOnline] = useState(true);
  const [lastSync, setLastSync] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [p, t] = await Promise.all([getProducts(), getTransactions()]);
        setProducts(p);
        setTransactions(t);
        setBackendOnline(true);
        setLastSync(new Date());
      } catch (err) {
        setError(err.message || 'Backend is not reachable');
        setBackendOnline(false);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const stats = useMemo(() => {
    const totalStock = products.reduce((acc, p) => acc + (p.quantity || 0), 0);
    const pendingSku = products.filter(p => p.quantity === 0).length;
    const inflow = transactions
      .filter(tx => tx.type === 'INWARD')
      .reduce((acc, tx) => acc + tx.quantity, 0);
    const outflow = transactions
      .filter(tx => tx.type !== 'INWARD')
      .reduce((acc, tx) => acc + tx.quantity, 0);
    return {
      skuCount: products.length,
      totalStock,
      pendingSku,
      inflow,
      outflow
    };
  }, [products, transactions]);

  const filteredProducts = useMemo(() => {
    if (!productQuery) {
      return products;
    }
    const query = productQuery.toLowerCase();
    return products.filter(product =>
      [product.itemCode, product.description, product.location]
        .filter(Boolean)
        .some(value => value.toLowerCase().includes(query))
    );
  }, [products, productQuery]);

  const lowStock = useMemo(() => products.filter(p => p.quantity <= 5), [products]);
  const latestTransactions = useMemo(
    () => [...transactions].sort((a, b) => new Date(b.dateOfReceipt) - new Date(a.dateOfReceipt)).slice(0, 6),
    [transactions]
  );

  if (loading) {
    return <p>Preparing dashboard…</p>;
  }

  return (
    <div className="page dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">Operations overview</p>
          <h1>{backendOnline ? 'Central Stores Dashboard' : 'Dashboard (Offline Mode)'}</h1>
          <p className="muted">Live inventory snapshots synced from the Spring backend.</p>
        </div>
        <div className="status-chip large">
          <span className={`status-dot ${backendOnline ? '' : 'offline'}`} />
          {backendOnline ? 'Backend online' : 'Backend offline'}
          <span className="muted">
            {lastSync ? `Last sync ${lastSync.toLocaleTimeString()}` : 'Awaiting first sync'}
          </span>
        </div>
      </div>

      {actionMessage && <div className="toast">{actionMessage}</div>}
      {!backendOnline && (
        <div className="status-banner offline">
          <strong>Heads up:</strong> Could not reach the backend API. Showing the latest cached data only.
          {error && <span className="muted">{error}</span>}
        </div>
      )}

      <div className="stats-grid">
        <StatCard label="Active SKUs" value={stats.skuCount || 0} helper={`${stats.pendingSku || 0} awaiting stock`} />
        <StatCard
          label="Total stock"
          value={stats.totalStock.toLocaleString()}
          helper="Units across locations"
        />
        <StatCard label="Inflow" value={stats.inflow.toLocaleString()} helper="Lifetime inward quantity" />
        <StatCard label="Outflow / Damage" value={stats.outflow.toLocaleString()} helper="All outward + damaged" />
      </div>

      <section className="grid-2-col">
        <article>
          <header className="section-heading">
            <div>
              <h2>Quick actions</h2>
              <p className="muted">Kick off workflows in one tap</p>
            </div>
          </header>
          <QuickActions onSelect={label => setActionMessage(`${label} shortcut coming soon`)} />
        </article>
        <article>
          <header className="section-heading">
            <div>
              <h2>Team notes</h2>
              <p className="muted">Latest operational reminders</p>
            </div>
          </header>
          <ul className="card-list chunky">
            <li>
              <strong>Cycle count pending</strong>
              <span className="muted">North warehouse requires verification this week.</span>
            </li>
            <li>
              <strong>Return workflow</strong>
              <span className="muted">Update damaged flow once quality form is finalized.</span>
            </li>
          </ul>
        </article>
      </section>

      <section className="grid-2-col">
        <article>
          <header className="section-heading">
            <div>
              <h2>Inventory health</h2>
              <p className="muted">Track low stock & top performers</p>
            </div>
            <SearchBar placeholder="Search item, description, or location" onSearch={setProductQuery} />
          </header>
          <ProductTable products={filteredProducts.slice(0, 8)} />
        </article>
        <article>
          <header className="section-heading">
            <div>
              <h2>Low stock alerts</h2>
              <p className="muted">Items under five units</p>
            </div>
            <span className="pill">{lowStock.length} alerts</span>
          </header>
          {lowStock.length ? (
            <ul className="card-list">
              {lowStock.map(item => (
                <li key={item.id}>
                  <strong>{item.itemCode}</strong>
                  <span>{item.description}</span>
                  <span className="pill pill-danger">{item.quantity} {item.units}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Great news—no low stock inventory right now.</p>
          )}
        </article>
      </section>

      <section className="grid-2-col">
        <article>
          <header className="section-heading">
            <div>
              <h2>Recent activity</h2>
              <p className="muted">Last six recorded movements</p>
            </div>
          </header>
          <TransactionList items={latestTransactions} />
        </article>
        <article>
          <header className="section-heading">
            <div>
              <h2>Activity timeline</h2>
              <p className="muted">Narrative log of the latest updates</p>
            </div>
          </header>
          <ActivityTimeline items={latestTransactions} />
        </article>
      </section>
    </div>
  );
}

export default Dashboard;
