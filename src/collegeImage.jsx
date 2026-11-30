
import { useState } from "react";

function CollegeImage({ college }) {
  const [attempt, setAttempt] = useState(0);

  const extensions = ["png", "jpg", "jpeg", "webp"];

  const base = import.meta.env.BASE_URL;

  return (
    <div className="campus-image">
      {attempt < extensions.length ? (
        <img
          key={`${college.id}-${attempt}`}
          src={`${base}colleges/${college.id}.${extensions[attempt]}`}
          alt={`${college.name} campus`}
          loading="lazy"
          onError={() => setAttempt(prev => prev + 1)}
        />
      ) : (
        <div className="campus-placeholder">
          <span>🎓</span>
          <h3>{college.shortName || college.name}</h3>
          <small>Campus photo coming soon</small>
        </div>
      )}
    </div>
  );
}

export default CollegeImage;
