
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">

      {/* =========================
          MAIN FOOTER
      ========================== */}
      <div className="footer-main">

        <div className="footer-container">

          <div className="footer-grid">

            {/* =========================
                BRAND / ADDRESS
            ========================== */}
            <div className="footer-brand">

              <div className="footer-logo-wrapper">

                <div className="footer-logo">
                  JIH
                </div>

                <div className="footer-brand-text">
                  <h2>Jamaat-E-Islami Hind</h2>

                  <p>
                    Maharashtra
                  </p>
                </div>

              </div>

              <p className="footer-address">
                701 – 704, Darul Faiz, Near Arab Masjid,
                4th Sankli Street, Madanpura, Byculla West,
                Mumbai-400008
              </p>

              <p className="footer-description">
                Serving society with a commitment to peace,
                justice, compassion and the welfare of humanity.
              </p>

            </div>


            {/* =========================
                EXPLORE MORE
            ========================== */}
            <div className="footer-column">

              <h3>
                Explore More
              </h3>

              <div className="footer-heading-line" />

              <ul>

                <FooterLink to="/">
                  Home
                </FooterLink>

                <FooterLink to="/leadership/state-leadership">
                  Leadership
                </FooterLink>

                <FooterLink to="/media/press-releases">
                  Media
                </FooterLink>

                <FooterLink to="/publications/shodhan">
                  Publications
                </FooterLink>

                <FooterLink to="/contact">
                  Contact
                </FooterLink>

              </ul>

            </div>


            {/* =========================
                ORGANIZATION
            ========================== */}
            <div className="footer-column">

              <h3>
                Organization
              </h3>

              <div className="footer-heading-line" />

              <ul>

                <FooterLink to="/organization/history">
                  History
                </FooterLink>

                <FooterLink to="/organization/ideology">
                  Ideology
                </FooterLink>

                <FooterLink to="/organization/philosophy">
                  Philosophy
                </FooterLink>

                <FooterLink to="/organization/legacy">
                  Legacy
                </FooterLink>

                <FooterLink to="/organization/values">
                  Values
                </FooterLink>

                <FooterLink to="/organization/objective-and-methodology">
                  Objective and Methodology
                </FooterLink>

                <FooterLink to="/organization/constitution">
                  Constitution
                </FooterLink>

              </ul>

            </div>

          </div>


          {/* =========================
              SOCIAL SECTION
          ========================== */}
          <div className="footer-social-section">

            <div className="footer-social-content">

              <div>

                <h3>
                  Jamaat-E-Islami Hind, Maharashtra
                </h3>

                <p>
                  Follow our official updates and stay connected
                  with Jamaat-E-Islami Hind, Maharashtra.
                </p>

              </div>

              <a
                href="https://x.com/JIHMaharashtra"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-button"
              >
                <span className="footer-x-icon">
                  𝕏
                </span>

                <span>
                  Read Posts
                </span>

                <span className="footer-arrow">
                  →
                </span>
              </a>

            </div>

          </div>

        </div>

      </div>


      {/* =========================
          COPYRIGHT
      ========================== */}
      <div className="footer-bottom">

        <div className="footer-container footer-bottom-inner">

          <p>
            Copyright © 2024 Jamaat-e-Islami Hind,
            Maharashtra. All rights reserved.
          </p>

          <div className="footer-legal-links">

            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <span className="footer-legal-divider">
              |
            </span>

            <Link to="/terms-condition">
              Terms &amp; Condition
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
};


interface FooterLinkProps {
  to: string;
  children: React.ReactNode;
}


const FooterLink: React.FC<FooterLinkProps> = ({
  to,
  children,
}) => {
  return (
    <li>
      <Link to={to}>
        <span className="footer-link-arrow">
          →
        </span>

        <span>
          {children}
        </span>
      </Link>
    </li>
  );
};


export default Footer;
