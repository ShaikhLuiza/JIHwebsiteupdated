import React from "react";
import "./Videos.css";

import PageHero from "../../components/PageHero/PageHero";
import heroImage from "../../assets/home/hero.png";

interface Video {
  id: number;
  title: string;
  thumbnail: string;
  videoUrl: string;
}
const videos: Video[] = [
  {
    id: 1,
    title: "Jamaat-e-Islami Hind Maharashtra",
    thumbnail: "https://img.youtube.com/vi/X8z3vKCdAc4/maxresdefault.jpg",
    videoUrl: "https://youtu.be/X8z3vKCdAc4?si=YczHg5eQy9D6A_HD",
  },
  {
    id: 2,
    title: "Faith-Based Peace Initiative",
    thumbnail: "https://img.youtube.com/vi/m63qrnpvQtk/maxresdefault.jpg",
    videoUrl: "https://youtu.be/m63qrnpvQtk?si=aRXfgv-4LXSxL0aS",
  },
  {
    id: 3,
    title: "Community Development Activities",
    thumbnail: "https://img.youtube.com/vi/dCDS7c4wrKE/maxresdefault.jpg",
    videoUrl: "https://youtu.be/dCDS7c4wrKE?si=jF3mJW6DYM9VA9xX",
  },
  {
    id: 4,
    title: "Social and Educational Initiatives",
    thumbnail: "https://img.youtube.com/vi/DhH38iXN2S8/maxresdefault.jpg",
    videoUrl: "https://youtu.be/DhH38iXN2S8?si=uD5LFlblckGdyTsf",
  },
  {
    id: 5,
    title: "JIH Maharashtra Activities",
    thumbnail: "https://img.youtube.com/vi/KFtQB5S-LHo/maxresdefault.jpg",
    videoUrl: "https://youtu.be/KFtQB5S-LHo?si=WdCTrlgiB6jagKBa",
  },
  {
    id: 6,
    title: "Public Awareness Programme",
    thumbnail: "https://img.youtube.com/vi/jplW4o7rjUE/maxresdefault.jpg",
    videoUrl: "https://youtu.be/jplW4o7rjUE?si=D79zepRShJrpOjzu",
  },
];
const Videos: React.FC = () => {
  return (
    <div className="videos-page">

      {/* =========================
          PAGE HERO
      ========================== */}

      <PageHero
        image={heroImage}
        
        title="Videos"
        alt="Jamaat-e-Islami Hind Maharashtra"
        breadcrumb="Home / Videos"
      />


      {/* =========================
          VIDEO CONTENT
      ========================== */}

      <main className="videos-main">

        <div className="videos-container">

          {/* =========================
              INTRO
          ========================== */}

          


          {/* =========================
              VIDEO GRID
          ========================== */}

          <div className="videos-grid">

            {videos.map((video) => (

              <article
                className="video-card"
                key={video.id}
              >

                {/* Video Thumbnail */}

                <a
                  href={video.videoUrl}
                  className="video-thumbnail"
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <img
                    src={video.thumbnail}
                    alt={video.title}
                  />

                  <span className="video-play">

                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M8 5.14v13.72c0 .78.85 1.26 1.52.86l10.4-6.86a1 1 0 0 0 0-1.72L9.52 4.28C8.85 3.88 8 4.36 8 5.14Z" />
                    </svg>

                  </span>

                </a>


                {/* Video Content */}

                <div className="video-content">

                  <h2>
                    {video.title}
                  </h2>

                  <a
                    href={video.videoUrl}
                    className="watch-video"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Watch Video
                    <span>→</span>
                  </a>

                </div>

              </article>

            ))}

          </div>

        </div>

      </main>

    </div>
  );
};

export default Videos;