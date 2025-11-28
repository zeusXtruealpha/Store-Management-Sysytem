const actions = [
  { label: 'New inward', hint: 'Capture goods receipt quickly' },
  { label: 'Audit inventory', hint: 'Export current catalogue for checks' },
  { label: 'Dispatch request', hint: 'Coordinate outward shipments' }
];

function QuickActions({ onSelect }) {
  return (
    <div className="card-list chunky">
      {actions.map(action => (
        <button
          key={action.label}
          type="button"
          className="quick-action"
          onClick={() => onSelect?.(action.label)}
        >
          <strong>{action.label}</strong>
          <span className="muted">{action.hint}</span>
        </button>
      ))}
    </div>
  );
}

export default QuickActions;
