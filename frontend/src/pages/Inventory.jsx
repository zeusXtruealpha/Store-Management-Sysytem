import { useEffect, useMemo, useState } from 'react';
import { getProducts, recordInward, recordOutward, recordDamaged } from '../api/client.js';
import ProductTable from '../components/ProductTable.jsx';
import InwardForm from '../components/InwardForm.jsx';
import MovementForm from '../components/MovementForm.jsx';
import SearchBar from '../components/SearchBar.jsx';

function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('all');

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleInward = async payload => {
    await recordInward(payload);
    setMessage('Inward recorded successfully');
    refresh();
  };

  const handleMovement = async (payload, type) => {
    if (type === 'outward') {
      await recordOutward(payload);
    } else {
      await recordDamaged(payload);
    }
    setMessage(`${type} movement saved`);
    refresh();
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = [product.itemCode, product.description, product.location]
        .filter(Boolean)
        .some(value => value.toLowerCase().includes(search.toLowerCase()));
      const matchesLocation = location === 'all' || product.location === location;
      return matchesSearch && matchesLocation;
    });
  }, [products, search, location]);

  const locations = useMemo(
    () => ['all', ...new Set(products.map(product => product.location).filter(Boolean))],
    [products]
  );

  return (
    <div className="page inventory">
      <div className="page-header">
        <div>
          <p className="eyebrow">Inventory operations</p>
          <h1>Manage stock lifecycle</h1>
          <p className="muted">Capture inward, outward, and damaged movements in one place.</p>
        </div>
      </div>

      {message && <div className="toast">{message}</div>}

      <section className="grid-wide">
        <article className="span-2">
          <header className="section-heading">
            <h2>Current catalogue</h2>
            <div className="toolbar">
              <SearchBar placeholder="Search item or description" onSearch={setSearch} />
              <select value={location} onChange={e => setLocation(e.target.value)}>
                {locations.map(option => (
                  <option key={option} value={option}>
                    {option === 'all' ? 'All locations' : option}
                  </option>
                ))}
              </select>
            </div>
          </header>
          {loading ? <p>Loading products…</p> : <ProductTable products={filteredProducts} />}
        </article>
        <article>
          <h3>Inward</h3>
          <InwardForm onSubmit={handleInward} />
        </article>
        <article>
          <h3>Outward</h3>
          <MovementForm type="outward" onSubmit={payload => handleMovement(payload, 'outward')} />
        </article>
        <article>
          <h3>Damaged</h3>
          <MovementForm type="damaged" onSubmit={payload => handleMovement(payload, 'damaged')} />
        </article>
      </section>
    </div>
  );
}

export default Inventory;
