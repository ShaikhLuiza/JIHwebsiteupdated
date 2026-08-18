import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Footer.css";

import footerLogo from "../../assets/logo/jihwhite.png";
import twitterCardImage from "../../assets/footer/twittercard.jpg";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

const Footer: React.FC = () => {
  const location = useLocation();

  /*
   * Scroll to top whenever the footer/navigation route changes.
   */
  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname]);

  return (
    <footer className="site-footer">

      {/* =====================================================
          MAIN FOOTER
      ===================================================== */}
      <div className="footer-main">

        <div className="footer-container">

          <div className="footer-grid">

            {/* =================================================
                SECTION 1 - LOGO / ADDRESS / SOCIAL MEDIA
            ================================================= */}
            <div className="footer-brand">

              <div className="footer-logo-wrapper">
                <img
                  src={footerLogo}
                  alt="Jamaat-E-Islami Hind Maharashtra"
                  className="footer-logo-image"
                />
              </div>

              <p className="footer-address">
                701 – 704, Darul Faiz, Near Arab Masjid,
                4th Sankli Street, Madanpura, Byculla West,
                Mumbai-400008
              </p>

              {/* =================================================
                  SOCIAL MEDIA
              ================================================= */}
              <div className="footer-social-icons">

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/JIHMaharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-icon facebook"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <FaFacebookF />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/jihmaharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-icon instagram"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <FaInstagram />
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/JIHMaharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-icon youtube"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <FaYoutube />
                </a>

                {/* X / Twitter */}
                <a
                  href="https://x.com/JIHMaharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-icon twitter"
                  aria-label="X / Twitter"
                  title="X / Twitter"
                >
                  <FaXTwitter />
                </a>

              </div>

            </div>


            {/* =================================================
                SECTION 2 - EXPLORE MORE
            ================================================= */}
            <div className="footer-column">

              <h3>Explore More</h3>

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


                {/* =============================================
                    PUBLICATIONS - NON CLICKABLE
                ============================================= */}
                <li className="footer-non-clickable">
                  <span className="footer-link-arrow">
                    →
                  </span>

                  <span>
                    Publications
                  </span>
                </li>


                <FooterLink to="/contact">
                  Contact
                </FooterLink>

              </ul>

            </div>


            {/* =================================================
                SECTION 3 - ORGANIZATION
            ================================================= */}
            <div className="footer-column">

              <h3>Organization</h3>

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


            {/* =================================================
                SECTION 4 - X CARD
            ================================================= */}
            <div className="footer-twitter-card-wrapper">

              <a
                href="https://x.com/JIHMaharashtra"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-twitter-card"
                aria-label="Follow Jamaat-E-Islami Hind Maharashtra on X"
              >

                <img
                  src={twitterCardImage}
                  alt="Jamaat-E-Islami Hind Maharashtra on X"
                  className="footer-twitter-image"
                />

                <div className="footer-twitter-overlay">

                  <div className="footer-twitter-icon">
                    <FaXTwitter />
                  </div>

                  <div className="footer-twitter-text">
                    <strong>Follow us on X</strong>
                    <span>@JIHMaharashtra</span>
                  </div>

                  <span className="footer-twitter-arrow">
                    →
                  </span>

                </div>

              </a>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          COPYRIGHT
      ===================================================== */}
      <div className="footer-bottom">

        <div className="footer-container footer-bottom-inner">

          <p>
            Copyrights © 2024 Jamaat-e-Islami Hind, Maharashtra
            All rights reserved / Privacy Policy Terms & Condition
          </p>

          <div className="footer-legal-links">
          </div>

        </div>

      </div>

    </footer>
  );
};


/* =========================================================
   FOOTER LINK COMPONENT
========================================================= */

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