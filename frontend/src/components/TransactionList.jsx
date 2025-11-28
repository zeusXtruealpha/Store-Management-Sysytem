function TransactionList({ items }) {
  if (!items.length) {
    return <p>No transactions found for this filter.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Product ID</th>
            <th>Serial No</th>
            <th>Quantity</th>
            <th>Units</th>
            <th>Location</th>
            <th>Challan</th>
            <th>Date</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {items.map(tx => (
            <tr key={tx.id}>
              <td>{tx.type}</td>
              <td>{tx.productId}</td>
              <td>{tx.serialNo || '—'}</td>
              <td>{tx.quantity}</td>
              <td>{tx.units}</td>
              <td>{tx.location}</td>
              <td>{tx.challanNo || '—'}</td>
              <td>{tx.dateOfReceipt ? new Date(tx.dateOfReceipt).toLocaleString() : '—'}</td>
              <td>{tx.remarks || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;
