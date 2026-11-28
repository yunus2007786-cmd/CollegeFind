import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>Have questions? We are here to help.</p>

      <div className="contact-box">
        <h2>Get in Touch</h2>

        <form onSubmit={handleSubmit}
          onChange={() => setSubmitted(false)}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Subject</label>
          <select required>
            <option value="">Select Subject</option>
            <option>College Enquiry</option>
            <option>Admission Guidance</option>
            <option>Technical Support</option>
            <option>Feedback</option>
          </select>

          <label>Message</label>
          <textarea
            placeholder="Enter your message"
            rows="5"
            required
          />

          <button type="submit">
            Preview Submission
          </button>

          {submitted && (
            <p className="success-message">
              Form validated successfully.
              Demo only — message not sent.
            </p>
          )}

        </form>
      </div>
    </div>
  );
}

export default Contact;