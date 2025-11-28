function DateRangeFilter({ value, onChange, disabled }) {
  const handleChange = e => {
    const { name, value: inputValue } = e.target;
    onChange(prev => ({ ...prev, [name]: inputValue }));
  };

  return (
    <div className="date-range">
      <label>
        From
        <input
          type="datetime-local"
          name="from"
          value={value.from}
          onChange={handleChange}
          disabled={disabled}
        />
      </label>
      <label>
        To
        <input
          type="datetime-local"
          name="to"
          value={value.to}
          onChange={handleChange}
          disabled={disabled}
        />
      </label>
      {disabled && <p className="muted">Select a specific tab to enable date filtering.</p>}
    </div>
  );
}

export default DateRangeFilter;
