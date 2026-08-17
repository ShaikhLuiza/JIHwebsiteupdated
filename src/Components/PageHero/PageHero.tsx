import React from "react";
import "./PageHero.css";

import defaultHeroImage from "../../assets/home/hero.png";

interface PageHeroProps {
  title: string;
  description?: string;
  label?: string;
  breadcrumb?: string;
  heroImage?: string;
}

const PageHero: React.FC<PageHeroProps> = ({
  title,
  description,
  label,
  breadcrumb,
  heroImage,
}) => {
  return (
    <section className="page-hero">

      {/* Background Image */}
      <img
        src={heroImage || defaultHeroImage}
        alt="Jamaat-e-Islami Hind"
        className="page-hero-bg"
      />

      {/* Overlay */}
      <div
        className="page-hero-overlay"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="page-hero-content">
        <div>

          {/* Label */}
          {label && (
            <p className="page-hero-label">
              {label}
            </p>
          )}

          {/* Main Heading */}
          <h1>{title}</h1>

          {/* Breadcrumb */}
          {breadcrumb && (
            <p className="page-hero-breadcrumb">
              {breadcrumb}
            </p>
          )}

          {/* Description */}
          {description && (
            <p className="page-hero-description">
              {description}
            </p>
          )}

        </div>
      </div>

    </section>
  );
};

export default PageHero;