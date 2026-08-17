import React from "react";
import { Link, useParams } from "react-router-dom";

import pressReleaseImage1 from "../../assets/Press-Release/Badlapur.jpeg";
import pressReleaseImage2 from "../../assets/Press-Release/madina.jpeg";
import pressReleaseImage3 from "../../assets/Press-Release/Press-Release-2-2.jpeg";
import pressReleaseImage4 from "../../assets/Press-Release/Untitled-1-1170x500.jpeg";
import pressReleaseImage5 from "../../assets/Press-Release/drugs.jpeg";

import { pressReleases } from "./PressReleases";
import PageHero from "../../components/PageHero/PageHero";

import "./PressReleaseDetails.css";

/* =========================================================
   HERO IMAGE MAP
========================================================= */

const heroImageMap: Record<number, string> = {
  1: pressReleaseImage1,
  2: pressReleaseImage2,
  3: pressReleaseImage3,
  4: pressReleaseImage4,
  5: pressReleaseImage2,
  6: pressReleaseImage5,
  7: pressReleaseImage1,
};


/* =========================================================
   PRESS RELEASE DETAILS
========================================================= */

const PressReleaseDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const releaseId = Number(id);

  const release = pressReleases.find(
    (item) => item.id === releaseId
  );


  /* =========================================================
     NOT FOUND
  ========================================================= */

  if (!release) {
    return (
      <div className="press-release-details-page">

        {/* HERO */}

        <PageHero
          title="Press Release"
         
        />


        {/* TEXT-ONLY BREADCRUMB */}

        <div className="press-details-breadcrumb">

          <div className="press-details-breadcrumb-inner">

            <Link to="/">
              Home
            </Link>

            <span>/</span>

            <Link to="/media/press-releases">
              Press Release
            </Link>

          </div>

        </div>


        {/* CONTENT */}

        <main className="press-details-content">

          <div className="press-details-article not-found-card">

            <h2>
              Press release not found.
            </h2>

            <Link
              to="/media/press-releases"
              className="back-link"
            >
              ← Back to Press Release
            </Link>

          </div>

        </main>

      </div>
    );
  }


  /* =========================================================
     DATA
  ========================================================= */

  const heroImage = heroImageMap[release.id];

  const articleImage = release.image;


  /* =========================================================
     PREVIOUS / NEXT
  ========================================================= */

  const currentIndex = pressReleases.findIndex(
    (item) => item.id === release.id
  );


  const previousRelease =
    currentIndex > 0
      ? pressReleases[currentIndex - 1]
      : null;


  const nextRelease =
    currentIndex < pressReleases.length - 1
      ? pressReleases[currentIndex + 1]
      : null;


  return (
    <div className="press-release-details-page">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <PageHero
        title="Press Release"
       
      />


      {/* =====================================================
          TEXT-ONLY BREADCRUMB
      ===================================================== */}

      <div className="press-details-breadcrumb">

        <div className="press-details-breadcrumb-inner">

          <Link to="/">
            Home
          </Link>

          <span>/</span>

          <Link to="/media/press-releases">
            Press Release
          </Link>

          <span>/</span>

          <span className="breadcrumb-current">
            {release.title}
          </span>

        </div>

      </div>


      {/* =====================================================
          ARTICLE CONTENT
      ===================================================== */}

      <main className="press-details-content">

        <article className="press-details-article">


          {/* =================================================
              ARTICLE META
          ================================================= */}

          <div className="press-article-meta">

            <div className="press-meta-date">
              AUGUST 21, 2024
            </div>


            <div className="press-meta-info-row">

              <div className="press-meta-left">

                <span className="press-meta-category">
                  In Press Release
                </span>

                <span className="press-meta-author">
                  By admin
                </span>

              </div>


              <div className="press-meta-right">

                <span className="press-meta-comments">
                  {release.comments || 0} Comments
                </span>

              </div>

            </div>

          </div>


          {/* =================================================
              ARTICLE IMAGE
          ================================================= */}

          {articleImage && (
            <div className="press-details-image-wrap">

              <img
                src={articleImage}
                alt={release.title}
              />

            </div>
          )}


          {/* =================================================
              ARTICLE BODY
          ================================================= */}

          <div className="press-details-body">

            {release.content &&
              release.content
                .split("\n\n")
                .map((paragraph, index) => (

                  <p key={`${release.id}-${index}`}>
                    {paragraph}
                  </p>

                ))}

          </div>


          {/* =================================================
              PREVIOUS / NEXT POSTS
          ================================================= */}

          <div className="press-details-post-nav">


            {/* PREVIOUS */}

            <div className="post-nav-item">

              {previousRelease && (

                <Link
                  to={`/media/press-releases/${previousRelease.id}`}
                >

                  <span className="nav-label">
                    PREV POST
                  </span>

                  <span className="nav-title">
                    {previousRelease.title}
                  </span>

                </Link>

              )}

            </div>


            {/* NEXT */}

            <div className="post-nav-item post-nav-next">

              {nextRelease && (

                <Link
                  to={`/media/press-releases/${nextRelease.id}`}
                >

                  <span className="nav-label">
                    NEXT POST
                  </span>

                  <span className="nav-title">
                    {nextRelease.title}
                  </span>

                </Link>

              )}

            </div>

          </div>


          {/* =================================================
              BACK LINK
          ================================================= */}

          <div className="press-details-back-link">

            <Link
              to="/media/press-releases"
              className="back-link"
            >
              ← Back to Press Release
            </Link>

          </div>


        </article>

      </main>

    </div>
  );
};


export default PressReleaseDetails;