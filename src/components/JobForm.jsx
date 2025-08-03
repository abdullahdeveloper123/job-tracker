// src/components/JobForm.jsx
import { useEffect, useState } from "react";

const defaultForm = {
  company: "",
  position: "",
  status: "applied",
  date: "",
};

const JobForm = ({ onSave, editingJob }) => {
  const [formData, setFormData] = useState(defaultForm);

  useEffect(() => {
    if (editingJob) setFormData(editingJob);
    else setFormData(defaultForm);
  }, [editingJob]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.position || !formData.date) return;
    onSave(formData);
    setFormData(defaultForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded px-4 py-4 mb-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          className="border rounded px-3 py-2 my-1"
          required
        />

        <input
          type="text"
          name="position"
          placeholder="Position"
          value={formData.position}
          onChange={handleChange}
          className="border rounded px-3 py-2 my-1"
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border rounded px-3 py-2 my-1"
        >
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="rejected">Rejected</option>
          <option value="offer">Offer</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="border rounded px-3 py-2 my-1"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-2"
      >
        {editingJob ? "Update Job" : "Add Job"}
      </button>
    </form>
  );
};

export default JobForm;
