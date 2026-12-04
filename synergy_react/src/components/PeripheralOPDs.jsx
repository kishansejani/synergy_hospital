import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/clinical-excellence.jpg";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Peripheral_OPDs/api_peripheral_opds`;

const PeripheralOPDs = () => {
  const [projects, setProjects] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setProjects(data.data);
        }
      })
      .catch((err) => console.error("API Error:", err));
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
  }, [currentImageIndex, projects]);

  const goToNext = () => {
    setCurrentImageIndex((prev) =>
      prev === projects.length - 1 ? 0 : prev + 1
    );
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary-teal: #14A2A3;
          --primary-blue: #1f06ff;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #0a0a0a;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }
.page-header__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background: linear-gradient(90deg, #064972, #064972, #064972);
  color: #ffffff;
}

.page-header__bottom h3 {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  color: #ffffff;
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
  color: #ffffff;
}

.thm-breadcrumb li a {
  color: #ffffff;
  text-decoration: none;
}

        body::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(circle at 20% 50%, rgba(20,162,163,.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(31,6,255,.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(20,162,163,.10) 0%, transparent 40%);
          animation: gradientShift 15s ease infinite;
          pointer-events: none;
        }

        @keyframes gradientShift {
          0%,100% { opacity: 1; transform: scale(1);}
          50% { opacity: .8; transform: scale(1.1);}
        }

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

        

        .peripheral-opds-section {
          padding: 100px 20px;
          position: relative;
          max-width: 1400px;
          margin: 0 auto;
          background: #fff;
          z-index: 1;
        }

        .container-opds {
          max-width: 1400px;
          margin: 0 auto;
        }

        .section-intro {
          text-align: center;
          margin-bottom: 70px;
          animation: fadeSlideDown 1s ease;
        }

        .section-intro h2 {
          font-size:42px;
          font-weight: 800;
          background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
          letter-spacing: -2px;
          position: relative;
          filter: drop-shadow(0 0 30px rgba(20,162,163,.3));
        }

        .section-intro h2::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-teal), var(--primary-blue));
          border-radius: 2px;
          box-shadow: 0 0 20px var(--primary-teal);
        }

        .section-intro p {
          font-size: 20px;
          color: rgba(0, 0, 0, 0.7);
          max-width: 800px;
          margin: 20px auto 0;
          line-height: 1.6;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 30px;
          animation: fadeSlideUp 1s ease 0.4s backwards;
        }

         .project-card {
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          cursor: pointer;
          background: rgba(255,255,255,0.02);
          backdrop-filter: blur(10px);
          border: 2px solid var(--primary-teal);
          transition: .6s;
        }


        .project-card__img {
          width: 100%;
         
          overflow: hidden;
        }

        .project-card__img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .8s;
        }

        .project-card:hover img {
          transform: scale(1.15);
        }

        .project-card:hover {
          transform: translateY(-12px) scale(1.02);
          border-color: var(--primary-teal);
          box-shadow: 0 30px 60px rgba(20,162,163,.3);
        }

        .popup-container {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.95);
          backdrop-filter: blur(20px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .popup-content {
          display: flex;
          justify-content: center;
          align-items: center;
          max-width: 100%;
          max-height: 100vh;
          position: relative;
        }

        .popup-content img {
          max-width: 85%;
          max-height: 85vh;
          border-radius: 14px;
          box-shadow: 0 0 40px rgba(255,255,255,0.1);
          animation: zoomIn .4s ease;
          object-fit: contain;
        }

        @keyframes zoomIn {
          from { transform: scale(.7); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .close-popup {
          position: fixed;
          top: 25px;
          right: 25px;
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          z-index: 99999;
          transition: .3s;
          border: none;
        }

        .close-popup:hover {
          transform: scale(1.1) rotate(90deg);
        }

        .close-popup svg {
          width: 28px;
          height: 28px;
          stroke: white;
          stroke-width: 2.2;
        }

        .nav-button {
          position: fixed;
          top: 50%;
          transform: translateY(-50%);
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.3s;
          z-index: 99999;
          font-size: 32px;
          color: white;
          font-weight: bold;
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
          z-index: 99999;
        }

        .image-info {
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
          z-index: 99999;
        }

        .image-info-title {
          color: #fff;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .image-info-category {
          color: var(--primary-teal);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media(max-width: 1024px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        @media(max-width: 768px) {
          .section-intro h2 { font-size: 42px; }
          .projects-grid { 
            grid-template-columns: 1fr;
            gap: 20px; 
          }
          .nav-button { width: 50px; height: 50px; font-size: 24px; }
          .nav-button.prev { left: 15px; }
          .nav-button.next { right: 15px; }
          .close-popup { top: 15px; right: 15px; width: 45px; height: 45px; }
          .image-counter { bottom: 15px; font-size: 14px; padding: 10px 20px; }
          .image-info { bottom: 60px; padding: 12px 30px; }
          .popup-content img { max-width: 95%; max-height: 80vh; }
        }
      `}</style>

      <Header />
      
 
<section className="page-header mt-5">
  <div
    className="page-header__bg"
    style={{ backgroundImage: `url(${headerImg})` }}
  ></div>
</section>

<section className="containeraa">
  <div className="page-header__bottom">
    <h3>Peripheral OPDs</h3>
    <ul className="thm-breadcrumb list-unstyled">
      <li>
        <a href="/">Home / Peripheral OPDs</a>
      </li>
    </ul>
  </div>
</section>


      <section className="peripheral-opds-section">
        <div className="container-opds">
          <div className="section-intro">
            <h2>Peripheral OPDs</h2>
            <p>
              We provide comprehensive healthcare services through our network of peripheral OPDs.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((item, index) => (
              <div
                className="project-card"
                key={item.id}
                onClick={() => setCurrentImageIndex(index)}
              >
                <div className="project-card__img">
                  <img src={item.image_url} alt={item.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {currentImageIndex !== null && (
        <div
          className="popup-container"
          onClick={() => setCurrentImageIndex(null)}
        >
          <button 
            className="close-popup" 
            onClick={() => setCurrentImageIndex(null)}
          >
            <svg viewBox="0 0 24 24">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          <button
            className="nav-button prev"
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
          >
            ‹
          </button>

          <button
            className="nav-button next"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
          >
            ›
          </button>

          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={projects[currentImageIndex].image_url}
              alt={projects[currentImageIndex].title}
            />
          </div>

        

          <div className="image-counter">
            {currentImageIndex + 1} / {projects.length}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default PeripheralOPDs;