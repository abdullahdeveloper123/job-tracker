// src/components/JobList.jsx
const JobList = ({ jobs, onDelete, onEdit }) => {
  if (jobs.length === 0) {
    return <p className="text-center text-gray-500">No job applications found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white shadow-md rounded">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-4 py-2">Company</th>
            <th className="px-4 py-2">Position</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{job.company}</td>
              <td className="px-4 py-2">{job.position}</td>
              <td className="px-4 py-2 capitalize">{job.status}</td>
              <td className="px-4 py-2">{job.date}</td>
              <td className="px-4 py-2 space-x-2">
                <button
                  onClick={() => onEdit(job)}
                  className="text-sm px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(job.id)}
                  className="text-sm px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobList;
