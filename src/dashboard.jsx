import { useState } from "react";
import { collegeDirectory } from "./colleges-data.js";

function Dashboard() {
  const [selected, setSelected] = useState(
    collegeDirectory[0]?.id ?? ""
  );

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

  const college = collegeDirectory.find(
    c => String(c.id) === String(selected)
  );

  const colleges = collegeDirectory.filter(
    c => shortlist.includes(c.id)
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

  function fees(c) {
    return `₹${c.feeMin.toLocaleString("en-IN")} - ₹${c.feeMax.toLocaleString("en-IN")}`;
  }

  const information = college ? [
    {
      icon: "🏛️",
      title: "College Overview",
      value: college.name
    },
    {
      icon: "📍",
      title: "Location",
      value: `${college.city}, ${college.state}`
    },
    {
      icon: "🏫",
      title: "College Type",
      value: college.type
    },
    {
      icon: "📚",
      title: "Courses & Departments",
      value: college.courses.join(", ")
    },
    {
      icon: "💰",
      title: "Estimated Annual Fees",
      value: fees(college)
    },
    {
      icon: "💼",
      title: "Placement Details",
      value: college.placement || "Check official website"
    },
    {
      icon: "📈",
      title: "Highest Salary Package",
      value: college.highestPackage || "Not yet available"
    },
    {
      icon: "📝",
      title: "Admission Eligibility",
      value: college.eligibility || "Check admission portal"
    },
    {
      icon: "🎯",
      title: "Admission Cutoff",
      value: college.cutoff || "Check official website"
    },
    {
      icon: "🏆",
      title: "College Ranking",
      value: college.ranking || "Not yet available"
    },
    {
      icon: "🎖️",
      title: "Accreditation",
      value: college.accreditation || "Not yet available"
    },
    {
      icon: "🏠",
      title: "Hostel Facilities",
      value: college.hostel || "Contact college"
    },
    {
      icon: "🚌",
      title: "Transport Facilities",
      value: college.transport || "Contact college"
    },
    {
      icon: "🎓",
      title: "Scholarships",
      value: college.scholarship || "Check official website"
    },
    {
      icon: "🏟️",
      title: "Campus Facilities",
      value: college.facilities || "Check official website"
    }
  ] : [];

  return (
    <div className="dashboard">

      <h1>College Finder Dashboard</h1>
      <p>Explore, discover and compare colleges.</p>

      <div className="dashboard-stats">

        <div className="stat-card">
          <h2>🏛️ {collegeDirectory.length}</h2>
          <p>Total Colleges</p>
        </div>

        <div className="stat-card">
          <h2>
            📍 {new Set(collegeDirectory.map(c => c.state)).size}
          </h2>
          <p>States Available</p>
        </div>

        <div className="stat-card">
          <h2>🔖 {colleges.length}</h2>
          <p>Shortlisted Colleges</p>
        </div>

        <div className="stat-card">
          <h2>📚 {new Set(
            collegeDirectory.flatMap(c => c.courses)
          ).size}</h2>
          <p>Available Courses</p>
        </div>

      </div>

      <div className="college-selector">
        <h2>Explore College Information</h2>

        <select
          value={selected}
          onChange={e => setSelected(e.target.value)}
        >
          {collegeDirectory.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {college && (
        <>
          <div className="college-banner">
            <h2>{college.name}</h2>
            <p>{college.city}, {college.state}</p>
          </div>

          <div className="college-info-grid">
            {information.map(item => (
              <div className="info-card" key={item.title}>
                <span className="info-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.value}</p>
              </div>
            ))}

            <div className="info-card">
              <span className="info-icon">🌐</span>
              <h3>Official Website</h3>
              <a
                href={college.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Website
              </a>
            </div>

            <div className="info-card">
              <span className="info-icon">🗺️</span>
              <h3>Google Maps</h3>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${college.name}, ${college.city}, ${college.state}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Location
              </a>
            </div>
          </div>
        </>
      )}

      <div className="comparison-section">

        <h2>Compare Colleges</h2>
        <p>{colleges.length} / 4 Colleges Selected</p>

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
                    <td key={c.id}>{fees(c)}</td>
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
    </div>
  );
}

export default Dashboard;