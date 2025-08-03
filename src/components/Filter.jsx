// src/components/Filter.jsx
const Filter = ({ filter, setFilter }) => {
  return (
    <div className="mb-4 flex justify-end">
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border px-3 py-2 rounded shadow-sm"
      >
        <option value="all">All</option>
        <option value="applied">Applied</option>
        <option value="interview">Interview</option>
        <option value="rejected">Rejected</option>
        <option value="offer">Offer</option>
      </select>
    </div>
  );
};

export default Filter;
