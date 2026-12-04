import { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/video-gallery.jpg";

const API_URL_VIDEOS = `${import.meta.env.VITE_SITE_URL}/admin_panel/Videogallery/api_video_gallery`;
const API_URL_CATEGORIES = `${import.meta.env.VITE_SITE_URL}/admin_panel/Videogallery/api_video_categories`;

const VideoGallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentVideoIndex, setCurrentVideoIndex] = useState(null);
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

 
  const getEmbedUrl = (url) => {
    if (!url) return "";
    
    
    if (url.includes("/embed/")) {
      return url;
    }
    
    
    let videoId = "";
    
  
    if (url.includes("watch?v=")) {
      videoId = url.split("watch?v=")[1].split("&")[0];
    }
  
    else if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0];
    }
   
    else if (url.includes("/embed/")) {
      return url;
    }
    
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
    
    return url;  
  };

  useEffect(() => {
    Promise.all([
      axios.get(API_URL_VIDEOS),
      axios.get(API_URL_CATEGORIES)
    ])
      .then(([videosRes, categoriesRes]) => {
        console.log("Videos Response:", videosRes.data);
        console.log("Categories Response:", categoriesRes.data);
        
        if (videosRes.data.status === "success") {
          setVideos(videosRes.data.data);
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

  const filteredVideos =
    activeFilter === "all"
      ? videos
      : videos.filter((v) => v.category === activeFilter);

  useEffect(() => {
    document.body.style.overflow = currentVideoIndex !== null ? "hidden" : "auto";
  }, [currentVideoIndex]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (currentVideoIndex === null) return;
      
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "Escape") setCurrentVideoIndex(null);
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentVideoIndex, filteredVideos]);

  const goToNext = () => {
    setCurrentVideoIndex((prev) => 
      prev === filteredVideos.length - 1 ? 0 : prev + 1
    );
  };

  const goToPrevious = () => {
    setCurrentVideoIndex((prev) => 
      prev === 0 ? filteredVideos.length - 1 : prev - 1
    );
  };

  return (
    <>
      <Header />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --primary-teal: #14A2A3;
          --primary-blue: #1f06ff;
        }

        body {
          font-family: 'Inter', sans-serif;
          background: #0a0a0a;
          min-height: 100vh;
          overflow-x: hidden;
          max-width: 1400px;
          margin: 0 auto;
        }

        body::before {
          content: '';
          position: fixed;
          inset: 0;
          background:
            radial-gradient(circle at 20% 50%, rgba(20,162,163,0.15), transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(31,6,255,0.15), transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(20,162,163,0.1), transparent 40%);
          animation: gradientShift 15s ease infinite;
          pointer-events: none;
        }

        @keyframes gradientShift {
          0%,100% { opacity:1; transform:scale(1); }
          50% { opacity:.8; transform:scale(1.1); }
        }

        .gallery-section { 
          padding: 80px 20px; 
          position: relative; 
          z-index: 1; 
          background: #fff;
          max-width: 1400px;
          margin: 0 auto; 
        }
        .container { max-width: 1600px; margin: auto; }
        .gallery-header { text-align: center; margin-bottom: 40px; }

        .gallery-header h2 {
          font-size: 44px;
          font-weight: 900;
          background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .filter-container { text-align: center; margin-bottom: 40px; }
        .filter-btn {
          padding: 12px 30px;
          margin: 5px;
          border-radius: 40px;
          background : #217994ff;
         border: none;
          color: #fff;
          cursor: pointer;
          transition: .3s;
        }
        .filter-btn.active
       {
           background: linear-gradient(25deg, var(--primary-teal), var(--primary-blue));
           border:none;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 25px;
        }

        .gallery-item {
          position:relative;
          border-radius:10px;
          background:rgba(12, 7, 7, 0.05);
          border:1px solid rgba(5, 5, 5, 0.87);
          overflow:hidden;
          cursor:pointer;
          transition:.3s;
        }

        .gallery-item:hover { transform:translateY(-8px); }

        .thumb {
          width:100%;
          height:250px;
          object-fit:cover;
        }

        .play-btn {
          position:absolute;
          top:50%; left:50%;
          transform:translate(-50%,-50%);
          width:65px; height:65px;
          background:rgba(0,0,0,0.6);
          border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          transition:.3s;
        }
        .play-btn svg { fill:#fff; width:35px; }

        .gallery-item:hover .play-btn {
          background:var(--primary-teal);
          transform:translate(-50%,-50%) scale(1.1);
        }

        .video-title {
          position:absolute;
          bottom:0;
          width:100%;
          padding:15px;
          text-align:center;
          color:#fff;
          font-size:18px;
          font-weight:600;
          background:linear-gradient(to top,rgba(0,0,0,.7),transparent);
          opacity:0;
          transform:translateY(20px);
          transition:.35s;
        }

        .gallery-item:hover .video-title {
          opacity:1;
          transform:translateY(0);
        }

        .popup-container {
          position:fixed;
          inset:0;
          display:flex;
          justify-content:center;
          align-items:center;
          background:rgba(0,0,0,0.95);
          backdrop-filter:blur(10px);
          z-index:9999;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .popup-content {
          position: relative;
          width: 90%;
          max-width: 1200px;
          aspect-ratio: 16/9;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .popup-content iframe {
          width: 100%;
          height: 100%;
          border-radius:15px;
          border:3px solid var(--primary-teal);
          animation: zoomIn 0.4s ease;
        }

        @keyframes zoomIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .close-popup {
          position:fixed;
          top:25px; right:25px;
          width:55px; height:55px;
          background:linear-gradient(135deg,var(--primary-teal),var(--primary-blue));
          border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          cursor:pointer;
          z-index: 10001;
          transition: 0.3s;
        }

        .close-popup:hover {
          transform: scale(1.1) rotate(90deg);
        }

        .close-popup svg { 
          stroke:#fff; 
          width:28px; 
          height:28px; 
          stroke-width: 2.5;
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

        .video-counter {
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

        .video-info {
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
          max-width: 80%;
        }

        .video-info-title {
          color: #fff;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .video-info-category {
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

        .no-videos {
          text-align: center;
          padding: 60px;
          font-size: 18px;
          color: rgba(255,255,255,0.6);
        }

        @media(max-width:992px){
          .gallery-grid { grid-template-columns:repeat(2,1fr); }
          .nav-button { width: 50px; height: 50px; }
          .nav-button.prev { left: 15px; }
          .nav-button.next { right: 15px; }
          .popup-content { width: 95%; }
        }
        @media(max-width:600px){
          .gallery-grid { grid-template-columns:repeat(1,1fr); }
          .close-popup { top: 15px; right: 15px; width: 45px; height: 45px; }
          .video-counter { bottom: 15px; font-size: 14px; padding: 10px 20px; }
          .video-info { bottom: 60px; padding: 12px 30px; max-width: 90%; }
          .video-info-title { font-size: 16px; }
          .filter-btn { padding: 10px 20px; font-size: 14px; }
          .page-header { height: 260px !important; }
          .page-header__bg { background-position: center !important; }
          .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
          .page-header__bottom h3 { font-size: 24px; }
          .thm-breadcrumb li { font-size: 14px; }
        }
      `}</style>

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
  inset: 0;  
  background-repeat: no-repeat;
  background-size: cover;           
  background-position: top center; 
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
          <h3>Video Gallery</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li><a href="/">Home / Video Gallery</a></li>
          </ul>
        </div>
      </section>
           
      <section className="gallery-section">
        <div className="containerqqq">
          <div className="gallery-header">
            <h2>Video Gallery</h2>
          </div>

          {loading ? (
            <div className="loading-spinner">Loading videos...</div>
          ) : (
            <>
              <div className="filter-container">
                <button
                  className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
                  onClick={() => setActiveFilter("all")}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    className={`filter-btn ${activeFilter === cat.cat_name ? "active" : ""}`}
                    onClick={() => setActiveFilter(cat.cat_name)}
                  >
                    {cat.cat_name}
                  </button>
                ))}
              </div>

              {filteredVideos.length === 0 ? (
                <div className="no-videos">No videos found</div>
              ) : (
                <div className="gallery-grid">
                  {filteredVideos.map((video, index) => (
                    <div
                      key={video.id}
                      className="gallery-item"
                      onClick={() => setCurrentVideoIndex(index)}
                    >
                      <img 
                        src={video.thumbnail_url || video.thumb_url} 
                        className="thumb" 
                        alt={video.title}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x250?text=No+Image';
                        }}
                      />
                      <div className="play-btn">
                        <svg viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <div className="video-title">{video.title}</div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {currentVideoIndex !== null && filteredVideos[currentVideoIndex] && (
        <div className="popup-container" onClick={() => setCurrentVideoIndex(null)}>
          <div className="close-popup" onClick={() => setCurrentVideoIndex(null)}>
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

          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <iframe
              key={currentVideoIndex}
              src={getEmbedUrl(filteredVideos[currentVideoIndex].video_url) + "?autoplay=1"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={filteredVideos[currentVideoIndex].title}
            />
          </div>

          <div className="video-info">
            <div className="video-info-title">{filteredVideos[currentVideoIndex].title}</div>
            {filteredVideos[currentVideoIndex].category && (
              <div className="video-info-category">{filteredVideos[currentVideoIndex].category}</div>
            )}
          </div>

          <div className="video-counter">
            {currentVideoIndex + 1} / {filteredVideos.length}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default VideoGallery;