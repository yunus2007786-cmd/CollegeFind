import { useState, useEffect } from "react";

const steps = [
  "Check eligibility and course availability",
  "Confirm fees and application deadlines",
  "Prepare required documents",
  "Submit through the official college portal"
];

function Admission() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("collegeFinderApplicationChecklist") || "[]"
      );
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "collegeFinderApplicationChecklist",
      JSON.stringify(checked)
    );
  }, [checked]);

  function toggleStep(index) {
    setChecked(old =>
      old.includes(index)
        ? old.filter(i => i !== index)
        : [...old, index]
    );
  }

  return (
    <div className="admission">
      <h1>Admission Guidance</h1>
      <p>Prepare for your college admission.</p>

      <div className="admission-box">
        <h2>Commonly Required Documents</h2>
        <ul>
          <li>10th Mark Sheet</li>
          <li>12th Mark Sheet</li>
          <li>Transfer Certificate</li>
          <li>Identity Proof</li>
          <li>Passport Size Photo</li>
          <li>Entrance Exam Score, if required</li>
        </ul>

        <p>Confirm requirements with your college.</p>
      </div>

      <div className="admission-box">
        <h2>Application Checklist</h2>

        <progress
          value={checked.length}
          max={steps.length}
        />

        <p>
          {Math.round(checked.length / steps.length * 100)}%
          Completed
        </p>

        {steps.map((step, index) => (
          <label className="check-item" key={index}>
            <input
              type="checkbox"
              checked={checked.includes(index)}
              onChange={() => toggleStep(index)}
            />
            {step}
          </label>
        ))}

        <button onClick={() => setChecked([])}>
          Reset Checklist
        </button>
      </div>
    </div>
  );
}

export default Admission;