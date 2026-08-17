import React, { useState } from "react";
import "./MediaCoverage.css";

import PageHero from "../../components/PageHero/PageHero";

import heroImage from "../../assets/home/hero.png";

import coverage1 from "../../assets/MediaCoverage/cover1.jpeg";
import coverage2 from "../../assets/MediaCoverage/cover2.jpg";
import coverage3 from "../../assets/MediaCoverage/cover3.jpg";
import coverage4 from "../../assets/MediaCoverage/cover4.jpg";
import coverage5 from "../../assets/MediaCoverage/cover5.jpg";
import coverage6 from "../../assets/MediaCoverage/cover6.jpg";
import coverage7 from "../../assets/MediaCoverage/cover7.jpg";
import coverage8 from "../../assets/MediaCoverage/cover8.jpg";


/* =====================================================
   MEDIA COVERAGE IMAGES
===================================================== */

const mediaImages = [
  coverage1,
  coverage2,
  coverage3,
  coverage4,
  coverage5,
  coverage6,
  coverage7,
  coverage8,
];


const MediaCoverage: React.FC = () => {

  const [currentPage, setCurrentPage] = useState(1);

  const [selectedImage, setSelectedImage] =
    useState<number | null>(null);


  const imagesPerPage = 6;

  const totalPages = Math.ceil(
    mediaImages.length / imagesPerPage
  );

  const startIndex =
    (currentPage - 1) * imagesPerPage;

  const currentImages =
    mediaImages.slice(
      startIndex,
      startIndex + imagesPerPage
    );


  /* =====================================================
     OPEN IMAGE
  ===================================================== */

  const openImage = (index: number) => {
    setSelectedImage(index);
  };


  /* =====================================================
     CLOSE IMAGE
  ===================================================== */

  const closeImage = () => {
    setSelectedImage(null);
  };


  /* =====================================================
     NEXT IMAGE
  ===================================================== */

  const nextImage = () => {

    if (selectedImage === null) return;

    setSelectedImage(
      selectedImage === mediaImages.length - 1
        ? 0
        : selectedImage + 1
    );
  };


  /* =====================================================
     PREVIOUS IMAGE
  ===================================================== */

  const previousImage = () => {

    if (selectedImage === null) return;

    setSelectedImage(
      selectedImage === 0
        ? mediaImages.length - 1
        : selectedImage - 1
    );
  };


  /* =====================================================
     PAGE NAVIGATION
  ===================================================== */

  const goToPage = (page: number) => {

    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  const goToPreviousPage = () => {

    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };


  const goToNextPage = () => {

    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };


  return (
    <div className="media-coverage-page">


      {/* =================================================
          COMMON PAGE HERO
      ================================================= */}

      <PageHero
        image={heroImage}
        
        title="Media Coverage"
        breadcrumb="Home / Media Coverage"
        alt="Jamaat-e-Islami Hind Maharashtra"
      />


      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main className="media-coverage-main">

        <article className="media-coverage-card">

          <section className="media-coverage-section">


            {/* =================================================
                SECTION HEADING
            ================================================= */}

        

            {/* =================================================
                IMAGE GRID
            ================================================= */}

            <div className="media-coverage-grid">

              {currentImages.map((image, index) => {

                const actualIndex =
                  startIndex + index;

                return (

                  <button
                    type="button"
                    className="media-coverage-image-card"
                    key={actualIndex}
                    onClick={() =>
                      openImage(actualIndex)
                    }
                    aria-label={`Open media coverage image ${
                      actualIndex + 1
                    }`}
                  >

                    <img
                      src={image}
                      alt={`Media coverage ${
                        actualIndex + 1
                      }`}
                    />

                    <div className="image-overlay">

                      <span>
                        View Image
                      </span>

                    </div>

                  </button>

                );

              })}

            </div>


            {/* =================================================
                PAGINATION
            ================================================= */}

            {totalPages > 1 && (

              <div className="media-pagination">


                {/* PREVIOUS */}

                <button
                  type="button"
                  className="pagination-button"
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                >

                  <span>
                    ←
                  </span>

                  Previous

                </button>


                {/* PAGE NUMBERS */}

                <div className="pagination-pages">

                  {Array.from(
                    {
                      length: totalPages,
                    },
                    (_, index) => index + 1
                  ).map((page) => (

                    <button
                      type="button"
                      key={page}
                      onClick={() =>
                        goToPage(page)
                      }
                      className={`pagination-number ${
                        currentPage === page
                          ? "active"
                          : ""
                      }`}
                    >
                      {page}
                    </button>

                  ))}

                </div>


                {/* NEXT */}

                <button
                  type="button"
                  className="pagination-button"
                  onClick={goToNextPage}
                  disabled={
                    currentPage === totalPages
                  }
                >

                  Next

                  <span>
                    →
                  </span>

                </button>

              </div>

            )}

          </section>

        </article>

      </main>


      {/* =================================================
          IMAGE LIGHTBOX
      ================================================= */}

      {selectedImage !== null && (

        <div
          className="media-lightbox"
          onClick={closeImage}
        >


          {/* CLOSE */}

          <button
            type="button"
            className="lightbox-close"
            onClick={closeImage}
            aria-label="Close image"
          >
            ×
          </button>


          {/* PREVIOUS */}

          <button
            type="button"
            className="lightbox-arrow lightbox-prev"
            onClick={(event) => {

              event.stopPropagation();

              previousImage();

            }}
            aria-label="Previous image"
          >
            ←
          </button>


          {/* IMAGE */}

          <div
            className="lightbox-image-container"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <img
              src={mediaImages[selectedImage]}
              alt={`Media coverage ${
                selectedImage + 1
              }`}
              className="lightbox-image"
            />

            <p className="lightbox-counter">
              {selectedImage + 1} /{" "}
              {mediaImages.length}
            </p>

          </div>


          {/* NEXT */}

          <button
            type="button"
            className="lightbox-arrow lightbox-next"
            onClick={(event) => {

              event.stopPropagation();

              nextImage();

            }}
            aria-label="Next image"
          >
            →
          </button>

        </div>

      )}

    </div>
  );
};


export default MediaCoverage;