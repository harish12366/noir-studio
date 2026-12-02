
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Check,
  X,
} from "lucide-react";

export default function Contact() {
  const [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    setSuccess(true);
    e.currentTarget.reset();
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-content">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            Let&apos;s create
            <br />
            something <span>amazing.</span>
          </h2>

          <p>
            Have a project in mind? We&apos;d love to hear
            from you. Let&apos;s turn your ideas into reality.
          </p>

          <div className="contact-details">
            <div>
              <Mail size={20} />
              <span>hello@noirstudio.com</span>
            </div>

            <div>
              <Phone size={20} />
              <span>+91 98765 43210</span>
            </div>

            <div>
              <MapPin size={20} />
              <span>Chennai, India</span>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="john@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your project..."
              rows={5}
              required
            />
          </div>

          <button type="submit">
            Send Message
            <ArrowUpRight size={18} />
          </button>
        </form>
      </div>

      {/* SUCCESS POPUP */}
      {success && (
        <div
          className="success-overlay"
          onClick={() => setSuccess(false)}
        >
          <div
            className="success-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <button
              className="success-close"
              onClick={() => setSuccess(false)}
              type="button"
              aria-label="Close popup"
            >
              <X size={20} />
            </button>

            <div className="success-icon">
              <Check size={32} />
            </div>

            <h3 id="success-title">
              Message Sent Successfully!
            </h3>

            <p>
              Thank you for contacting us.
              We&apos;ll get back to you soon.
            </p>

            <button
              className="success-button"
              onClick={() => setSuccess(false)}
              type="button"
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
