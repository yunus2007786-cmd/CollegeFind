function About() {
  return (
    <div className="about-page">

      <h1>About College Finder</h1>
      <p>Your Future Starts Here.</p>

      <div className="about-box">
        <img
          src={`${import.meta.env.BASE_URL}college-finder-mark.png`}
          alt="College Finder"
          width="120"
        />

        <h2>Who We Are</h2>

        <p>
          College Finder is an educational platform
          designed to help students explore, shortlist
          and compare colleges across India.
        </p>
      </div>

      <div className="about-box">
        <h2>Our Mission</h2>

        <p>
          To simplify college selection and help students
          make informed decisions about their education
          and future careers.
        </p>
      </div>

      <div className="about-box">
        <h2>Our Features</h2>

        <ul>
          <li>Explore 77 colleges</li>
          <li>Search and filter colleges</li>
          <li>Shortlist your favourite colleges</li>
          <li>Compare up to 4 colleges</li>
          <li>Admission guidance</li>
          <li>Application checklist</li>
        </ul>
      </div>

      <div className="about-box">
        <h2>Project Information</h2>
        <p>Project: College Finder</p>
        <p>Technology: React JS, HTML, CSS</p>
        <p>Java Full Stack by Stellar Academy</p>
      </div>

      <footer>
        © 2026 College Finder. All Rights Reserved.
      </footer>

    </div>
  );
}

export default About;