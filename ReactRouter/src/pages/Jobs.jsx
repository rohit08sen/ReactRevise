import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";

const Jobs = () => {
  const [jobsData, setJobsData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then((res) => res.json())
      .then((data) => setJobsData(data));
  }, []);

  return (
    <div>
      <h2>Job openings</h2>
      <p>List of current job openings in our company</p>
      <div>
        {jobsData.map((job) => (
          <Link key={job.id}>
            <h4>{job.title}</h4>
            <p>{job.location}</p>
          </Link>
        ))}
      </div>
      <Outlet />
    </div>
  );
};

export default Jobs;
