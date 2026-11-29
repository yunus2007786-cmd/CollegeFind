import { HashRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./home.jsx";
import Dashboard from "./dashboard.jsx";
import About from "./about.jsx";
import Contact from "./pages/Contact.jsx";
import Admission from "./admission.jsx";

import "./App.css";

function App() {
  return (
    <HashRouter>

      <nav>
        <div className="brand">
          <img
            src={`${import.meta.env.BASE_URL}college-finder-mark.png`}
            alt="College Finder"
            width="100"
          />
          <h2>College Finder</h2>
        </div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/admission">Admission Guidance</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <footer className="main-footer">
  <p>© 2026 College Finder. All Rights Reserved.</p>
  <p>Created by <strong>Mohamed Yunus J</strong></p>
</footer>

    </HashRouter>
  );
}

export default App;