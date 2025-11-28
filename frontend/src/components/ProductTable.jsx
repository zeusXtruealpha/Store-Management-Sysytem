const columnNames = [
  'Item Code',
  'Description',
  'Make',
  'Units',
  'Location',
  'Quantity',
  'Last Receipt'
];

function ProductTable({ products }) {
  if (!products.length) {
    return <p>No products available yet.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {columnNames.map(col => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id || product.itemCode}>
              <td>{product.itemCode}</td>
              <td>{product.description}</td>
              <td>{product.make}</td>
              <td>{product.units}</td>
              <td>{product.location}</td>
              <td>{product.quantity}</td>
              <td>{product.lastDateOfReceipt ? new Date(product.lastDateOfReceipt).toLocaleString() : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
