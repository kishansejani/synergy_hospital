import React, { useEffect, useState } from "react";
import { FaHeartbeat, FaUserMd, FaHospitalAlt, FaStethoscope, FaPlus, FaMinus } from "react-icons/fa";
import hospitalImg from "../assets/images/certificate/fc6dd7b91f1ce9d5618ed1ed0073b32d.png";

const ServicesOne = () => {
    const [isPlaying, setIsPlaying] = useState(false);
  const [expandedCards, setExpandedCards] = useState({});

 const handlePlayVideo = () => {
    setIsPlaying(true);
  };
  
  useEffect(() => {
    const onScroll = () => {
      document.querySelectorAll(".services-one__single").forEach((el) => {
        let rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add("reveal");
        }
      });
    };

    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  const toggleCard = (cardId) => {
    setExpandedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const services = [
    {
      id: 1,
      icon: FaHeartbeat,
      title: "Highest Standards of Clinical Care",
      shortText: "We strictly adhere to the highest NABH standards of clinical care, ensuring patient safety, quality outcomes, and ethical medical practices at every level.",
      fullText: "We strictly adhere to the highest NABH standards of clinical care, ensuring patient safety, quality outcomes, and ethical medical practices at every level. Through standardized protocols, evidence-based treatment, continuous monitoring, and regular audits, our qualified medical and nursing teams deliver consistent, safe, and effective care supported by advanced technology and a culture of continuous quality improvement."
    },
    {
      id: 2,
      icon: FaUserMd,
      title: "Commitment to Exceptional Patient Care",
      shortText: "We are deeply committed to exceptional patient care by placing patients at the center of everything we do. Our approach combines clinical expertise, compassionate service, and clear communication.",
      fullText: "We are deeply committed to exceptional patient care by placing patients at the center of everything we do. Our approach combines clinical expertise, compassionate service, clear communication, and personalized treatment plans to ensure safety, comfort, and positive outcomes. From admission to recovery, our dedicated healthcare team strives to deliver respectful, ethical, and high-quality care that builds trust and enhances the overall patient experience."
    },
    {
      id: 3,
      icon: FaHospitalAlt,
      title: "Ethical Practises",
      shortText: "We strictly adhere to NABH ethical standards, ensuring integrity, transparency, and respect for patient rights in all aspects of care. Our hospital follows ethical medical practices through informed consent and confidentiality.",
      fullText: "We strictly adhere to NABH ethical standards, ensuring integrity, transparency, and respect for patient rights in all aspects of care. Our hospital follows ethical medical practices through informed consent, confidentiality of patient information, non-discriminatory treatment, and clear communication. By maintaining accountability, regulatory compliance, and a patient-first approach, we foster trust and uphold the dignity and safety of every individual we serve."
    },
    {
      id: 4,
      icon: FaStethoscope,
      title: "Cutting Edge Infrastructure",
      shortText: "Our hospital is equipped with cutting-edge infrastructure designed to support advanced medical care and patient safety. Featuring state-of-the-art diagnostic and treatment technologies.",
      fullText: "Our hospital is equipped with cutting-edge infrastructure designed to support advanced medical care and patient safety. Featuring state-of-the-art diagnostic and treatment technologies, modern operation theatres, and well-equipped critical care units, our facility enables accurate diagnosis, efficient procedures, and superior clinical outcomes. This advanced infrastructure, combined with strict safety and quality protocols, ensures a comfortable, secure, and high-quality healthcare environment for our patients."
    }
  ];

  return (
    <>
      <style>{`
      
       .video-container-wrapper {
         
    max-width: 450px;
    margin-left: 50px;
    
    position: relative;
   
           
        }

         

        .video-thumbnail {
          position: relative;
          width: 100%;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          aspect-ratio: 16 / 9;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #000;
        }

        .thumbnail-image {
          width: 100%; 
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

         

        .play-button-overlay {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 2;
        }

        .play-button {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.4s ease;
          box-shadow: 0 10px 40px rgba(15, 169, 163, 0.5);
          animation: pulse 2s ease-in-out infinite;
        }

          .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
          margin-left:50px;
          display: inline-block;
        }

        .play-button i {
          color: white;
          font-size: 28px;
          margin-left: 6px;
        }

        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            box-shadow: 0 10px 40px rgba(15, 169, 163, 0.5);
          }
          50% { 
            transform: scale(1.1);
            box-shadow: 0 15px 50px rgba(15, 169, 163, 0.7);
          }
        }

        .video-title-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 25px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
          color: white;
          z-index: 1;
          transition: all 0.3s ease;
        }

        .video-title-overlay h4 {
          font-size: 22px;
          font-weight: 700;
          margin: 0 0 5px 0;
          color: white;
        }

        .video-title-overlay p {
          font-size: 14px;
          margin: 0;
          opacity: 0.9;
          color: white;
        }

        .video-player {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border-radius: 12px;
        }

        .video-player iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: none;
        }
        
.services-one {
  position: relative;
  display: block;
  background: linear-gradient(135deg, #fdfdfd 0%, #f5faff 100%);
  z-index: 1;
  overflow: hidden;
}
.services-one::before,
.services-one::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  z-index: 0;
  animation: rotateBg 30s linear infinite;
}
.services-one::before {
  top: -50px;
  right: -80px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #0d6efd1a 0%, transparent 70%);
}
.services-one::after {
  bottom: -60px;
  left: -60px;
  width: 280px;
  height: 280px;
  background: radial-gradient(circle, #1987541a 0%, transparent 70%);
}
.services-one__left {
  position: relative;
  margin-top: 80px;
  z-index: 2;
  margin-left:-40px;
}
.section-title__tagline {
  font-size: 16px;
  font-weight: 600;
  color: #0d6efd;
  display: flex;
  align-items: center;
  gap: 8px;
  text-transform: uppercase;
}
 


.sections-title__title {
  font-size: 38px;
  font-weight: 700;
  margin-top: 10px;
  position: relative;

  background: rgb(22, 111, 161);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.sections-title__title::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 60px;
  height: 3px;
  background: #0d6efd;
}
.services-ones__text {
  font-size: 17px;
  color: #6c757d;
  margin-left: 50px;
  margin-top: 20px;
}
.services-one__text {
  font-size: 17px;
  color: #6c757d;
  margin-top: 15px;
  line-height: 1.6;
  transition: all 0.3s ease;
}
.services-one__text.collapsed {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.services-one__btn-box {
  margin-top: 35px;
}
.thm-btn, .thm-btns {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 700;
  border-radius: 50px;
  background: #ffffff;
  color: #14A2A3;
  border: 2px solid #14A2A3;
  overflow: hidden;
  transition: all 0.35s ease;
  cursor: pointer;
}
.thm-btns {
  margin-left: 50px;
}
.thm-btn::before, .thm-btns::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #14A2A3;
  z-index: -1;
  transform: translateX(-100%);
  transition: 0.45s ease;
}
.thm-btn::after, .thm-btns::after {
  content: "";
  position: absolute;
  top: 0;
  left: -120%;
  width: 60%;
  height: 100%;
  
  transform: skewX(-25deg);
  transition: 0.6s ease;
}
.thm-btn:hover, .thm-btns:hover {
  color: #fff;
  border-color: #14A2A3;
  transform: translateY(-4px) scale(1.04);
  box-shadow: 0 10px 25px rgba(20,162,163,0.3);
}
.thm-btn:hover::before, .thm-btns:hover::before {
  transform: translateX(0);
}
.thm-btn:hover::after, .thm-btns:hover::after {
  left: 120%;
  opacity: 1;
}
.thm-btn:hover svg, .thm-btns:hover svg {
  transform: rotate(180deg) scale(1.2);
  transition: 0.4s ease;
}
.services-one__right {
  margin-left: 30px;
  position: relative;
  z-index: 2;
}
.services-one__right ul li:first-child {
  margin-top: 60px;
}
.services-one__right ul li:last-child {
  margin-top: -60px;
}
.services-one__single {
  position: relative;
  background: #ffffffcc;
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px 35px;
  margin-bottom: 30px;
  margin-top: 10px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
  transition: all .4s ease;
  overflow: hidden;
  opacity: 0;
  transform: translateY(40px);
}
.services-one__single.reveal {
  opacity: 1;
  transform: translateY(0);
  transition: all 0.8s ease-out;
}
.services-one__single:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
}
.services-one__single::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 20px;
  padding: 2px;
  background: linear-gradient(45deg, #0d6efd, #20c997, #6f42c1, #ffc107);
  background-size: 300% 300%;
  animation: gradientBorder 6s ease infinite;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity .4s ease;
}
 .section-subtitlesss {
          color: #0d6efd;
          font-weight: 600;
          font-size: 18px;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:50px;
          display: inline-block;
        }
.services-one__single:hover::before {
  opacity: 1;
}
.services-one__single::after {
  content: "";
  position: absolute;
  top: 0;
  left: -75%;
  width: 50%;
  height: 100%;
  background: linear-gradient(120deg, transparent 0%, rgba(255, 255, 255, 0.6) 50%, transparent 100%);
  transform: skewX(-20deg);
  opacity: 0;
}
.services-one__single:hover::after {
  animation: shimmer 1.5s forwards;
}
.services-one__header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 15px;
}
.services-one__icon {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #f0f8ff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 38px;
  color: #0d6efd;
  animation: floatIcon 4s ease-in-out infinite, pulseGlow 3s infinite;
  transition: .4s ease;
}
.services-one__single:hover .services-one__icon {
  background: linear-gradient(135deg, #0d6efd, #20c997);
  color: #fff;
  transform: scale(1.1) rotate(5deg);
  animation: none;
}
.services-one__single:hover .services-one__icon svg {
  color: #ffffff !important;
  transform: scale(1) rotate(2deg);
  transition: 0.4s ease;
}
.services-one__title-wrapper {
  flex: 1;
  padding-top: 10px;
}
.services-one__title {
  font-size: 22px;
  font-weight: 700;
  color: rgb(22, 111, 161);
  margin: 0;
}
.services-one__title a {
  color: rgb(22, 111, 161);
  text-decoration: none;
  transition: color 0.3s ease;
}
.services-one__title a:hover {
  color: #20c997;
}
.icon-broken-bones {
  margin-left: 50px;
}
.services-one__read-more {
  margin-top: 20px;
  display: inline-flex;
  gap: 8px;
  font-weight: 600;
  color: #0d6efd;
  text-decoration: none;
  transition: .3s ease;
  cursor: pointer;
}
.services-one__read-more:hover {
  color: #20c997;
  transform: translateX(5px);
}
@keyframes rotateBg {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes gradientBorder {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes shimmer {
  0% { left: -75%; opacity: 0; }
  30% { opacity: 1; }
  100% { left: 125%; opacity: 0; }
}
@keyframes floatIcon {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
@keyframes pulseGlow {
  0% { box-shadow: 0 0 0 0 rgba(13,110,253,0.4); }
  70% { box-shadow: 0 0 0 15px rgba(13,110,253,0); }
  100% { box-shadow: 0 0 0 0 rgba(13,110,253,0); }
}

@media (max-width: 991px) {
  .services-one__left { margin-top: 40px; margin-left: 0; text-align: center; }
  .sections-title__title { font-size: 30px; left: 0 !important; }
  .services-ones__text { margin-left: 0; padding: 0 15px; font-size: 15px; }
  .thm-btns { margin-left: 0; margin-top: 20px; }
  .video-container-wrapper { margin: 30px auto; max-width: 100%; width: 90%; }
  .services-one__right { margin-left: 0; padding: 0 15px; }
  .services-one__right ul li:first-child, .services-one__right ul li:last-child { margin-top: 0; }
  .services-one__single { padding: 30px 20px; }
  .services-one__icon { width: 60px; height: 60px; font-size: 28px; }
  .services-one__title { font-size: 18px; }
  .section-subtitlesss, .section-subtitless { margin-left: 0; text-align: center; width: 100%; display: block; }
}
      `}</style>

      <section className="services-one">
        <div className="container">
          <div className="row">
            <div className="col-xl-4">
              <div className="services-one__left">
                  
                <h3 className="sections-title__title" style={{
         
          left: "50px",
        }}>OVERVIEW</h3>

                <p className="services-ones__text">
                  Synergy, Assure to provide care, attention, and high-standard medical services to our patients. With trust of NABH & Digital NABH accreditation promising personalized & holistic care, we touch and transform countless lives each year. This promise inspires us to serve, innovate and grow together.
                </p>
                <br/>
                <div className="video-container-wrapper">
          {!isPlaying ? (
            <div className="video-thumbnail" onClick={handlePlayVideo}>
              <img 
  src={hospitalImg}
  alt="Synergy Superspeciality Hospital Video"
  className="thumbnail-image"
/>

              <div className="play-button-overlay">
                <div className="play-button">
                  <i className="fas fa-play"></i>
                </div>
              </div>
 
            </div>
          ) : (
            <div className="video-player">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/X_xUtwzTAI4?autoplay=1"
                title="Synergy Superspeciality Hospital Rajkot I Corporate Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </div>

               
              </div>
            </div>

            <div className="col-xl-8">
              <div className="services-one__right">
                <ul className="row list-unstyled">
                  {services.map((service, index) => (
                    <li key={service.id} className="col-xl-6 col-lg-6 col-md-6">
                      <div className={`services-one__single ${index === 0 ? 'services-one__single-1' : ''}`}>
                        <div className="services-one__header">
                          <div className="services-one__icon">
                            <service.icon size={60} color="#00a3ff" />
                          </div>
                          <div className="services-one__title-wrapper">
                            <h3 className="services-one__title">
                              <a href="#">{service.title}</a>
                            </h3>
                          </div>
                        </div>
                        <p className={`services-one__text ${!expandedCards[service.id] ? 'collapsed' : ''}`}>
                          {expandedCards[service.id] ? service.fullText : service.shortText}
                        </p>
                        <a 
                          href="#" 
                          className="thm-btns"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleCard(service.id);
                          }}
                        >
                          {expandedCards[service.id] ? 'Read Less' : 'Read More'} 
                          {expandedCards[service.id] ? <FaMinus /> : <FaPlus />}
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesOne;
