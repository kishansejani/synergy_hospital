import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/TPA/api_tpas`;

const Tpa = () => {
  const [tpaImages, setTpaImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const sliderRef = useRef(null);

  useEffect(() => {
     
    axios.get(API_URL)
      .then(res => {
        if(res.data.status === "success"){
          setTpaImages(res.data.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
 
    if (tpaImages.length === 0) return;

    const slider = sliderRef.current;
    let scrollSpeed = 1;

    const autoScroll = () => {
      if (slider) {
        slider.scrollLeft += scrollSpeed;
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
          slider.scrollLeft = 0;
        }
      }
    };

    const interval = setInterval(autoScroll, 20);
    return () => clearInterval(interval);
  }, [tpaImages]);

  return (
    <section className="tpa-one">
      <style>{`
        .tpa-one {
          position: relative;
          display: block;
          max-width: 1400px;
          margin: 0 auto;
          
          background: linear-gradient(135deg, #ffffff, #eef5ff);
          overflow: hidden;
        }

        .containerzaq {
          max-width: 1400px;
          margin: 40px auto;
        }

        .tpa-one::before,
        .tpa-one::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          opacity: 0.15;
        }
       .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          font-size: 18px;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }

        .tpa-one::before {
          top: -120px;
          left: -120px;
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, #0d6efd, transparent);
        }

        .tpa-one::after {
          bottom: -150px;
          right: -150px;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, #00c6ff, transparent);
        }

        .section-title-box {
          text-align: center;
          margin-bottom: 50px;
        }
.section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .section-title-tagline {
          font-size: 16px;
          font-weight: 600;
          color: #14A2A3;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }

        .section-title-heading {
          font-size: 42px;
          font-weight: 800;
          color: #111;
          margin-bottom: 15px;
        }

        .section-title-heading .highlight {
          background: linear-gradient(90deg, #14A2A3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .section-title-underline {
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #14A2A3, #1f06ff);
          margin: 0 auto;
          border-radius: 2px;
        }

        .tpa-one__carousel {
          display: flex;
          gap: 20px;
          padding-top:10px;
          overflow-x: auto;
          scroll-behavior: smooth;
          padding-bottom: 10px;
          white-space: nowrap;
        }

        .tpa-one__carousel::-webkit-scrollbar {
          display: none;
        }

        .tpa-one__single {
          min-width: 160px;
          flex-shrink: 0;
        }

        .tpa-one__card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(8px);
          border-radius: 16px;
          padding: 30px;
          transition: all 0.4s ease;
          box-shadow: 0 6px 20px rgba(0,0,0,0.06);
          border: 1px solid rgba(20, 162, 163, 0.1);
        }

        .tpa-one__card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
          border-color: rgba(20, 162, 163, 0.3);
        }

        .tpa-one__img {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 90px;
        }

        .tpa-one__img img {
          max-height: 100px;
          max-width: 100%;
          object-fit: contain;
          margin: 0 auto;
          transition: all 0.4s ease;
        }

        .tpa-one__card:hover .tpa-one__img img {
          transform: scale(0.95) rotate(-3deg);
        }

        .tpa-loading {
          text-align: center;
          padding: 60px 20px;
          font-size: 18px;
          color: #14A2A3;
        }

        .tpa-no-data {
          text-align: center;
          padding: 60px 20px;
          font-size: 18px;
          color: #999;
        }

        @media (max-width: 768px) {
          .tpa-one {
            padding: 40px 0;
          }

          .section-title-heading {
            font-size: 32px;
          }

          .tpa-one__single {
            min-width: 120px;
          }

          .tpa-one__card {
            padding: 20px;
          }

          .tpa-one__img {
            height: 70px;
          }

          .tpa-one__img img {
            max-height: 70px;
          }
        }
      `}</style>

      <div className="containerzaq">
        <div className="section-title-box">
          <h4 className="section-subtitless">Our Allied Partners</h4>
          <h2 className="section-title-heading">
            <span className="highlight">  </span>TPAs / Insurance
          </h2>
          <div className="section-title-underline"></div>
        </div>

        {loading ? (
          <div className="tpa-loading">Loading TPA Insurance partners...</div>
        ) : tpaImages.length > 0 ? (
          <div className="tpa-one__carousel" ref={sliderRef}>
             
            {[...tpaImages, ...tpaImages].map((tpa, index) => (
              <div className="tpa-one__single" key={`tpa-${index}`}>
                <div className="tpa-one__card">
                  <div className="tpa-one__img">
                    <img 
                      src={tpa.image_url} 
                      alt={tpa.name || `TPA ${index + 1}`}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="tpa-no-data">No TPA insurance partners available</div>
        )}
      </div>
    </section>
  );
};

export default Tpa;