import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import banner1 from "../../assets/images/hero/banner-1.jpg";
import banner2 from "../../assets/images/hero/banner-2.jpg";
import banner3 from "../../assets/images/hero/banner-3.jpg";

const images = [banner1, banner2, banner3];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((current) => {
        return (current + 1) % images.length;
      });
    }, 5000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section className="relative h-[650px] w-full overflow-hidden">

      {/* =========================
          CAROUSEL IMAGES
      ========================== */}

      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`JIH Maharashtra ${index + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            currentSlide === index
              ? "opacity-100"
              : "opacity-0"
          }`}
        />
      ))}

      {/* =========================
          OVERLAY
      ========================== */}

      <div className="absolute inset-0 bg-black/50" />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(6, 53, 97, 0.90), rgba(6, 53, 97, 0.60), transparent)",
        }}
      />

      {/* =========================
          CONTENT
      ========================== */}

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">

        <div className="max-w-3xl text-white">

          {/* Small Heading */}
          <p
            className="mb-5 text-sm font-semibold uppercase tracking-[0.3em]"
            style={{ color: "#93c5fd" }}
          >
            Jamaat-E-Islami Hind
          </p>

          {/* Main Heading */}
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Jamaat-E-Islami Hind

            <span
              className="mt-3 block"
              style={{ color: "#93c5fd" }}
            >
              Maharashtra
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-7 text-gray-200 sm:text-lg">
            Welcome to the official website of Jamaat-E-Islami Hind,
            Maharashtra. Explore our organization, leadership, activities,
            media and publications.
          </p>

          {/* =========================
              CTA BUTTONS
          ========================== */}
<div className="mt-10 flex flex-col gap-4 sm:flex-row">

  {/* Explore Organization */}
  <Link
    to="/organization/history"
    className="inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-center text-sm font-bold text-white"
    style={{
      backgroundColor: "#063561",
      color: "#ffffff",
    }}
  >
    <span>Explore Organization</span>
    <span className="text-lg">→</span>
  </Link>

  {/* Contact Us */}
  <Link
    to="/contact"
    className="inline-flex items-center justify-center rounded-lg px-7 py-3.5 text-center text-sm font-bold text-white"
    style={{
      backgroundColor: "#063561",
      color: "#ffffff",
    }}
  >
    Contact Us
  </Link>

</div>

        </div>

      </div>


      {/* =========================
          PREVIOUS BUTTON
      ========================== */}

      <button
        type="button"
        onClick={() =>
          setCurrentSlide(
            currentSlide === 0
              ? images.length - 1
              : currentSlide - 1
          )
        }
        className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 md:block"
        style={{ color: "#ffffff" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#ffffff";
          e.currentTarget.style.color = "#063561";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor =
            "rgba(255,255,255,0.20)";
          e.currentTarget.style.color = "#ffffff";
        }}
        aria-label="Previous slide"
      >
        ←
      </button>


      {/* =========================
          NEXT BUTTON
      ========================== */}

      <button
        type="button"
        onClick={() =>
          setCurrentSlide(
            (currentSlide + 1) % images.length
          )
        }
        className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 md:block"
        style={{ color: "#ffffff" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#ffffff";
          e.currentTarget.style.color = "#063561";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor =
            "rgba(255,255,255,0.20)";
          e.currentTarget.style.color = "#ffffff";
        }}
        aria-label="Next slide"
      >
        →
      </button>


      {/* =========================
          DOTS
      ========================== */}

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">

        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Slide ${index + 1}`}
            className={`h-3 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? "w-8"
                : "w-3 bg-white/70 hover:bg-white"
            }`}
            style={
              currentSlide === index
                ? { backgroundColor: "#60a5fa" }
                : undefined
            }
          />
        ))}

      </div>

    </section>
  );
};

export default Hero;