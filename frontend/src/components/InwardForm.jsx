import { useState } from 'react';

const buildInitialState = () => ({
  itemCode: '',
  description: '',
  make: '',
  units: '',
  location: '',
  quantity: 0,
  remarks: '',
  challanNo: '',
  serialNo: '',
  dateOfReceipt: new Date().toISOString().slice(0, 16)
});

function InwardForm({ onSubmit }) {
  const [form, setForm] = useState(buildInitialState);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit({
      ...form,
      quantity: Number(form.quantity),
      dateOfReceipt: new Date(form.dateOfReceipt).toISOString()
    });
    setForm(buildInitialState());
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="grid-2">
        <label>
          Item Code
          <input name="itemCode" value={form.itemCode} onChange={handleChange} required />
        </label>
        <label>
          Description
          <input name="description" value={form.description} onChange={handleChange} required />
        </label>
        <label>
          Make
          <input name="make" value={form.make} onChange={handleChange} required />
        </label>
        <label>
          Units
          <input name="units" value={form.units} onChange={handleChange} required />
        </label>
        <label>
          Location
          <input name="location" value={form.location} onChange={handleChange} required />
        </label>
        <label>
          Quantity
          <input type="number" name="quantity" value={form.quantity} min="0" onChange={handleChange} required />
        </label>
        <label>
          Remarks
          <input name="remarks" value={form.remarks} onChange={handleChange} />
        </label>
        <label>
          Challan No
          <input name="challanNo" value={form.challanNo} onChange={handleChange} />
        </label>
        <label>
          Serial No
          <input name="serialNo" value={form.serialNo} onChange={handleChange} />
        </label>
        <label>
          Date of Receipt
          <input type="datetime-local" name="dateOfReceipt" value={form.dateOfReceipt} onChange={handleChange} required />
        </label>
      </div>
      <button type="submit">Save Inward</button>
    </form>
  );
}

export default InwardForm;
