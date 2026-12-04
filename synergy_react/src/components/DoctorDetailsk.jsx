import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import AppointmentForm from "./AppointmentForm";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Doctor/api_doctor_detail`;
const API_URL_VIDEOS = `${import.meta.env.VITE_SITE_URL}/admin_panel/Videogallery/api_video_gallery`;

const DoctorDetailsk = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('biography');
  const [opdImages, setOpdImages] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [doctorVideos, setDoctorVideos] = useState([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(null);

 
  const getEmbedUrl = (url) => {
    if (!url) return "";
    if (url.includes("/embed/")) return url;
    
    let videoId = "";
    if (url.includes("watch?v=")) {
      videoId = url.split("watch?v=")[1].split("&")[0];
    } else if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0];
    }
    
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  useEffect(() => {
    if (id) {
      
      axios.get(`${API_URL}/${id}`)
        .then(res => {
          if (res.data.status === "success") {
            setDoctor(res.data.data);
            setOpdImages(res.data.data.opd_images || []);
          } else {
            navigate('/');
          }
          setLoading(false);
        })
        .catch(err => {
          console.error("API Error:", err);
          setLoading(false);
          navigate('/');
        });

 
      axios.get(API_URL_VIDEOS)
        .then(res => {
          if (res.data.status === "success") {
            
            const filteredVideos = res.data.data.filter(video => 
              video.doctor_id && video.doctor_id === parseInt(id)
            );
            setDoctorVideos(filteredVideos);
          }
        })
        .catch(err => {
          console.error("Videos API Error:", err);
        });
    }
  }, [id, navigate]);

  if (loading) {
    return (
      <>
        <Header />
        <div style={{ 
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#fff',
        }}>
          <div style={{ fontSize: '24px', color: '#38bdf8' }}>Loading...</div>
        </div>
        <Footer />
      </>
    );
  }

  if (!doctor) {
    return null;
  }

  return (
    <div style={{ overflowX: "hidden", width: "100%" }}>
      <Header />
      
      <div style={{ 
        minHeight: '100vh',
        background: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');
          
          .doctor-details-page * {
            font-family: 'Poppins', sans-serif;
          }
          
          .fade-in-right p, .fade-in-right ol li, .fade-in-right ul li
          {
                  font-family: "Poppins", sans-serif !important;
    font-size: 14px !important;
    line-height: 25px !important;
    letter-spacing: 0.5px !important;
    word-spacing: 2px;
    color: #222;
          }
          .doc-profile p strong
          {
              color: rgb(22, 111, 161);
          }

    .doc-profile button.tab-button
    {
        font-weight:normal !important;
        color: #fff;
    text-shadow: 0.5px 0px #fff;
    }
          .particles {
            position: absolute;
            width:100%;
            height: 100%;
            top: 0;
            left: 0;
            z-index: 0;
          }

          .particle {
            position: absolute;
            border-radius: 50%;
            background: rgba(14, 165, 233, 0.3);
            animation: float-particle 20s infinite ease-in-out;
          }

          .particle:nth-child(1) { width: 80px; height: 80px; top: 10%; left: 10%; animation-delay: 0s; }
          .particle:nth-child(2) { width: 60px; height: 60px; top: 60%; left: 80%; animation-delay: 2s; }
          .particle:nth-child(3) { width: 100px; height: 100px; top: 80%; left: 20%; animation-delay: 4s; }
          .particle:nth-child(4) { width: 70px; height: 70px; top: 30%; left: 70%; animation-delay: 6s; }

          @keyframes float-particle {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
            50% { transform: translate(50px, 50px) scale(1.2); opacity: 0.6; }
          }
          
          .glass-card-premium {
            background: linear-gradient(135deg, #53D1A2, #0B7CB2, #064972);
            backdrop-filter: blur(30px);
            
            // box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
          }

          .glass-card-light {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          
          .gradient-text-premium {
            background: linear-gradient(135deg, #38bdf8 0%, #0ea5e9 50%, #3b82f6 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .glow-effect {
            box-shadow: 0 0 30px rgba(14, 165, 233, 0.4), 0 0 60px rgba(14, 165, 233, 0.2);
          }
          
          .hover-lift-premium {
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: pointer;
          }
          
          .hover-lift-premium:hover {
            transform: translateY(-12px) scale(1.02);
            box-shadow: 0 30px 80px rgba(14, 165, 233, 0.3);
          }
          
          .floating-slow {
            animation: float-slow 8s ease-in-out infinite;
          }
          
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-25px) rotate(2deg); }
          }
          
          .shimmer-premium {
            position: relative;
            overflow: hidden;
          }
          
          .shimmer-premium::before {
            content: '';
            position: absolute;
            top: 0;
            left: -150%;
            width: 150%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.3), transparent);
            animation: shimmer-move 4s infinite;
          }
          
          @keyframes shimmer-move {
            100% { left: 150%; }
          }
 
          .pulse-glow {
            animation: pulse-glow-effect 3s ease-in-out infinite;
          }

          @keyframes pulse-glow-effect {
            0%, 100% { box-shadow: 0 0 20px rgba(14, 165, 233, 0.3); }
            50% { box-shadow: 0 0 40px rgba(14, 165, 233, 0.6), 0 0 60px rgba(59, 130, 246, 0.4); }
          }

          .fade-in-left { animation: fadeInLeft 1s ease-out forwards;  }
          .fade-in-right { animation: fadeInRight 1s ease-out forwards; }
          .fade-in-up { animation: fadeInUp 1s ease-out forwards; }
          .scale-in-premium { animation: scaleInPremium 0.6s ease-out forwards; }

          @keyframes fadeInLeft {
            from { opacity: 0; transform: translateX(-60px); }
            to { opacity: 1; transform: translateX(0); }
          }

          @keyframes fadeInRight {
            from { opacity: 0; transform: translateX(60px); }
            to { opacity: 1; transform: translateX(0); }
          }

          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes scaleInPremium {
            from { opacity: 0; transform: scale(0.5) rotate(-10deg); }
            to { opacity: 1; transform: scale(1) rotate(0deg); }
          }

          .icon-rotate-premium:hover {
            transform: rotate(360deg) scale(1.1);
          }

          .tab-button {
            transition: all 0.3s ease;
            cursor: pointer;
          }

          .tab-button:hover {
            transform: translateY(-2px);
          }

          .tab-button.active {
            background: linear-gradient(135deg, #0ea5e9, #3b82f6);
            color: white;
          }

          .video-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 20px;
            margin-top: 20px;
          }

          .video-card {
            position: relative;
            border-radius: 16px;
            overflow: hidden;
            background: rgba(30, 41, 59, 0.6);
            border: 1px solid rgba(148, 163, 184, 0.2);
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .video-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(14, 165, 233, 0.3);
          }

          .video-thumbnail {
            width: 100%;
            height: 180px;
            object-fit: cover;
          }

          .video-play-btn {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 60px;
            height: 60px;
            background: rgba(0, 0, 0, 0.7);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
          }

          .video-card:hover .video-play-btn {
            background: #0ea5e9;
            transform: translate(-50%, -50%) scale(1.1);
          }

          .video-info {
            padding: 16px;
          }

          .video-title {
            color: #e0f2fe;
            font-size: 16px;
            font-weight: 600;
            margin: 0;
          }

          .popup-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.95);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
          }

          .popup-video-container {
            position: relative;
            width: 90%;
            max-width: 1200px;
            aspect-ratio: 16/9;
          }

          .popup-video-container iframe {
            width: 100%;
            height: 100%;
            border-radius: 16px;
            border: 3px solid #0ea5e9;
          }

          .close-video-btn {
            position: fixed;
            top: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #0ea5e9, #3b82f6);
            border: none;
            border-radius: 50%;
            color: white;
            font-size: 24px;
            cursor: pointer;
            z-index: 10001;
            transition: all 0.3s ease;
          }

          .close-video-btn:hover {
            transform: scale(1.1) rotate(90deg);
          }

          @media (max-width: 991px) {
            .responsive-grid { 
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
            .fade-in-left { margin-top: 60px !important; }
            .floating-slow img { width: 100% !important; height: auto !important; max-width: 425px; margin: 0 auto; }
            .fade-in-right { padding-top: 0 !important; }
          }

          @media (max-width: 768px) {
            .responsive-text { font-size: 32px !important; }
            .video-grid { grid-template-columns: 1fr; }
            .doctor-details-wrapper { padding: 40px 15px 20px !important; }
            .fade-in-left { margin-top: 100px !important; }
          }
        `}</style>
 
        <div className="doctor-details-wrapper" style={{ maxWidth: '1400px', margin: '0 auto', paddingTop: '10px', padding: '60px 24px 20px', position: 'relative', zIndex: 1 }}>
          
          <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '420px 1fr', gap: '80px', alignItems: 'flex-start', marginTop: '40px', marginBottom: '20px' }}>

            <div className="fade-in-left" style={{ position: 'relative', marginTop: '120px', alignSelf: 'flex-start' }}>

              <div className="floating-slow pulse-glow" style={{ position: 'relative', borderRadius: '32px', overflow: 'hidden' }}>
                <img 
                  src={doctor.image_url} 
                  alt={doctor.name}
                  style={{ width: '100%', maxWidth: '425px', height: 'auto', minHeight: '400px', objectFit: 'cover', objectPosition: 'top', display: 'block', filter: 'brightness(0.9) contrast(1.1)' }}
                />
                
                <div style={{ position: 'absolute', inset: '0', background: 'linear-gradient(to top, rgba(15, 23, 42, 0.9), transparent 50%)' }}></div>

                <div style={{ position: 'absolute', bottom: '40px', left: '40px', display: 'flex', gap: '16px' }}>
                  {[
                    { icon: 'facebook-f', url: doctor.facebook_url, label: 'Facebook' },
                    { icon: 'instagram', url: doctor.instagram_url, label: 'Instagram' },
                    { icon: 'twitter', url: doctor.twitter_url, label: 'Twitter' },
                    { icon: 'linkedin-in', url: doctor.linkedin_url, label: 'LinkedIn' },
                  ].filter((s) => s.url && s.url.trim() !== '').map(({ icon, url, label }, i) => (
                    <a
                      key={icon}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="glass-card-light hover-lift-premium"
                      style={{ width: '56px', height: '56px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#38bdf8', textDecoration: 'none', fontSize: '20px', animationDelay: `${0.8 + i * 0.1}s` }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, #0ea5e9, #3b82f6)';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                        e.currentTarget.style.color = '#38bdf8';
                      }}
                    >
                      <i className={`fab fa-${icon}`}></i>
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass-card-premium fade-in-up" style={{ borderRadius: '20px', padding: '30px', textAlign: 'center', marginTop: '30px', animationDelay: '0.3s' }}>
                <div style={{ width: '60px', height: '60px', margin: '0 auto 20px', borderRadius: '16px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)' }}>
                  <i className="fas fa-clock" style={{ fontSize: '26px', color: '#166fa1' }}></i>
                </div>

                <h4 style={{ fontSize: '20px', fontWeight: '700', color: '#e0f2fe', marginBottom: '12px' }}>
                  Working Hours
                </h4>

                <p style={{ color: '#cbd5e1', lineHeight: '1.6', whiteSpace: 'pre-line', margin: '0', fontSize: '14px' }}>
                  {/* Schedule 1 is always shown above Schedule 2 */}
                  {[doctor.consulting_days1, doctor.consulting_days2]
                    .map((s) => (s || '').trim())
                    .filter(Boolean)
                    .join('\n') || 'Not specified'}
                </p>
              </div>

              {opdImages && opdImages.length > 0 && (
                <div className="glass-card-premium fade-in-up" style={{ borderRadius: '20px', padding: '30px', marginTop: '30px',  animationDelay: '0.4s' }}>
                  <div style={{ width: '60px', height: '60px', margin: '0 auto 20px', borderRadius: '16px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)' }}>
                    <i className="fas fa-images" style={{ fontSize: '26px', color: '#166fa1' }}></i>
                  </div>

                  <h4 style={{ fontSize: '20px', fontWeight: '700', color: '#e0f2fe', marginBottom: '20px', textAlign: 'center' }}>
                    OPD Gallery
                  </h4>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '15px' }}>
                    {previewImage && (
                      <div onClick={() => setPreviewImage(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center',  zIndex: 9999 }}>
                        <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative' }}>
                          <img src={previewImage} alt="OPD Preview" style={{ maxWidth: '45vw', maxHeight: '90vh', borderRadius: '20px', boxShadow: '0 20px 80px rgba(0,0,0,0.8)', display: 'block' }} />
                          <button onClick={() => setPreviewImage(null)} style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', fontSize: '28px', width: '44px', height: '44px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }} aria-label="Close preview">×</button>
                        </div>
                      </div>
                    )}

                    {opdImages.map((img, index) => (
                      <div key={img.id || index} className="hover-lift-premium" style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden',  background: 'rgba(255, 255, 255, 0.05)' }}>
                        <img src={img.image_url} alt={img.title || `OPD Image ${index + 1}`} onClick={() => setPreviewImage(img.image_url)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', cursor: 'zoom-in' }} />
                        {img.title && (
                          <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: '8px', color: 'white', fontSize: '12px', fontWeight: '600', textAlign: 'center' }}>
                            {img.title}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ position: 'absolute', top: '-40px', left: '-40px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(14, 165, 233, 0.3), transparent)', filter: 'blur(80px)', zIndex: '-1' }}></div>
              <div style={{ position: 'absolute', bottom: '-40px', right: '-40px', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent)', filter: 'blur(80px)', zIndex: '-1' }}></div>
            </div>

            <div className=" doc-profile" style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
              
              <div style={{ paddingTop: '120px' }} className="fade-in-right">
                <h1 style={{ fontSize: '40px', color: '#166fa1', fontWeight: '900', marginBottom: '12px', lineHeight: '1.15' }}>
                  {doctor.name}
                </h1>


                <div style={{ color: '#222', fontSize: '18px', fontWeight: '600', lineHeight: '1.6', marginBottom: '8px' }} dangerouslySetInnerHTML={{ __html: doctor.qualification || 'Qualification not specified' }} />

                <p style={{ fontSize: '22px', color: '#166fa1', fontWeight: '600', marginBottom: '24px' }}>
                  {doctor.specialty}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
                {['biography', 'special interest', 'testimonial'].map((tab) => (
                  <button
                    key={tab}
                    className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      padding: '12px 24px',
                      borderRadius: '5px',
                      border: 'none',
                      background: activeTab === tab ? '#166fa1' : '#14b8a6',
                      color: activeTab === tab ? 'white' : '#fff',
                       
                      fontSize: '14px',
                      textTransform: 'capitalize', 
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div style={{ borderRadius: '28px', padding: '40px 0px', paddingBottom: '0px', animationDelay: '0.9s' }}>
                <h3 style={{ fontSize: '28px', fontWeight: 'normal !important', color: 'rgb(22, 111, 161)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ width: '6px', height: '40px', background: 'linear-gradient(to bottom, #0ea5e9, #3b82f6)', borderRadius: '3px' }}></span>
                  {activeTab === 'biography' && 'Biography'}
                  {activeTab === 'special interest' && 'Special Interest'}
                  {activeTab === 'testimonial' && 'Testimonial Videos'}
                </h3>
                
                {activeTab === 'biography' && (
                  <div style={{   lineHeight: '2', fontSize: '16px' }} dangerouslySetInnerHTML={{ __html: doctor.description || 'No biography available.' }} />
                )}

                {activeTab === 'special interest' && (
                  <div style={{  lineHeight: '2', fontSize: '16px' }} dangerouslySetInnerHTML={{ __html: doctor.special_interest || 'No special interest information available.' }} />
                )}

                {activeTab === 'testimonial' && (
                  <div>
                    {doctorVideos.length === 0 ? (
                      <p style={{ color: '#222', fontSize: '14px', textAlign: 'center', padding: '40px' }}>
                        No testimonial videos available for this doctor.
                      </p>
                    ) : (
                      <div className="video-grid">
                        {doctorVideos.map((video, index) => (
                          <div key={video.id} className="video-card" onClick={() => setCurrentVideoIndex(index)}>
                            <img 
                              src={video.thumbnail_url || video.thumb_url} 
                              alt={video.title} 
                              className="video-thumbnail"
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/400x250?text=No+Image';
                              }}
                            />
                            <div className="video-play-btn">
                              <i className="fas fa-play" style={{ color: 'white', fontSize: '24px', marginLeft: '4px' }}></i>
                            </div>
                            <div className="video-info">
                              <h4 className="video-title">{video.title}</h4>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

     
      {currentVideoIndex !== null && doctorVideos[currentVideoIndex] && (
        <div className="popup-overlay" onClick={() => setCurrentVideoIndex(null)}>
          <button className="close-video-btn" onClick={() => setCurrentVideoIndex(null)}>
            ×
          </button>
          <div className="popup-video-container" onClick={(e) => e.stopPropagation()}>
            <iframe
              key={currentVideoIndex}
              src={getEmbedUrl(doctorVideos[currentVideoIndex].video_url) + "?autoplay=1"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={doctorVideos[currentVideoIndex].title}
            />
          </div>
        </div>
      )}

      <AppointmentForm presetDoctorId={doctor.id} />
      <Footer />
    </div>
  );
};

export default DoctorDetailsk;