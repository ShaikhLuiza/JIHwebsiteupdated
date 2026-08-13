
import React from "react";
import "./Videos.css";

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
    thumbnail: "/assets/videos/video-1.jpg",
    videoUrl: "#",
  },
  {
    id: 2,
    title: "Faith-Based Peace Initiative",
    thumbnail: "/assets/videos/video-2.jpg",
    videoUrl: "#",
  },
  {
    id: 3,
    title: "Community Development Activities",
    thumbnail: "/assets/videos/video-3.jpg",
    videoUrl: "#",
  },
  {
    id: 4,
    title: "Social and Educational Initiatives",
    thumbnail: "/assets/videos/video-4.jpg",
    videoUrl: "#",
  },
  {
    id: 5,
    title: "JIH Maharashtra Activities",
    thumbnail: "/assets/videos/video-5.jpg",
    videoUrl: "#",
  },
  {
    id: 6,
    title: "Public Awareness Programme",
    thumbnail: "/assets/videos/video-6.jpg",
    videoUrl: "#",
  },
];

const Videos: React.FC = () => {
  return (
    <main className="videos-page">
      <div className="videos-container">
        <div className="videos-grid">
          {videos.map((video) => (
            <article className="video-card" key={video.id}>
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

              <div className="video-content">
                <h2>{video.title}</h2>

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
  );
};

export default Videos;
