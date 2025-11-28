function ActivityTimeline({ items }) {
  if (!items.length) {
    return <p className="muted">No activity logged yet.</p>;
  }

  return (
    <ol className="timeline">
      {items.map(item => (
        <li key={item.id}>
          <div>
            <strong>{item.type}</strong>
            <span>{item.itemCode || item.productId}</span>
          </div>
          <div>
            <p>
              {item.quantity} {item.units} • {item.location || 'N/A'}
            </p>
            <small>{item.dateOfReceipt ? new Date(item.dateOfReceipt).toLocaleString() : 'Unknown date'}</small>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default ActivityTimeline;
