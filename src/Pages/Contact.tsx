import React from "react";
import "./Contact.css";

const Contact: React.FC = () => {
  return (
    <div className="contact-page">

      {/* =========================================
          HERO
      ========================================= */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">
          <p className="hero-label">Get In Touch</p>

          <h1>Contact</h1>

          <p className="hero-description">
            We would be happy to hear from you. Reach out to us for your
            inquiries, suggestions, or complaints.
          </p>
        </div>
      </section>


      {/* =========================================
          BREADCRUMB
      ========================================= */}
      <div className="contact-breadcrumb">
        <span>Home</span>
        <span className="breadcrumb-arrow">›</span>
        <strong>Contact</strong>
      </div>


      {/* =========================================
          MAIN CONTENT
      ========================================= */}
      <main className="contact-main">

        {/* =========================================
            CONTACT INTRO
        ========================================= */}
        <section className="contact-intro">
          <p className="contact-subheading">Reach Us</p>

          <h2>Reach Us By Following</h2>

          <div className="heading-line"></div>
        </section>


        {/* =========================================
            CONTACT + MAP
        ========================================= */}
        <section className="contact-location-section">

          {/* CONTACT INFORMATION */}
          <div className="contact-info">

            {/* LOCATION CARD */}
            <div className="contact-info-card">

              <div className="contact-icon">
                <span>⌖</span>
              </div>

              <div className="contact-info-content">
                <span className="contact-card-label">
                  Location
                </span>

                <p>
                  701 – 704, Darul Faiz, Near Arab Masjid,
                  <br />
                  4th Sankli Street, Madanpura,
                  <br />
                  Byculla West, Mumbai-400008
                </p>
              </div>

            </div>


            {/* QUICK CONTACT CARD */}
            <div className="contact-info-card">

              <div className="contact-icon">
                <span>☎</span>
              </div>

              <div className="contact-info-content">
                <span className="contact-card-label">
                  Quick Contact
                </span>

                <a href="tel:+9102223082820">
                  +91-022-23082820 / 23052002
                </a>

                <a href="tel:+919324643826">
                  +91 93246 43826
                </a>

                <a href="mailto:office@jihmaharashtra.org">
                  office@jihmaharashtra.org
                </a>
              </div>

            </div>

          </div>


          {/* =========================================
              GOOGLE MAP
          ========================================= */}
          <div className="contact-map-card">

            <div className="map-header">
              <div>
                <span className="contact-card-label">
                  Find Us
                </span>

                <h3>Our Location</h3>
              </div>

              <a
                href="https://www.google.com/maps/place/Darul+Faiz/@18.972658,72.827677,17z/data=!4m6!3m5!1s0x3be7cfa51a026ab3:0xa0e0810d61bbc5a8!8m2!3d18.972889!4d72.8280543!16s%2Fg%2F11lh4_nndm?hl=en&entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="map-button"
              >
                Open in Google Maps
              </a>
            </div>

            <div className="map-wrapper">

              <iframe
                title="Darul Faiz Location"
                src="https://www.google.com/maps?q=18.972889,72.8280543&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

            </div>

          </div>

        </section>


        {/* =========================================
            MESSAGE SECTION
        ========================================= */}
        <section className="message-section">

          <div className="message-header">
            <p className="contact-subheading">
              Contact Us
            </p>

            <h2>Send Your Message</h2>

            <p>
              Fill out this form to send your inquiries or complaints.
            </p>
          </div>


          {/* CONTACT FORM */}
          <form className="contact-form">

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="name">
                  Your Name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                />
              </div>


              <div className="form-group">
                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                />
              </div>

            </div>


            <div className="form-group">
              <label htmlFor="subject">
                Subject
              </label>

              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter subject"
              />
            </div>


            <div className="form-group">
              <label htmlFor="message">
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={7}
                placeholder="Your Message..."
              ></textarea>
            </div>


            <button
              type="submit"
              className="send-message-button"
            >
              Send a Message
            </button>

          </form>

        </section>

      </main>

    </div>
  );
};

export default Contact;