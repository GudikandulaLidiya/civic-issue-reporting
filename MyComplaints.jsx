import React, { useEffect, useState } from "react";
import "./MyComplaints.css";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/complaints")
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch((err) => console.log(err));
  }, []);

console.log(complaints);
  return (
    <div className="container">
      <div className="sidebar">
        <h2>CivicTrack</h2>

        <ul>
          <li>Dashboard</li>
          <li>Create Complaint</li>
          <li className="active">My Complaints</li>
          <li>Profile</li>
          <li>Logout</li>
        </ul>
      </div>

      <div className="main">
        <h1>My Complaints</h1>
        <p>Track your complaints status</p>

        {complaints.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt="complaint" />

            <div className="card-content">
              <h3>{item.title}</h3>

              <p>📍 {item.location}</p>

              <p>📅 {item.date}</p>
            </div>

            <div>
              <span
                className={
                  item.status === "Resolved"
                    ? "resolved"
                    : item.status === "Pending"
                    ? "pending"
                    : "progress"
                }
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyComplaints;