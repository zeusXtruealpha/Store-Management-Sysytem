import { useEffect, useState } from 'react';
import { getTransactions } from '../api/client.js';
import TransactionList from '../components/TransactionList.jsx';
import DateRangeFilter from '../components/DateRangeFilter.jsx';

const transactionTabs = [
  { label: 'All', path: '' },
  { label: 'Inward', path: '/inward' },
  { label: 'Outward', path: '/outward' },
  { label: 'Damaged', path: '/damaged' }
];

function Transactions() {
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState(transactionTabs[0]);
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    refresh(activeTab.path, dateRange);
  }, [activeTab, dateRange]);

  const buildQuery = (path, range) => {
    if (!path) return '';
    const params = [];
    if (range.from) params.push(`from=${new Date(range.from).toISOString()}`);
    if (range.to) params.push(`to=${new Date(range.to).toISOString()}`);
    return params.length ? `${path}?${params.join('&')}` : path;
  };

  const refresh = async (path = '', range = dateRange) => {
    try {
      setLoading(true);
      const data = await getTransactions(buildQuery(path, range));
      setItems(data);
      setError('');
    } catch (err) {
      setError(err.message || 'Unable to load transactions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page transactions">
      <div className="page-header">
        <div>
          <p className="eyebrow">Movement journal</p>
          <h1>Transactions explorer</h1>
          <p className="muted">Filter by type or date range to audit stock movements.</p>
        </div>
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="card">
        <div className="tabs">
          {transactionTabs.map(tab => (
            <button
              key={tab.label}
              className={tab.label === activeTab.label ? 'active' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <DateRangeFilter value={dateRange} onChange={setDateRange} disabled={!activeTab.path} />
        {loading ? <p>Loading…</p> : <TransactionList items={items} />}
      </div>
    </div>
  );
}

export default Transactions;
