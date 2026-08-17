
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

// =====================================================
// HERO IMAGES
// =====================================================

import banner1 from "../assets/hero/banner-1.jpeg";
import banner2 from "../assets/hero/banner-2.jpeg";
import banner3 from "../assets/hero/banner-3.jpeg";
import faithEmpowersBg from "../assets/home/faith.jpg";

// =====================================================
// OTHER IMAGES
// =====================================================

import faithImage from "../assets/home/jih-masjid.png";

import leader1 from "../assets/Leadership/stateleaders/Maulana-Mohammed-Ilyas-Khan-Falahi-1.png";
import leader2 from "../assets/Leadership/stateleaders/Syed-Zameeruddin.png";
import leader3 from "../assets/Leadership/stateleaders/Abdul-Haseeb-Bhatkar.png";

// =====================================================
// HERO DATA
// =====================================================

const slides = [
  {
    image: banner1,
    title: "Empowering Communities Through ",
    highlight: {
      first: "Faith",
      middle: "and",
      last: "Service",
    },
  },
  {
    image: banner2,
    title: "Serving Humanity With ",
    highlight: {
      first: "Compassion",
      middle: "and",
      last: "Dignity",
    },
  },
  {
    image: banner3,
    title: "Shaping Future Leaders With ",
    highlight: {
      first: "Strong Values",
    },
  },
];

// =====================================================
// LEADERS
// =====================================================

const leaders = [
  {
    name: "Maulana Mohammed Ilyas Khan Falahi",
    role: "Amir-e-Halqa",
    image: leader1,
  },
  {
    name: "Syed Zameeruddin Quadri",
    role: "Muawin Amir-e-Halqa",
    image: leader2,
  },
  {
    name: "Mohammad Zafar Ansari",
    role: "Secretary Halqa",
    image: leader3,
  },
];

// =====================================================
// MEDIA ITEMS
// =====================================================

const mediaItems = [
  {
    title: "Press Release",
    link: "/media/press-releases",
    icon: "press",
  },
  {
    title: "Local Activities",
    link: "/media/local-activities",
    icon: "local",
  },
  {
    title: "Zonal Activities",
    link: "/media/zonal-activities",
    icon: "zonal",
  },
  {
    title: "Videos",
    link: "/media/videos",
    icon: "video",
  },
  {
    title: "Media",
    link: "/media",
    icon: "media",
  },
];

// =====================================================
// PRESS RELEASE DATA
// =====================================================

const pressReleases = [
  {
    date: "August 21, 2024",
    title:
      "JIH, Maharashtra condemns molestation of toddlers in Badlapur",
  },
  {
    date: "August 17, 2024",
    title:
      "Maulana Ilyas Khan Falahi of Jamaat-e-Islami Hind demands the arrest of Ramgiri Maharaj for his derogatory remarks against Prophet Muhammad ﷺ",
  },
  {
    date: "August 10, 2024",
    title:
      "Supreme Court’s decision on hijab is a victory for religious freedom and equality: Sajida Parveen",
  },
  {
    date: "August 05, 2024",
    title:
      "Jamaat-e-Islami Hind Maharashtra expresses concern over growing social tensions",
  },
  {
    date: "July 30, 2024",
    title:
      "JIH Maharashtra calls for peace, justice and responsible public discourse",
  },
];

// =====================================================
// ZONAL ACTIVITIES
// =====================================================

const zonalActivities = [
  {
    date: "July 29, 2024",
    title:
      "مرکزی تعلیمی بورڈ مہاراشٹر کی جانب سے ناندیڑ میں ریاستی ٹیچرس کنونشن کا کامیاب انعقاد",
  },
  {
    date: "July 20, 2024",
    title:
      "जमाअत-ए-इस्लामी हिंद महाराष्ट्राच्या शिष्टमंडळाने गजापूर (कोल्हापूर जिल्हा) या दंगलग्रस्त ठिकाणाला भेट दिली..",
  },
  {
    date: "July 15, 2024",
    title:
      "Jamaat-e-Islami Hind Maharashtra conducts community activities across different zones",
  },
];

// =====================================================
// MEDIA ICON
// =====================================================

const MediaIcon: React.FC<{ type: string }> = ({ type }) => {
  if (type === "press") {
    return (
      <svg viewBox="0 0 24 24" className="media-icon">
        <path d="M6 3h12v18H6z" />
        <path d="M9 7h6M9 11h6M9 15h4" />
      </svg>
    );
  }

  if (type === "local") {
    return (
      <svg viewBox="0 0 24 24" className="media-icon">
        <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    );
  }

  if (type === "zonal") {
    return (
      <svg viewBox="0 0 24 24" className="media-icon">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3c2.5 2.7 3.5 5.7 3.5 9S14.5 18.3 12 21" />
        <path d="M12 3C9.5 5.7 8.5 8.7 8.5 12s1 6.3 3.5 9" />
      </svg>
    );
  }

  if (type === "video") {
    return (
      <svg viewBox="0 0 24 24" className="media-icon">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m10 9 5 3-5 3z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="media-icon">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 8h10M7 12h10M7 16h6" />
    </svg>
  );
};

// =====================================================
// SOCIAL ICONS
// =====================================================

const FacebookIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="social-svg"
    aria-hidden="true"
  >
    <path
      fill="currentColor"
      d="M14.2 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8v3.1h2.8v8z"
    />
  </svg>
);

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="social-svg instagram-svg"
    aria-hidden="true"
  >
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      rx="5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle
      cx="12"
      cy="12"
      r="4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle
      cx="17.3"
      cy="6.7"
      r="1.25"
      fill="currentColor"
    />
  </svg>
);

const YoutubeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="social-svg"
    aria-hidden="true"
  >
    <path
      d="M21.2 7.2a2.8 2.8 0 0 0-2-2C17.4 4.7 12 4.7 12 4.7s-5.4 0-7.2.5a2.8 2.8 0 0 0-2 2C2.3 9 2.3 12 2.3 12s0 3 .5 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.2.5 7.2.5s5.4 0 7.2-.5a2.8 2.8 0 0 0 2-2c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      d="m10 9 5 3-5 3z"
      fill="currentColor"
    />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="social-svg"
    aria-hidden="true"
  >
    <path
      d="M20.5 3.5A10.3 10.3 0 0 0 12 0.8C6.2.8 1.5 5.5 1.5 11.3c0 1.8.5 3.5 1.3 5L1.4 23l6.8-1.8c1.5.8 3.2 1.2 4.9 1.2 5.8 0 10.5-4.7 10.5-10.5 0-3.2-1.1-6.2-3.1-8.4z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      d="M8.1 7.4c.2-.4.4-.5.8-.5h.7c.2 0 .4.1.5.4l.9 2c.1.3.1.5-.1.7l-.7.8c.8 1.5 1.9 2.5 3.4 3.3l.8-.7c.2-.2.4-.2.7-.1l2 .9c.3.1.4.3.4.6v.6c0 .4-.1.6-.5.8-.5.3-1.1.5-1.7.5-1.2 0-2.9-.7-4.5-2.1-1.7-1.4-3.3-3.2-4-4.7-.4-.8-.6-1.5-.6-2.1 0-.6.2-1.1.5-1.4z"
      fill="currentColor"
    />
  </svg>
);

const TwitterIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="social-svg"
    aria-hidden="true"
  >
    <path
      d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.2-8.3L1 2h6.3l4.4 5.8L18.9 2zm-1.1 17.9h1.7L6.3 3.9H4.5l13.3 16z"
      fill="currentColor"
    />
  </svg>
);

// =====================================================
// STAT ICONS
// =====================================================

const DepartmentsIcon = () => (
  <svg viewBox="0 0 32 32" className="stat-svg">
    <circle cx="16" cy="8" r="4" />
    <circle cx="7" cy="15" r="3" />
    <circle cx="25" cy="15" r="3" />
    <path d="M9 27c.5-5 2.5-8 7-8s6.5 3 7 8" />
    <path d="M3 26c.4-3.5 1.7-5.5 4-5.5" />
    <path d="M29 26c-.4-3.5-1.7-5.5-4-5.5" />
  </svg>
);

const UnitsIcon = () => (
  <svg viewBox="0 0 32 32" className="stat-svg">
    <path d="M6 5h20v22H6z" />
    <path d="M10 10h12M10 15h12M10 20h7" />
  </svg>
);

// =====================================================
// HOME
// =====================================================

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // ===================================================
  // HERO CAROUSEL
  // ===================================================

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const previousSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[currentSlide];

  return (
    <div className="home-page">

      {/* =================================================
          HERO
      ================================================= */}

      <section className="home-hero">

        {slides.map((slide, index) => (
          <img
            key={slide.image}
            src={slide.image}
            alt={`Jamaat-E-Islami Hind Maharashtra ${index + 1}`}
            className={`hero-slide-image ${
              currentSlide === index ? "active" : ""
            }`}
          />
        ))}

        <div
          className="hero-zigzag-overlay"
          aria-hidden="true"
        />

        <div
          className="hero-mobile-gradient"
          aria-hidden="true"
        />

        <div className="hero-content-container">

          <div
            key={currentSlide}
            className="hero-content animate-hero-content"
          >
            <h1>
              {activeSlide.title}

              <span className="hero-highlight-line">

                {activeSlide.highlight.first && (
                  <span className="pink-highlight">
                    {activeSlide.highlight.first}
                  </span>
                )}

                {activeSlide.highlight.middle && (
                  <>
                    {" "}
                    <span className="white-highlight">
                      {activeSlide.highlight.middle}
                    </span>
                  </>
                )}

                {activeSlide.highlight.last && (
                  <>
                    {" "}
                    <span className="pink-highlight">
                      {activeSlide.highlight.last}
                    </span>
                  </>
                )}

              </span>
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={previousSlide}
          className="hero-arrow hero-arrow-left"
          aria-label="Previous slide"
        >
          ←
        </button>

        <button
          type="button"
          onClick={nextSlide}
          className="hero-arrow hero-arrow-right"
          aria-label="Next slide"
        >
          →
        </button>

        <div className="hero-dots">

          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setCurrentSlide(index)}
              className={
                currentSlide === index
                  ? "hero-dot active"
                  : "hero-dot"
              }
            />
          ))}

        </div>
      </section>

      {/* =================================================
          PHILOSOPHY / LEGACY / QUOTE
      ================================================= */}

      <section className="three-card-section">

        <div className="section-container three-card-grid">

          <Link
            to="/organization/philosophy"
            className="info-card"
          >
            <span className="card-label">
              Philosophy
            </span>

            <h2>
              Of Jamaat-E-Islami Hind
            </h2>

            <p>
              Explore the philosophy, values and vision
              of Jamaat-E-Islami Hind.
            </p>

            <span className="read-more">
              Read More →
            </span>
          </Link>

          <Link
            to="/organization/legacy"
            className="info-card"
          >
            <span className="card-label">
              Legacy
            </span>

            <h2>
              Of Jamaat-E-Islami Hind
            </h2>

            <p>
              Discover the historical journey,
              development and legacy of the organisation.
            </p>

            <span className="read-more">
              Read More →
            </span>
          </Link>

          <div className="quote-card">

            <div className="quote-mark">
              “
            </div>

            <p>
              We strive towards a society founded on
              God-consciousness, to achieve peace and justice.
            </p>

          </div>
        </div>
      </section>

      {/* =================================================
          FAITH BASED PEACE INITIATIVE
      ================================================= */}

      <section className="faith-section">

        <div className="section-container faith-grid">

          <div className="faith-image-wrapper">

            <img
              src={faithImage}
              alt="Jamaat-e-Islami Hind Maharashtra"
              className="faith-image"
            />

            <div className="faith-image-overlay">
              <span>JIH Maharashtra</span>
            </div>

          </div>

          <div className="faith-content">

            <div className="faith-heading">

              <div className="faith-heading-line" />

              <div>

                <p className="section-label">
                  Jamaat-e-Islami Hind, Maharashtra
                </p>

                <h2>
                  Faith-Based Peace Initiative
                </h2>

              </div>
            </div>

            <p className="faith-description">
              We attach great importance to God consciousness
              (Taqwa), belief in divine guidance, accountability,
              fraternity, universal brotherhood, equality before
              the law, obedience to the Creator, fairness and
              transparency, kindheartedness, generosity, freedom
              of expression, steadfastness and perseverance,
              commitment, love and care for humanity.
            </p>

            <div className="faith-stats">

              <div className="faith-stat">

                <div className="faith-stat-icon departments-icon">
                  <DepartmentsIcon />
                </div>

                <div>
                  <h3>35+</h3>
                  <p>Departments</p>
                </div>

              </div>

              <div className="faith-stat-divider" />

              <div className="faith-stat">

                <div className="faith-stat-icon units-icon">
                  <UnitsIcon />
                </div>

                <div>
                  <h3>270+</h3>
                  <p>Units</p>
                </div>

              </div>

            </div>

            <div className="faith-points">

              <div className="faith-point">
                <span>✧</span>

                <p>
                  Building a society rooted in God-consciousness
                  for peace and justice
                </p>
              </div>

              <div className="faith-point">
                <span>✧</span>

                <p>
                  Striving for a peaceful and prosperous world
                  for all
                </p>
              </div>

            </div>

            <Link
              to="/organization/legacy"
              className="faith-more-button"
            >
              More About
              <span>→</span>
            </Link>

          </div>
        </div>
      </section>

      {/* =================================================
          STATE LEADERS
      ================================================= */}

      <section className="leaders-section">

        <div className="section-container">

          <div className="section-header">

            <div>
              <p className="section-label">
                Leadership
              </p>

              <h2>
                Meet Our State Leaders
              </h2>
            </div>

            <Link
              to="/leadership/state-leadership"
              className="all-leaders-link"
            >
              All State Leaders →
            </Link>

          </div>

          <div className="leaders-grid">

            {leaders.map((leader) => (

              <div
                className="leader-card"
                key={leader.name}
              >

                <div className="leader-image-wrapper">

                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="leader-image"
                  />

                </div>

                <div className="leader-info">

                  <h3>
                    {leader.name}
                  </h3>

                  <p>
                    {leader.role}
                  </p>

                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =================================================
          FAITH EMPOWERS
      ================================================= */}

      <section
        className="faith-empowers"
        style={{
          backgroundImage: `url(${faithEmpowersBg})`,
        }}
      >

        <div className="section-container">

          <div className="faith-empowers-content">

            <p className="section-label">
              Faith Empowers
            </p>

            <h2>
              Building a Just Society Through
              Faith and Unity Always
            </h2>

            <p>
              Highlighting our commitment to empowering
              communities through the values of faith,
              justice, and equality.
            </p>

            <Link
              to="/organization/ideology"
              className="primary-button"
            >
              More About Ideology →
            </Link>

          </div>
        </div>
      </section>

      {/* =================================================
          STAY INFORMED
      ================================================= */}

      <section className="media-section">

        <div className="section-container">

          <div className="center-heading">

            <p className="section-label">
              Stay Informed
            </p>

            <h2>
              News, Activities & Multimedia
            </h2>

          </div>

          <div className="media-grid">

            {mediaItems.map((item) => (

              <Link
                key={item.title}
                to={item.link}
                className="media-card"
              >

                <div
                  className={`media-icon-wrapper ${item.icon}`}
                >
                  <MediaIcon type={item.icon} />
                </div>

                <h3>
                  {item.title}
                </h3>

                <span>
                  Explore →
                </span>

              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* =================================================
          SOCIAL MEDIA
      ================================================= */}

      <section className="social-section">

        <div
          className="social-overlay"
          aria-hidden="true"
        />

        <div className="social-content">

          <h2>
            Stay Connected Through Our
            <br />
            Social Media Channels
          </h2>

          <div className="social-icons">

            <a
              href="https://www.facebook.com/JIHMaharashtra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="social-icon facebook"
            >
              <FacebookIcon />
            </a>

            <a
              href="https://x.com/JIHMaharashtra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              title="Twitter / X"
              className="social-icon twitter"
            >
              <TwitterIcon />
            </a>

            <a
              href="https://www.instagram.com/jihmaharashtra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="social-icon instagram"
            >
              <InstagramIcon />
            </a>

            <a
              href="https://www.whatsapp.com/channel/0029VaLGuNGBKfi9RiRuYF32"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="social-icon whatsapp"
            >
              <WhatsAppIcon />
            </a>

            <a
              href="https://www.youtube.com/JIHMaharashtra"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="YouTube"
              className="social-icon youtube"
            >
              <YoutubeIcon />
            </a>

          </div>
        </div>
      </section>

      {/* =================================================
          RECENT PRESS RELEASES
      ================================================= */}

      <section className="press-section">

        <div className="section-container">

          <div className="section-header press-section-header">

            <div>

              <p className="section-label">
                Latest
              </p>

              <h2>
                Recent Press Releases
              </h2>

              <p className="section-subtitle">
                Official statements and important updates
                from JIH Maharashtra.
              </p>

            </div>

            <Link
              to="/media/press-releases"
              className="all-leaders-link"
            >
              Read All News →
            </Link>

          </div>

          <div className="press-list">

            {pressReleases.slice(0, 3).map((item, index) => (

              <Link
                to="/media/press-releases"
                className="press-item"
                key={item.title}
              >

                <div className="press-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="press-date-block">

                  <span className="press-month">
                    {item.date.split(" ")[0]}
                  </span>

                  <span className="press-day">
                    {item.date.split(" ")[1].replace(",", "")}
                  </span>

                  <span className="press-year">
                    {item.date.split(" ")[2]}
                  </span>

                </div>

                <div className="press-main">

                  <span className="press-category">
                    Press Release
                  </span>

                  <h3>
                    {item.title}
                  </h3>

                </div>

                <span
                  className="press-arrow"
                  aria-hidden="true"
                >
                  →
                </span>

              </Link>
            ))}

          </div>

        </div>
      </section>

      {/* =================================================
          ZONAL ACTIVITIES
      ================================================= */}

      <section className="zonal-section">

        <div className="section-container">

          <div className="section-header">

            <div>

              <p className="section-label">
                Latest
              </p>

              <h2>
                From Newsroom
              </h2>

              <p className="newsroom-description">
                Get the latest activity of JIH Maharashtra
              </p>

            </div>

            <Link
              to="/media/zonal-activities"
              className="all-leaders-link"
            >
              Read All News →
            </Link>

          </div>

          <div className="zonal-grid">

            {zonalActivities.slice(0, 2).map((item) => (

              <article
                className="zonal-card"
                key={item.title}
              >

                <p className="zonal-date">
                  {item.date}
                </p>

                <span>
                  In Zonal Activity
                </span>

                <h3>
                  {item.title}
                </h3>

                <Link
                  to="/media/zonal-activities"
                  className="read-more"
                >
                  View More →
                </Link>

              </article>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
