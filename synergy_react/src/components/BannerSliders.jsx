import React, { useEffect, useRef, useState } from "react";
 
import img2 from "../assets/backgrounds/IMG_0139.JPG";
import img3 from "../assets/backgrounds/IMG_0140.JPG"; 
import img4 from "../assets/backgrounds/IMG_0149.JPG"; 
import img6 from "../assets/backgrounds/IMG_0164.JPG";

const BannerSliders = () => {
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);
 

  const slides = [
  
 
  { url: img2 },
  { url: img3 },
    
    { url: img4 },
    
     { url: img6 },
  ];

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(intervalRef.current);
  }, []);

  const startAutoSlide = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
  };

  const goToSlide = (i) => {
    setIndex(i);
    startAutoSlide();
  };

  return (
    <>
      <style>{`
 
.video-slide {
  position: relative;
  overflow: hidden;
}
.video-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -2;
}
.youtube-video {
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.banner-slider {
  position: relative;
  width: 100%;
  max-width:1400px;
  margin:0 auto;
  height: 100vh;
  overflow: hidden;
  padding-top: 130px !important;
}
.slider-container {
  width: 100%;

  height: 100%;
}
.slide {
  width: 100%;
   
  height: 100vh;
  position: absolute;
  top: 0 !important;
  left: 0;
  opacity: 0;
  transform: scale(1.05);
  background-size: cover;
  background-position: center;
  transition: opacity 1s ease, transform 1.5s ease;
}
.slide:not(.video-slide)::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  filter: brightness(0.6) blur(2px);
  z-index: -1;
}
.slide.active {
  opacity: 1;
  transform: scale(1);
  z-index: 2;
}
.slide-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  z-index: -1;
}
.slider-dots {
  position: absolute;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
}
.slider-dots span {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: 0.4s;
}
.slider-dots span.active {
  background: #00e5ff;
  transform: scale(1.5);
}

      `}</style>

      <section className="banner-slider">
        <div className="slider-containerss">

          {slides.map((slide, i) => (
            <div
              key={i}
              className={`slide ${i === index ? "active" : ""} ${
                slide.type === "video" ? "video-slide" : ""
              }`}
              style={ slide.type !== "video" ? { backgroundImage: `url(${slide.url})` } : {} }
            >
              {slide.type === "video" && (
                <>
                  <div className="video-wrapper">
                    <iframe
                      className="youtube-video"
                      src={slide.url}
                      allow="autoplay; fullscreen;"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="slide-overlay"></div>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="slider-dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={i === index ? "active" : ""}
              onClick={() => goToSlide(i)}
            ></span>
          ))}
        </div>
      </section>
    </>
  );
};

export default BannerSliders;
