import React, { useEffect, useRef, useState } from "react";

const BannerSlider = () => {
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);

  const API_URL =
    `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Slider/api_home_slider`;

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setSlides(
            data.data.map((slide) => ({
              id: slide.id,
              name: slide.name,
              url: slide.image_url,
            }))
          );
        }
      })
      .catch((err) => console.error("API ERROR:", err));
  }, []);

  useEffect(() => {
    if (slides.length > 0) {
      intervalRef.current = setInterval(() => {
        setIndex((prev) => (prev + 1) % slides.length);
      }, 4000);
    }
    return () => clearInterval(intervalRef.current);
  }, [slides]);

  if (!slides.length) {
    return (
      <div style={{ height: "100vh", textAlign: "center" }}>
        Loading Slider...
      </div>
    );
  }

  return (
    <>
      <style>{`
        .banner-slider {
          position: relative;
          height: 100vh;
          max-width: 1400px;
          margin: 0 auto;
          margin-bottom: 0px;
          overflow: hidden;
        }

        .slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }

        .slide.active {
          opacity: 1;
          z-index: 1;
        }

        .slider-dots {
          position: absolute;
          bottom: 25px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
        }

        .slider-dots span {
          width: 12px;
          height: 12px;
          background: #fff;
          margin: 0 6px;
          border-radius: 50%;
          display: inline-block;
          cursor: pointer;
          opacity: 0.5;
        }

        .slider-dots span.active {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .banner-slider { 
              height: 250px;
        margin-top: 160px;
        max-width: 100%;
          }
          .slider-dots { bottom: 15px; }
          .slider-dots span { width: 10px; height: 10px; margin: 0 5px; }
        }
      `}</style>

      <section className="banner-slider">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`slide ${i === index ? "active" : ""}`}
            style={{
              backgroundImage: `url(${slide.url})`,
            }}
          />
        ))}

        <div className="slider-dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={i === index ? "active" : ""}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </section>
    </>
  );8};

export default BannerSlider;
