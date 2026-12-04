import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/certificates.jpg";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/Certification/api_certifications`;

const Certificates = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
 
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.status === "success") {
          setCertificates(res.data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    document.body.style.overflow = currentImageIndex !== null ? "hidden" : "auto";
  }, [currentImageIndex]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (currentImageIndex === null) return;
      
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "Escape") setCurrentImageIndex(null);
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentImageIndex, certificates]);

  const goToNext = () => {
    setCurrentImageIndex((prev) => 
      prev === certificates.length - 1 ? 0 : prev + 1
    );
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? certificates.length - 1 : prev - 1
    );
  };

  return (
    <>
      <Header />
      <section className="page-header mt-5">
        <style>{`
          .page-header {
            position: relative;
            display: block;
            overflow: hidden;
            z-index: 1;
            height: 440px;
          }
          .page-header__bg {
            position: absolute;
            top: 100px;
            left: 0;
            right: 0;
            bottom: 0;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center;
            z-index: -1;
          }

          .page-header__bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 0;
            background: linear-gradient(90deg, #064972, #064972, #064972);
            color: #ffffffff;  
            padding-left: 20px;
            padding-right: 20px;
          }

          .page-header__bottom h3 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
            color: var(--careon-black);
          }

          .thm-breadcrumb {
            padding: 0;
            margin: 0;
            list-style: none;
          }

          .thm-breadcrumb li {
            display: inline-block;
            font-size: 18px;
            font-weight: 600;
            color: var(--careon-black);
          }

          .thm-breadcrumb li a {
            font-weight: 600;
            color: var(--careon-black);
          }
        `}</style>
       
        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        ></div>
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Certificates</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li><a href="/">Home / Certificates</a></li>
          </ul>
        </div>
      </section>

      <style>{`
        .certificates-section {
          padding: 80px 20px;
          max-width: 1400px;
          margin: 0 auto;
          font-family: 'Inter', sans-serif;
        }

        .certificates-title {
          font-size: 42px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 50px;
          background: linear-gradient(90deg, #14A2A3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
 
      
.certificates-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  justify-items: center;
}

 
.certificates-grid > .certificate-item:nth-child(-n+3) img {
  height: 400px;
  width: 100%;
  object-fit: cover;
}

 
.certificates-grid > .certificate-item:nth-child(n+4) img {
  height: 250px;  
  width: 100%;    
  object-fit: cover;
  justify-items: center;
  
}

 
.certificates-grid > .certificate-item:nth-child(n+4) {
  justify-self: center;
}

   
        .certificate-item {
          position: relative;
          overflow: hidden;
          border-radius: 15px;
          cursor: pointer;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .certificate-item img {
          width: 100%;
          height: 400px;
          object-fit: cover;
          display: block;
        }

        .certificate-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          padding: 20px 15px;
          color: white;
          font-size: 16px;
          font-weight: 600;
          text-align: center;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .certificate-item:hover {
          transform: scale(1.05);
          box-shadow: 0 12px 25px rgba(0,0,0,0.25);
        }

        .certificate-item:hover .certificate-overlay {
          opacity: 1;
        }

        .lightbox {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.95);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          animation: fadeInLightbox 0.3s ease-in-out;
        }

        .lightbox-content {
          position: relative;
          width: 90%;
          height: 90%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lightbox img {
          max-width: 85%;
          max-height: 85%;
          border-radius: 15px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.5);
          animation: popIn 0.3s ease-in-out;
          object-fit: contain;
        }

        .lightbox-close {
          position: fixed;
          top: 25px;
          right: 25px;
          width: 55px;
          height: 55px;
          background: linear-gradient(135deg, #14A2A3, #1f06ff);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10001;
          transition: 0.3s;
        }

        .lightbox-close:hover {
          transform: scale(1.1) rotate(90deg);
        }

        .lightbox-close svg {
          width: 28px;
          height: 28px;
          stroke: white;
          stroke-width: 2.5;
        }

        .nav-button {
          position: fixed;
          top: 50%;
          transform: translateY(-50%);
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #14A2A3, #1f06ff);
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.3s;
          z-index: 10001;
        }

        .nav-button:hover {
          transform: translateY(-50%) scale(1.15);
          box-shadow: 0 0 30px rgba(20,162,163,0.6);
        }

        .nav-button.prev {
          left: 30px;
        }

        .nav-button.next {
          right: 30px;
        }

        .nav-button svg {
          width: 28px;
          height: 28px;
        }

        .image-counter {
          position: fixed;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 12px 30px;
          border-radius: 50px;
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          z-index: 10001;
        }

        .certificate-name {
          position: fixed;
          bottom: 80px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 15px 40px;
          border-radius: 16px;
          text-align: center;
          z-index: 10001;
          color: #fff;
          font-size: 18px;
          font-weight: 700;
          max-width: 80%;
        }

        .loading-spinner {
          text-align: center;
          padding: 60px;
          font-size: 20px;
          color: #14A2A3;
        }

        .no-certificates {
          text-align: center;
          padding: 60px;
          font-size: 18px;
          color: #666;
        }

        @keyframes fadeInLightbox {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes popIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }

        @media(max-width:768px){
          .certificates-grid {
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 15px;
          }
          
          .certificate-item img {
            height: 300px;
          }
          
          .nav-button { width: 50px; height: 50px; }
          .nav-button.prev { left: 15px; }
          .nav-button.next { right: 15px; }
          .lightbox-close { top: 15px; right: 15px; width: 45px; height: 45px; }
          .image-counter { bottom: 15px; font-size: 14px; padding: 10px 20px; }
          .certificate-name { bottom: 60px; padding: 12px 30px; max-width: 90%; font-size: 16px; }
          .lightbox img { max-width: 95%; max-height: 80%; }
          .page-header { height: 260px !important; }
          .page-header__bg { top: 70px !important; }
          .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
          .page-header__bottom h3 { font-size: 24px; }
          .thm-breadcrumb li { font-size: 14px; }
        }
      `}</style>

      <section className="certificates-section">
        <h2 className="certificates-title">Certificates</h2>

        {loading ? (
          <div className="loading-spinner">Loading certificates...</div>
        ) : certificates.length === 0 ? (
          <div className="no-certificates">No certificates found</div>
        ) : (
          <div className="certificates-grid">
            {certificates.map((cert, index) => (
              <div 
                key={cert.id}
                className="certificate-item"
                onClick={() => setCurrentImageIndex(index)}
              >
                <img 
                  src={cert.image_url} 
                  alt={cert.name} 
                />
                <div className="certificate-overlay">
                  {cert.name}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {currentImageIndex !== null && (
        <div className="lightbox" onClick={() => setCurrentImageIndex(null)}>
          <div className="lightbox-close" onClick={() => setCurrentImageIndex(null)}>
            <svg viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </div>

          <div 
            className="nav-button prev" 
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div 
            className="nav-button next" 
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={certificates[currentImageIndex].image_url} 
              alt={certificates[currentImageIndex].name} 
            />
          </div>

          <div className="certificate-name">
            {certificates[currentImageIndex].name}
          </div>

          <div className="image-counter">
            {currentImageIndex + 1} / {certificates.length}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Certificates;