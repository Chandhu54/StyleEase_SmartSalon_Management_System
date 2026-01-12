import React, { useState, useEffect, useRef } from "react";
import { FiSearch, FiPlay } from "react-icons/fi";

// Background assets
import homepageImage from "../../videos/homepage.jpg";
import bgVideo1 from "../../videos/intro.mp4";
import bgVideo2 from "../../videos/video2.mp4";

function Banner() {
  const videos = [bgVideo1, bgVideo2];

  const videoRef1 = useRef(null);
  const videoRef2 = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState(1);
  const [showImage, setShowImage] = useState(true);

  /* ========= PRELOAD VIDEOS ========= */
  useEffect(() => {
    videos.forEach((src) => {
      const v = document.createElement("video");
      v.src = src;
      v.preload = "auto";
    });
  }, []);

  /* ========= HIDE IMAGE ON VIDEO READY ========= */
  useEffect(() => {
    const firstVideo = videoRef1.current;
    if (!firstVideo) return;

    firstVideo.oncanplay = () => {
      setTimeout(() => setShowImage(false), 300);
    };
  }, []);

  /* ========= SWITCH VIDEOS ========= */
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % videos.length;
      const nextVideo =
        activeVideo === 1 ? videoRef2.current : videoRef1.current;

      nextVideo.src = videos[nextIndex];
      nextVideo.load();

      nextVideo.oncanplay = () => {
        nextVideo.play();
        setActiveVideo(activeVideo === 1 ? 2 : 1);
        setCurrentIndex(nextIndex);
      };
    }, 15000);

    return () => clearInterval(interval);
  }, [currentIndex, activeVideo]);

  return (
    <section className="banner">
      {/* FALLBACK IMAGE */}
      {showImage && (
        <img src={homepageImage} alt="Salon" className="media-layer" />
      )}

      {/* VIDEO 1 */}
      <video
        ref={videoRef1}
        src={videos[0]}
        autoPlay
        muted
        loop
        playsInline
        className={`media-layer ${
          activeVideo === 1 ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* VIDEO 2 */}
      <video
        ref={videoRef2}
        muted
        loop
        playsInline
        className={`media-layer ${
          activeVideo === 2 ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* OVERLAY */}
      <div className="overlay" />

      {/* CONTENT */}
      <div className="content">
        <p className="tagline">STYLE • CARE • CONFIDENCE</p>

        <h1>
          STYLEEASE SALON
          <br />
          <span>Look Good. Feel Great.</span>
        </h1>

        <p className="desc">
          Premium hair, beauty & grooming services by expert stylists. Book
          appointments effortlessly.
        </p>

        <div className="actions">
          <button className="primary-btn">
            <FiPlay /> Book Appointment
          </button>

          <button className="secondary-btn">
            <FiSearch /> View Services
          </button>
        </div>
      </div>
    </section>
  );
}

export default Banner;
