
import { useState } from "react";
import CollegeImage from "./collegeImage.jsx";
import { collegeDirectory } from "./colleges-data.js";

function Home() {
  const [search, setSearch] = useState("");
  const [state, setState] = useState("");
  const [course, setCourse] = useState("");
  const [fees, setFees] = useState("");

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

  function toggleShortlist(id) {
    let updated;

    if (shortlist.includes(id)) {
      updated = shortlist.filter(item => item !== id);
    } else {
      if (shortlist.length >= 4) {
        alert("You can select only 4 colleges");
        return;
      }
      updated = [...shortlist, id];
    }

    setShortlist(updated);

    try {
      localStorage.setItem(
        "collegeFinderShortlist",
        JSON.stringify(updated)
      );
    } catch {
      alert("Unable to save shortlist in browser");
    }
  }

  const states = [...new Set(
    collegeDirectory.map(c => c.state)
  )].sort();

  const courses = [...new Set(
    collegeDirectory.flatMap(c => c.courses)
  )].sort();

  const colleges = collegeDirectory.filter(c =>
    `${c.name} ${c.shortName} ${c.city} ${c.state} ${c.courses.join(" ")}`
      .toLowerCase().includes(search.toLowerCase()) &&
    (!state || c.state === state) &&
    (!course || c.courses.includes(course)) &&
    (!fees || c.feeMax <= Number(fees))
  );

  return (
    <div className="home">
      <h1>Find Your Dream College</h1>
      <p>Explore colleges and find your future.</p>

      <div className="filters">
        <input
          placeholder="Search colleges..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={state}
          onChange={e => setState(e.target.value)}
        >
          <option value="">All States</option>
          {states.map(s => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <select
          value={course}
          onChange={e => setCourse(e.target.value)}
        >
          <option value="">All Courses</option>
          {courses.map(c => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select
          value={fees}
          onChange={e => setFees(e.target.value)}
        >
          <option value="">All Fees</option>
          <option value="100000">Up to ₹1 Lakh</option>
          <option value="200000">Up to ₹2 Lakhs</option>
          <option value="500000">Up to ₹5 Lakhs</option>
        </select>

        <button onClick={() => {
          setSearch("");
          setState("");
          setCourse("");
          setFees("");
        }}>
          Clear Filters
        </button>
      </div>

      <p>{colleges.length} Colleges Found</p>
      <p>{shortlist.length} / 4 Colleges Shortlisted</p>
      <p>Fees are estimated annual tuition fees.</p>

      {colleges.length === 0 && (
        <p>No colleges found.</p>
      )}

      <div className="college-grid">
        {colleges.map(c => (
          <div className="college-card" key={c.id}>

            <CollegeImage key={c.id} college={c} />

            <h2>{c.name}</h2>
            <p>{c.city}, {c.state}</p>
            <p>{c.type}</p>
            <p>Courses: {c.courses.join(", ")}</p>

            <p>
              Estimated fees: ₹
              {c.feeMin.toLocaleString("en-IN")}
              {" - "}₹
              {c.feeMax.toLocaleString("en-IN")}
            </p>

            <a
              href={c.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Official Website
            </a>
            <a
  href={c.admissionUrl || c.website}
  target="_blank"
  rel="noopener noreferrer"
  className="admission-btn"
>
  Admission Information
</a>

            <button
              className="shortlist-btn"
              onClick={() => toggleShortlist(c.id)}
            >
              {shortlist.includes(c.id)
                ? "Remove from Shortlist"
                : "Add to Shortlist"}
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
