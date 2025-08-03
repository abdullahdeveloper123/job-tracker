// src/App.jsx
import { useEffect, useState } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import Filter from "./components/Filter";

const App = () => {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  const [filter, setFilter] = useState("all");
  const [editingJob, setEditingJob] = useState(null);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    if (editingJob) {
      setJobs((prev) =>
        prev.map((j) => (j.id === editingJob.id ? { ...job, id: j.id } : j))
      );
      setEditingJob(null);
    } else {
      setJobs((prev) => [...prev, { ...job, id: Date.now() }]);
    }
  };

  const deleteJob = (id) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const editJob = (job) => {
    setEditingJob(job);
  };

  const filteredJobs =
    filter === "all" ? jobs : jobs.filter((job) => job.status === filter);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-1 text-center">Job Tracker</h1>
      <p className="font-semibold mb-4 text-center fw-bold">Track Your Jobs With Ease</p>
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-6">
            <JobForm onSave={addJob} editingJob={editingJob} />

          </div>
          <div className="col-lg-6">
            <Filter filter={filter} setFilter={setFilter} />

            <JobList jobs={filteredJobs} onDelete={deleteJob} onEdit={editJob} />
          </div>
        </div>
      </div>


    </div>
  );
};

export default App;
