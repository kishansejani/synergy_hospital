import { useState, useEffect } from "react";
import axios from "axios";
import headerImg from "../assets/images/banners/ig2.jpg";
import Footer from "./Footer";
import Header from "./Header";

const API_URL_IMAGES = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Eventgallery/api_gallery_images`;
const API_URL_CATEGORIES = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Eventcategory/api_gallery_categories`;

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentImageIndex, setCurrentImageIndex] = useState(null);
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    Promise.all([
      axios.get(API_URL_IMAGES),
      axios.get(API_URL_CATEGORIES)
    ])
      .then(([imagesRes, categoriesRes]) => {
        if (imagesRes.data.status === "success") {
          setImages(imagesRes.data.data);
        }
        if (categoriesRes.data.status === "success") {
          setCategories(categoriesRes.data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  const filteredImages = activeFilter === "all"
    ? images
    : images.filter((img) => img.category === activeFilter);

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
  }, [currentImageIndex, filteredImages]);

  const goToNext = () => {
    setCurrentImageIndex((prev) => 
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? filteredImages.length - 1 : prev - 1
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

/* ---------------------------------------------------------
   Animated Background
------------------------------------------------------------*/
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

/* ---------------------------------------------------------
   Section Layout
------------------------------------------------------------*/
.gallery-section {
  padding: 100px 20px;
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  background: #fff;
  z-index: 1;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

/* ---------------------------------------------------------
   Header
------------------------------------------------------------*/
.gallery-header {
  text-align: center;
  margin-bottom: 70px;
  animation: fadeSlideDown 1s ease;
}

.gallery-header h2 {
  font-size: 44px;
  font-weight: 900;
  background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  letter-spacing: -2px;
  position: relative;
  filter: drop-shadow(0 0 30px rgba(20,162,163,.3));
}

.gallery-header h2::after {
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

.gallery-header p {
  font-size: 20px;
  color: rgba(0, 0, 0, 0.7);
  max-width: 800px;
  margin: 20px auto 0;
  line-height: 1.6;
}

/* ---------------------------------------------------------
   Filter Buttons
------------------------------------------------------------*/
.filter-container {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 60px;
  flex-wrap: wrap;
  animation: fadeSlideUp 1s ease 0.2s backwards;
}

.filter-btn {
  padding: 16px 40px;
  background : #217994ff;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 50px;
  cursor: pointer;
  font-size: 16px;
  color: rgba(255, 255, 255, 1);
  font-weight: 600;
  transition: .4s;
  position: relative;
  overflow: hidden;
}

.filter-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(20,162,163,.3), transparent);
  transition: .5s;
}

.filter-btn:hover::before {
  left: 100%;
}

.filter-btn:hover {
  border-color: var(--primary-teal);
  transform: translateY(-3px);
  color: #fff;
  box-shadow: 0 10px 40px rgba(20,162,163,.3);
}

.filter-btn.active {
 background: linear-gradient(25deg, var(--primary-teal), var(--primary-blue));
  color: white;
  border: none;
  box-shadow: 0 10px 40px rgba(20,162,163,.4);
}

/* ---------------------------------------------------------
   Gallery Grid
------------------------------------------------------------*/
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  animation: fadeSlideUp 1s ease 0.4s backwards;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  cursor: pointer;
  background: rgba(255,255,255,0.02);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.05);
  transition: .6s;
}

.gallery-item img {
  width: 100%;
  height: 320px;
  object-fit: cover;
  transition: transform .8s;
}

.gallery-item:hover img {
  transform: scale(1.15);
}

.gallery-item:hover {
  transform: translateY(-12px) scale(1.02);
  border-color: var(--primary-teal);
  box-shadow: 0 30px 60px rgba(20,162,163,.3);
}

/* ---------------------------------------------------------
   Image Overlay
------------------------------------------------------------*/
.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,.9), rgba(0,0,0,.4), transparent);
  padding: 30px;
  opacity: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  transition: .5s;
}

.gallery-item:hover .image-overlay {
  opacity: 1;
}

.image-name {
  font-size: 22px;
  font-weight: 700;
  color: white;
}

.image-category {
  font-size: 14px;
  letter-spacing: 1px;
  color: rgba(255,255,255,.7);
  margin-top: 5px;
  text-transform: capitalize;
}

.zoom-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 75px;
  height: 75px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(-50%, -50%) scale(0);
  transition: .35s cubic-bezier(.68,-0.55,.265,1.55);
  box-shadow: 0 0 25px rgba(20,162,163,.5), 0 0 25px rgba(31,6,255,.4);
  opacity: 0;
}

.zoom-icon svg {
  width: 36px;
  height: 36px;
  stroke: white;
  stroke-width: 2.2;
}

.gallery-item:hover .zoom-icon {
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
}

/* ---------------------------------------------------------
   Full Screen Popup with Navigation
------------------------------------------------------------*/
.popup-container {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.95);
  backdrop-filter: blur(20px);
  display: flex !important;
  justify-content: center;
  align-items: center;
  z-index: 9999999;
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
  margin-top: 120px;
  border-radius: 14px;
  box-shadow: 0 0 40px rgba(255,255,255,0.1);
  animation: zoomIn .4s ease;
  object-fit: contain;
}

@keyframes zoomIn {
  from { transform: scale(.7); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* Close Button */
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
  z-index: 99999999;
  transition: .3s;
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

/* Navigation Buttons */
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
  z-index: 99999999;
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

/* Image Counter */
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
  z-index: 99999999;
}

/* Image Info */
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
  z-index: 99999999;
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

.loading-spinner {
  text-align: center;
  padding: 60px;
  font-size: 20px;
  color: rgba(255,255,255,0.7);
}

.no-images {
  text-align: center;
  padding: 60px;
  font-size: 18px;
  color: rgba(255,255,255,0.6);
}

@keyframes fadeSlideDown {
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

  @media(max-width:768px){
  .gallery-header h2 { font-size: 32px; letter-spacing: -1px; }
  .gallery-header p { font-size: 16px; margin-top: 10px; }
  .filter-container { gap: 10px; margin-bottom: 30px; }
  .filter-btn { padding: 10px 20px; font-size: 14px; }
  .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
  .nav-button { width: 50px; height: 50px; }
  .nav-button.prev { left: 15px; }
  .nav-button.next { right: 15px; }
  .close-popup { top: 15px; right: 15px; width: 45px; height: 45px; }
  .image-counter { bottom: 15px; font-size: 14px; padding: 10px 20px; }
  .image-info { bottom: 60px; padding: 12px 30px; }
  .popup-content img { max-width: 95%; max-height: 80vh; }
  .page-header { height: 260px !important; }
  .page-header__bg { top: 70px !important; }
  .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
  .page-header__bottom h3 { font-size: 24px; }
  .thm-breadcrumb li { font-size: 14px; }
}
      `}</style>

      <Header/>
      <section className="page-header mt-5">
        <style>{`
          .page-header {
            position: relative;
            display: block;
            overflow: hidden;
            z-index: 1;
            height: 480px;
          }
          .page-header__bg {
            position: absolute;
            top: 115px;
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
          <h3>Event Gallery</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li><a href="/">Home / Event Gallery</a></li>
          </ul>
        </div>
      </section>
      
      <section className="gallery-section">
        <div className="containerwee">
          <div className="gallery-header">
            <h2>Synergy Homecare Gallery</h2>
            <p>Experience excellence through our comprehensive healthcare services showcased in stunning detail</p>
          </div>

          {loading ? (
            <div className="loading-spinner">Loading gallery...</div>
          ) : (
            <>
              <div className="filter-container">
                <button
                  className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  All Services
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    className={`filter-btn ${activeFilter === cat.cat_name_lower ? 'active' : ''}`}
                    onClick={() => setActiveFilter(cat.cat_name_lower)}
                  >
                    {cat.cat_name}
                  </button>
                ))}
              </div>

              {filteredImages.length === 0 ? (
                <div className="no-images">No images found</div>
              ) : (
                <div className="gallery-grid">
                  {filteredImages.map((img, index) => (
                    <div
                      key={img.id}
                      className="gallery-item"
                      data-category={img.category}
                      onClick={() => setCurrentImageIndex(index)}
                    >
                      <img src={img.image_url} alt={img.name} />
                      <div className="image-overlay">
                        <div className="image-name">{img.name}</div>
                        <div className="image-category">{img.category_name}</div>
                        <div className="zoom-icon">
                          <svg viewBox="0 0 24 24">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {currentImageIndex !== null && (
        <div className="popup-container" onClick={() => setCurrentImageIndex(null)}>
          <div className="close-popup" onClick={() => setCurrentImageIndex(null)}>
            <svg viewBox="0 0 24 24">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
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

          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={filteredImages[currentImageIndex].image_url} 
              alt={filteredImages[currentImageIndex].name}
            />
          </div>

          <div className="image-info">
            <div className="image-info-title">{filteredImages[currentImageIndex].name}</div>
            <div className="image-info-category">{filteredImages[currentImageIndex].category_name}</div>
          </div>

          <div className="image-counter">
            {currentImageIndex + 1} / {filteredImages.length}
          </div>
        </div>
      )}
      <Footer/>
    </>
  );
}