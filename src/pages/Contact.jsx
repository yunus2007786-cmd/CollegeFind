function Contact() {
  return (
    <div className="contact">
      <h1>Contact Us</h1>
      <p>Have any questions? We are here to help.</p>

      <div className="contact-box">
        <form
          action="https://formspree.io/f/xppdekqp"
          method="POST"
        >
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Enter subject"
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            placeholder="Enter your message"
            rows="5"
            required
          />

          <button type="submit">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;