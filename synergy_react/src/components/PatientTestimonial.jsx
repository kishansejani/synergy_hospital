import React, { useEffect, useState } from "react";
import axios from "axios";
import Footer from "./Footer";
import Header from "./Header";
import headerImg from "../assets/images/package/testimonial.jpg";

const VIDEO_API = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Videotestimonial/api_video_testimonials`;
const TEXT_API = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Texttestimonial/api_text_testimonials`;

export default function Testimonial() {
    const [videoTestimonials, setVideoTestimonials] = useState([]);
    const [textTestimonials, setTextTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("all");
    const [currentTextIndex, setCurrentTextIndex] = useState(0);

    useEffect(() => {
        
        Promise.all([
            axios.get(VIDEO_API),
            axios.get(TEXT_API)
        ])
        .then(([videoRes, textRes]) => {
            if (videoRes.data.status === "success") {
                setVideoTestimonials(videoRes.data.data);
            }
            if (textRes.data.status === "success") {
                setTextTestimonials(textRes.data.data);
            }
            setLoading(false);
        })
        .catch((err) => {
            console.error("API Error:", err);
            setLoading(false);
        });
    }, []);

    useEffect(() => {
        const popup = document.getElementById("popupVideo");
        const popupPlayer = document.getElementById("popupPlayer");

        const handleItemClick = (e) => {
            const item = e.currentTarget;
          const videoUrl = item.dataset.video;

if (videoUrl) {
    let embedUrl = videoUrl;

    // agar normal youtube link hai
    if (videoUrl.includes("watch?v=")) {
        const videoId = videoUrl.split("watch?v=")[1].split("&")[0];
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
    }

    // agar youtu.be short link hai
    if (videoUrl.includes("youtu.be/")) {
        const videoId = videoUrl.split("youtu.be/")[1];
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
    }

    popupPlayer.src = embedUrl + "?autoplay=1";
    popup.classList.add("active");
    document.body.style.overflow = "hidden";
}

        };

        const closePopup = () => {
            popup.classList.remove("active");
            popupPlayer.src = "";
            document.body.style.overflow = "auto";
        };

        document.querySelectorAll(".gallery-item").forEach((item) => {
            item.addEventListener("click", handleItemClick);
        });

        const closeBtn = document.querySelector(".close-popup");
        if (closeBtn) closeBtn.onclick = closePopup;
        if (popup) popup.onclick = closePopup;

        return () => {
            document.querySelectorAll(".gallery-item").forEach((item) => {
                item.removeEventListener("click", handleItemClick);
            });
        };
    }, [videoTestimonials, textTestimonials, activeFilter]);

    const handleFilterClick = (filter) => {
        setActiveFilter(filter);
    };

    const goToNext = () => {
        setCurrentTextIndex((prev) => 
            prev === textTestimonials.length - 1 ? 0 : prev + 1
        );
    };

    const goToPrevious = () => {
        setCurrentTextIndex((prev) => 
            prev === 0 ? textTestimonials.length - 1 : prev - 1
        );
    };

    const getFilteredItems = () => {
        if (activeFilter === "all") {
            return videoTestimonials;
        } else if (activeFilter === "video Testimonials") {
            return videoTestimonials;
        } else if (activeFilter === "Text Testimonials") {
            return [];
        }
        return videoTestimonials;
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
                        height: 460px;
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
                    <h3>Patient Testimonials</h3>
                    <ul className="thm-breadcrumb list-unstyled">
                        <li><a href="/">Home / Patient Testimonials</a></li>
                    </ul>
                </div>
            </section>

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
                    max-width: 1400px;
                    margin: 0 auto;
                    overflow-x: hidden;
                }

                body::before {
                    content: '';
                    position: fixed;
                    top: 0; left: 0;
                    width: 100%; height: 100%;
                    background:
                    radial-gradient(circle at 20% 50%, rgba(20,162,163,0.15) 0%, transparent 50%),
                    radial-gradient(circle at 80% 80%, rgba(31,6,255,0.15) 0%, transparent 50%),
                    radial-gradient(circle at 40% 20%, rgba(20,162,163,0.1) 0%, transparent 40%);
                    animation: gradientShift 15s ease infinite;
                    pointer-events: none;
                    z-index:-1;
                }

                @keyframes gradientShift {
                    0%,100% { opacity: 1; transform: scale(1); }
                    50% { opacity: .8; transform: scale(1.1); }
                }

                .gallery-section { 
                    padding: 80px 20px; 
                    position: relative; 
                    z-index: 1; 
                    background: #fff;
                    max-width: 1400px;
                    margin: 0 auto; 
                }
                
                .container { max-width: 1600px; margin: 0 auto; }
                .gallery-header { text-align: center; margin-bottom: 40px; }

                .gallery-header h2 {
                    font-size: 44px;
                    font-weight: 900;
                    background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .filter-container {
                    text-align: center;
                    margin-bottom: 40px;
                }

                .filter-btn {
                    padding: 12px 30px;
                    margin: 5px;
                    border-radius: 40px;
                    font-size: 16px;
                     background : #217994ff;
                    border: 1px solid rgba(255,255,255,0.15);
                    color: #fff;
                    cursor: pointer;
                    transition: .3s;
                }

                .filter-btn.active
                {
                    background: linear-gradient(25deg, var(--primary-teal), var(--primary-blue));
                    border-color: transparent;
                }

                .gallery-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 25px;
                }

                .gallery-item {
                    position: relative;
                    overflow: hidden;
                    border-radius: 20px;
                    cursor: pointer;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(0, 0, 0, 1);
                    transition: .3s;
                }

                .gallery-item:hover { transform: translateY(-8px); }

                img.thumb {
                    width: 100%;
                    height: 250px;
                    object-fit: cover;
                }

                .play-btn {
                    position: absolute;
                    top: 50%; left: 50%;
                    transform: translate(-50%, -50%);
                    width: 65px; height: 65px;
                    background: rgba(0,0,0,0.6);
                    border-radius: 50%;
                    display: flex; 
                    justify-content: center; 
                    align-items: center;
                    transition: .3s;
                }

                .play-btn svg {
                    width: 35px;
                    height: 35px;
                    fill: #fff;
                }

                .gallery-item:hover .play-btn {
                    background: var(--primary-teal);
                    transform: translate(-50%, -50%) scale(1.1);
                }

                .video-title {
                    position: absolute;
                    bottom: 0;
                    width: 100%;
                    padding: 15px;
                    text-align: center;
                    font-size: 18px;
                    color: #fff;
                    background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
                    opacity: 0;
                    transform: translateY(20px);
                    transition: 0.35s ease;
                    font-weight: 600;
                    
                }

                .gallery-item:hover .video-title {
                    opacity: 1;
                    transform: translateY(0);
                }

                .popup-container {
                    display: none;
                    position: fixed;
                    z-index: 9999;
                    top: 0; left: 0;
                    width: 100%; height: 100%;
                    background: rgba(0,0,0,0.95);
                    backdrop-filter: blur(10px);
                    justify-content: center;
                    align-items: center;
                    padding: 40px;
                }

                .popup-container.active { display: flex; }

                .popup-content iframe {
                    width: 90vw;
                    height: 80vh;
                    border-radius: 15px;
                    border: 3px solid var(--primary-teal);
                }

                .close-popup {
                    position: fixed;
                    top: 25px;
                    right: 25px;
                    width: 55px;
                    height: 55px;
                    background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
                    border-radius: 50%;
                    display: flex; 
                    justify-content: center; 
                    align-items: center;
                    cursor: pointer;
                    z-index: 99999;
                }

                .close-popup svg { width: 28px; height: 28px; stroke: #fff; }

                .testimonial-section {
                    padding: 60px 0;
                    background: #f7f7f7;
                }

                .testimonial-container {
                    width: 85%;
                    margin: auto;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                }

                .testimonial-card {
                    background: #fff;
                    border: 1px solid #e0e0e0;
                    padding: 35px 40px;
                    border-radius: 6px;
                    display: grid;
                    grid-template-columns: 320px 1fr;
                    align-items: center;
                    gap: 30px;
                    position: relative;
                }

                .t-left img {
                    width: 100%;
                    height: 320px;
                    object-fit: cover;
                    border-radius: 6px;
                    border: 4px solid #0fb0a0;
                }

                .t-right .t-name {
                    font-size: 30px;
                    font-weight: 700;
                    color: #0072ae;
                    margin-bottom: 6px;
                }

                .t-right .t-role {
                    font-size: 18px;
                    color: #004c93;
                    margin-bottom: 20px;
                    font-weight: 600;
                }

                .t-right .t-desc {
                    font-size: 17px;
                    line-height: 1.7;
                    color: #333;
                }

                .nav-arrow {
                    width: 45px;
                    height: 45px;
                    background: #10b7a5;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 3px;
                    color: #fff;
                    font-size: 28px;
                    cursor: pointer;
                    transition: 0.3s;
                }

                .nav-arrow:hover {
                    background: #008f7d;
                }

                .left-arrow {
                    position: absolute;
                    left: -60px;
                }

                .right-arrow {
                    position: absolute;
                    right: -60px;
                }

                .loading-spinner {
                    text-align: center;
                    padding: 60px;
                    font-size: 20px;
                    color: var(--primary-teal);
                }

                .no-testimonials {
                    text-align: center;
                    padding: 60px;
                    font-size: 18px;
                    color: #666;
                }

                @media (max-width: 992px) {
                    .gallery-grid { grid-template-columns: repeat(2, 1fr); }
                }

                @media (max-width: 900px) {
                    .testimonial-card {
                        grid-template-columns: 1fr;
                        text-align: center;
                    }

                    .left-arrow,
                    .right-arrow {
                        display: none;
                    }

                    .t-left img {
                        width: 80%;
                        margin: 0 auto;
                    }
                }

                @media (max-width: 768px) {
                    .page-header { height: 260px !important; }
                    .page-header__bg { top: 70px !important; }
                    .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
                    .page-header__bottom h3 { font-size: 24px; }
                    .thm-breadcrumb li { font-size: 14px; }
                    .filter-btn { padding: 10px 20px; font-size: 14px; }
                    .gallery-section { padding: 40px 15px; }
                }

                @media (max-width: 600px) {
                    .gallery-grid { grid-template-columns: repeat(1, 1fr); }
                }
            `}</style>

            {loading ? (
                <div className="loading-spinner">Loading testimonials...</div>
            ) : (
                <>
                    <section className="gallery-section">
                        <div className="containerqqqa">
                            <div className="filter-container">
                                <button 
                                    className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
                                    onClick={() => handleFilterClick("all")}
                                >
                                    All
                                </button>
                                <button 
                                    className={`filter-btn ${activeFilter === "video Testimonials" ? "active" : ""}`}
                                    onClick={() => handleFilterClick("video Testimonials")}
                                >
                                    Video Testimonials
                                </button>
                                <button 
                                    className={`filter-btn ${activeFilter === "Text Testimonials" ? "active" : ""}`}
                                    onClick={() => handleFilterClick("Text Testimonials")}
                                >
                                    Text Testimonials
                                </button>
                            </div>

                            {activeFilter !== "Text Testimonials" && (
                                <div className="gallery-grid">
                                    {getFilteredItems().length === 0 ? (
                                        <div className="no-testimonials">No video testimonials found</div>
                                    ) : (
                                        getFilteredItems().map((video) => (
                                            <div 
                                                key={video.id}
                                                className="gallery-item"
                                                data-category="video Testimonials"
                                                data-video={video.video_url}
                                            >
                                                <img className="thumb" src={video.image_url} alt={video.patient_name} />
                                                <div className="play-btn">
                                                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                                </div>
                                                <div className="video-title">{video.patient_name}</div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    </section>

                    {activeFilter === "Text Testimonials" && textTestimonials.length > 0 && (
                        <section className="testimonial-section">
                            <div className="testimonial-container">
                                <div className="nav-arrow left-arrow" onClick={goToPrevious}>
                                    <i>&lsaquo;</i>
                                </div>

                                <div className="testimonial-card">
                                    <div className="t-left">
                                        <img 
                                            className="thumb" 
                                            src={textTestimonials[currentTextIndex].image_url} 
                                            alt={textTestimonials[currentTextIndex].patient_name}
                                        />
                                    </div>

                                    <div className="t-right">
                                        <h3 className="t-name">{textTestimonials[currentTextIndex].patient_name}</h3>
                                        <h4 className="t-role">- {textTestimonials[currentTextIndex].treatment}</h4>
                                        <p className="t-desc">{textTestimonials[currentTextIndex].description}</p>
                                    </div>
                                </div>

                                <div className="nav-arrow right-arrow" onClick={goToNext}>
                                    <i>&rsaquo;</i>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeFilter === "all" && textTestimonials.length > 0 && (
                        <section className="testimonial-section">
                            <div className="testimonial-container">
                                <div className="nav-arrow left-arrow" onClick={goToPrevious}>
                                    <i>&lsaquo;</i>
                                </div>

                                <div className="testimonial-card">
                                    <div className="t-left">
                                        <img 
                                            className="thumb" 
                                            src={textTestimonials[currentTextIndex].image_url} 
                                            alt={textTestimonials[currentTextIndex].patient_name}
                                        />
                                    </div>

                                    <div className="t-right">
                                        <h3 className="t-name">{textTestimonials[currentTextIndex].patient_name}</h3>
                                        <h4 className="t-role">- {textTestimonials[currentTextIndex].treatment}</h4>
                                        <p className="t-desc">{textTestimonials[currentTextIndex].description}</p>
                                    </div>
                                </div>

                                <div className="nav-arrow right-arrow" onClick={goToNext}>
                                    <i>&rsaquo;</i>
                                </div>
                            </div>
                        </section>
                    )}
                </>
            )}

            <div id="popupVideo" className="popup-container">
                <div className="close-popup">
                    <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" /></svg>
                </div>

                <div className="popup-content">
                    <iframe id="popupPlayer" src="" frameBorder="0"
                        allow="autoplay; fullscreen" allowFullScreen />
                </div>
            </div>
            <Footer />
        </>
    );
}