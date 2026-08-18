import React from "react";
import "./Contact.css";

import PageHero from "../components/PageHero/PageHero";
import heroImage from "../assets/home/hero.png";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
  FaExternalLinkAlt,
} from "react-icons/fa";

const Contact: React.FC = () => {
  return (
    <div className="contact-page">

      {/* =====================================================
          PAGE HERO
      ===================================================== */}

      <PageHero
        image={heroImage}
        title="Contact"
        breadcrumb="Home / Contact"
        alt="Jamaat-e-Islami Hind Maharashtra"
      />


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="contact-main">

        {/* =====================================================
            INTRO
        ===================================================== */}

        <section className="contact-intro">

          <span className="contact-subheading">
            Reach Us
          </span>

          <h2>
            We'd Love to Hear From You
          </h2>

          <div className="heading-line" />

          <p className="contact-intro-description">
            Whether you have an inquiry, feedback, or need more
            information, feel free to get in touch with us.
          </p>

        </section>


        {/* =====================================================
            CONTACT INFORMATION + MAP
        ===================================================== */}

        <section className="contact-location-section">

          {/* =================================================
              CONTACT INFORMATION
          ================================================= */}

          <div className="contact-info">

            {/* LOCATION */}

            <div className="contact-info-card">

              <div className="contact-icon location-icon">
                <FaMapMarkerAlt />
              </div>

              <div className="contact-info-content">

                <span className="contact-card-label">
                  Visit Us
                </span>

                <h3>
                  Our Office
                </h3>

                <p>
                  701 – 704, Darul Faiz, Near Arab Masjid,
                  <br />
                  4th Sankli Street, Madanpura,
                  <br />
                  Byculla West, Mumbai-400008
                </p>

              </div>

            </div>


            {/* PHONE */}

            <div className="contact-info-card">

              <div className="contact-icon phone-icon">
                <FaPhoneAlt />
              </div>

              <div className="contact-info-content">

                <span className="contact-card-label">
                  Call Us
                </span>

                <h3>
                  Quick Contact
                </h3>

                <a href="tel:+9102223082820">
                  +91-022-23082820 / 23052002
                </a>

                <a href="tel:+919324643826">
                  +91 93246 43826
                </a>

              </div>

            </div>


            {/* EMAIL */}

            <div className="contact-info-card">

              <div className="contact-icon email-icon">
                <FaEnvelope />
              </div>

              <div className="contact-info-content">

                <span className="contact-card-label">
                  Email Us
                </span>

                <h3>
                  Send an Email
                </h3>

                <a href="mailto:office@jihmaharashtra.org">
                  office@jihmaharashtra.org
                </a>

              </div>

            </div>

          </div>


          {/* =================================================
              MAP
          ================================================= */}

          <div className="contact-map-card">

            <div className="map-header">

              <div className="map-header-content">

                <span className="contact-card-label">
                  Find Us
                </span>

                <h3>
                  Our Location
                </h3>

                <p>
                  Visit our office in Byculla West, Mumbai.
                </p>

              </div>

              <a
                href="https://www.google.com/maps/place/Darul+Faiz/@18.972658,72.827677,17z/data=!4m6!3m5!1s0x3be7cfa51a026ab3:0xa0e0810d61bbc5a8!8m2!3d18.972889!4d72.8280543!16s%2Fg%2F11lh4_nndm?hl=en&entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="map-button"
              >
                <span>Open in Maps</span>
                <FaExternalLinkAlt />
              </a>

            </div>

            <div className="map-wrapper">

              <iframe
                title="Darul Faiz Location"
                src="https://www.google.com/maps?q=18.972889,72.8280543&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </div>

        </section>


        {/* =====================================================
            MESSAGE SECTION
        ===================================================== */}

        <section className="message-section">

          <div className="message-header">

            <span className="contact-subheading">
              Contact Us
            </span>

            <h2>
              Send Us a Message
            </h2>

            <div className="heading-line" />

            <p>
              Fill out the form below to send your inquiries,
              feedback, or complaints. We will get back to you
              as soon as possible.
            </p>

          </div>


          {/* =================================================
              FORM CARD
          ================================================= */}

          <div className="contact-form-card">

            <div className="form-card-top">

              <div>
                <span className="form-small-label">
                  GET IN TOUCH
                </span>

                <h3>
                  How can we help you?
                </h3>
              </div>

              <div className="form-decoration">
                <FaEnvelope />
              </div>

            </div>


            <form
              className="contact-form"
              onSubmit={(event) => event.preventDefault()}
            >

              {/* NAME + EMAIL */}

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


              {/* SUBJECT */}

              <div className="form-group">

                <label htmlFor="subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What is your message about?"
                />

              </div>


              {/* MESSAGE */}

              <div className="form-group">

                <label htmlFor="message">
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  placeholder="Write your message here..."
                />

              </div>


              {/* SUBMIT */}

              <div className="form-submit">

                <button
                  type="submit"
                  className="send-message-button"
                >

                  <span>
                    Send a Message
                  </span>

                  <FaArrowRight />

                </button>

              </div>

            </form>

          </div>

        </section>

      </main>

    </div>
  );
};

export default Contact;