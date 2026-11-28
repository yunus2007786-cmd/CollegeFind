import { useState } from "react";
import { collegeDirectory } from "./colleges-data.js";

function Dashboard() {
  const [shortlist, setShortlist] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("collegeFinderShortlist") || "[]"
      );
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const colleges = collegeDirectory.filter(c =>
    shortlist.includes(c.id)
  );

  function removeCollege(id) {
    const updated = shortlist.filter(item => item !== id);

    try {
      localStorage.setItem(
        "collegeFinderShortlist",
        JSON.stringify(updated)
      );
      setShortlist(updated);
    } catch {
      alert("Unable to update shortlist");
    }
  }

  return (
    <div className="dashboard">
      <h1>Compare Colleges</h1>
      <p>Compare your shortlisted colleges.</p>
      <h3>{colleges.length} / 4 Colleges Selected</h3>

      {colleges.length === 0 ? (
        <p>No colleges shortlisted. Select colleges from Home.</p>
      ) : (
        <div className="compare-container">
          <table className="compare-table">
            <thead>
              <tr>
                <th>College Details</th>
                {colleges.map(c => (
                  <th key={c.id}>{c.name}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr>
                <th>Location</th>
                {colleges.map(c => (
                  <td key={c.id}>{c.city}, {c.state}</td>
                ))}
              </tr>

              <tr>
                <th>College Type</th>
                {colleges.map(c => (
                  <td key={c.id}>{c.type}</td>
                ))}
              </tr>

              <tr>
                <th>Courses</th>
                {colleges.map(c => (
                  <td key={c.id}>{c.courses.join(", ")}</td>
                ))}
              </tr>

              <tr>
                <th>Estimated Annual Fees</th>
                {colleges.map(c => (
                  <td key={c.id}>
                    ₹{c.feeMin.toLocaleString("en-IN")}
                    {" - "}
                    ₹{c.feeMax.toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>

              <tr>
                <th>Remove College</th>
                {colleges.map(c => (
                  <td key={c.id}>
                    <button onClick={() => removeCollege(c.id)}>
                      Remove
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Dashboard;