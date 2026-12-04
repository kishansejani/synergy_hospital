import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";

const API_URL =
  `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Doctor/api_home_doctors`;

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(res => {
        if (res.status === "success") {
          setDoctors(res.data);
          setCurrentIndex(res.data.length);  
        }
      })
      .catch(err => console.error(err));
  }, []);



  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 992) setItemsPerView(1);
      else if (window.innerWidth < 1200) setItemsPerView(3);
      else setItemsPerView(4);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!doctors.length) return;
    const interval = setInterval(handleNext, 4000);
    return () => clearInterval(interval);
  }, [currentIndex, itemsPerView, doctors]);

   
  const displayDoctors = doctors.length > 0 ? [...doctors, ...doctors, ...doctors] : [];

  const handleNext = () => {
    setIsTransitioning(true);
    setCurrentIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setCurrentIndex(prev => prev - 1);
  };

 
  useEffect(() => {
    if (!doctors.length) return;
    
    const handleTransitionEnd = () => {
      if (currentIndex >= doctors.length * 2) {
        setIsTransitioning(false);
        setCurrentIndex(doctors.length);
      } else if (currentIndex <= 0) {
        setIsTransitioning(false);
        setCurrentIndex(doctors.length);
      }
    };

    if (currentIndex >= doctors.length * 2 || currentIndex <= 0) {
      const timer = setTimeout(handleTransitionEnd, 500);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, doctors.length]);

  
  useEffect(() => {
    if (!isTransitioning) {
      const timer = setTimeout(() => setIsTransitioning(true), 50);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  const handleDoctorClick = (doctorId) => {
      navigate(`/doctor/${doctorId}`);
   
  };

  return (
    <>
      <style>{`
        :root {
          --careon-base: #2563eb;
          --careon-base-dark: #1a4d8f;
          --careon-black: #1f2937;
          --careon-white: #ffffff;
          --careon-gray: #000000ff;
          --careon-bdr-color: #e5e7eb;
        }

        .team-one {
          position: relative;
          display: block;
          padding: 10px 0;
          background-color: #f9fafb;
          z-index: 1;
        }

        .containerazx {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 15px;
        }

        .section-title-box {
          text-align: center;
          margin-bottom: 50px;
        }

        .section-title-tagline {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 16px;
          font-weight: 600;
          color: #2563eb;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 15px;
        }

        .section-title-heading {
          font-size: 36px;
          font-weight: 700;
          color: #1f2937;
          line-height: 1.3;
          max-width: 700px;
          margin: 0 auto;
        }

        .slider-containerbb {
          position: relative;
          overflow: hidden;
          padding: 10px 10px;
           
        }

        .slider-wrapper {
          display: flex;
          gap: var(--slider-gap, 30px);
        }

        .slider-wrapper.transitioning {
          transition: transform 0.5s ease-in-out;
        }

                  .team-one__single {
                  
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            border-radius: 20px; 
            padding: 25px 20px;
            
            width: calc((100% - (var(--slider-gap, 30px) * (var(--items-per-view, 4) - 1))) / var(--items-per-view, 4));   
            min-width: calc((100% - (var(--slider-gap, 30px) * (var(--items-per-view, 4) - 1))) / var(--items-per-view, 4));   
            min-height: 520px;
            flex-shrink: 0;
            overflow: hidden;
            transition: transform 0.4s ease, box-shadow 0.4s ease;
            z-index: 1;
            background-color: #e8f4f8;
            cursor: pointer;
            box-sizing: border-box;
          }


        .team-one__single:hover {
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
          transform: translateY(-5px);
        }

        // .team-one__single::before {
        //   content: "";
        //   position: absolute;
        //   top: 0;
        //   left: 0;
        //   right: 0;
        //   bottom: 0;
        //   background: linear-gradient(135deg, var(--careon-base) 0%, var(--careon-base-dark) 100%);
        //   opacity: 0;
        //   transform: translateY(200px) scale(0.95);
        //   transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        //   z-index: -1;
        // }

        .team-one__single:hover::before {
          opacity: 1;
          transform: translateY(0px) scale(1);
        }

        .team-one__single::after {
          content: "";
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent 30%,
            rgba(255, 255, 255, 0.1) 50%,
            transparent 70%
          );
          transform: rotate(45deg) translateX(-100%);
          transition: transform 0.8s ease;
          pointer-events: none;
          z-index: 10;
        }

        .team-one__single:hover::after {
          transform: rotate(45deg) translateX(100%);
        }

        // .team-one__img-box {
        //   position: relative;
        //   display: block;
        //   padding: 5px;
        // }

        // .team-one__img-box::before {
        //   content: "";
        //   position: absolute;
        //   inset: 0;
        //   border-radius: 50%;
        //   padding: 3px;
        //   background: linear-gradient(135deg, var(--careon-black), transparent, var(--careon-black));
        //   -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        //   -webkit-mask-composite: xor;
        //   mask-composite: exclude;
        //   opacity: 0;
        //   transition: opacity 0.5s ease;
        // }

        // .team-one__single:hover .team-one__img-box::before {
        //   opacity: 1;
        //   animation: rotate 3s linear infinite;
        // }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .team-one__img {
        //   position: relative;
        //   display: block;
        //   border-radius: 50%;
        //   overflow: hidden;
        //   z-index: 1;
        
        width: 220px;
    height: 220px;
    margin: 0 auto 20px;
    border-radius: 50%;
    overflow: hidden;
    border: 5px solid #fff;
    position: relative;
    z-index: 1;
        }

        .team-one__img img {
        //   width: 100%;
        //   height: 250px;
        //   object-fit: cover;
        //   border-radius: 50%;
        //   transition: all 500ms cubic-bezier(0.4, 0, 0.2, 1);
        //   filter: grayscale(0%) brightness(1);
        
            width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform 0.5s ease;
    border: 3px solid #00a3c8;
    border-radius: 50%;
    padding: 1px;
    background: #fff;
        }

        .team-one__single:hover .team-one__img img {
          transform: scale(1.08) rotate(2deg);
          filter: grayscale(0%) brightness(1.1);
        }

        .team-one__content {
          position: relative;
          display: block;
           
        }

        .team-one__title {
          font-size: 20px;
          font-weight: 700;
          line-height: 30px;
          transition: all 300ms ease;
          margin-bottom: 5px;
        }

        .team-one__title a {
           position: relative;
           transition: all 300ms ease;
          text-decoration: none;
          
          
          font-size: 20px;
            color: #222 !important;
             
            transition: color 0.3s ease; 
            
            
        }

         

        .team-one__single:hover .team-one__title a {
          color: var(--careon-white);
          transform: translateY(-2px);
          text-decoration:none;
        }

        

        .team-one__sub-title {
          margin: 8px auto 20px;
          transition: all 500ms ease;
          letter-spacing: 0.2px;
          font-size: 13px;
          text-transform: none;
          opacity: 0.8;
          color: var(--careon-gray);
           
          display: flex;
          max-width: 220px;
          align-items: center;
          justify-content: center;
          margin-bottom: 17px !important;
        }

        .team-one__single:hover  {
         transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 163, 200, 0.15);
        }

        .team-one__social {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          opacity: 0.8;
          transform: translateY(10px);
          transition: all 0.4s ease;
        }
        .team-one__sub-title {
          
          font-weight: 500;
    color: #49515c !important;
    font-size: 13px !important;
    line-height: 20px !important;
    
        }
.section-subtitless {
          color: #0d9488;
          font-weight: 600;
          font-size: 26px;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .team-one__single:hover .team-one__social {
          opacity: 1;
          transform: translateY(0);
        }
 
      
         
        .team-one__specialty {
         
           
          
          
          color: #222 !important;
    font-size: 13px !important;
    line-height: 20px !important;
    transition: color 0.3s ease;
    font-weight: 600 !important;
    padding-bottom: 0px;
    margin-bottom: 0px;
    padding-left: 5px;
    padding-right: 5px;
    
        }
         
        .team-one__sub-title:not(.team-one__specialty) {
          margin-bottom: 6px;
          font-size: 14px;
          color: var(--careon-gray);
        }

        .team-one__social a {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          border: 2px solid var(--careon-base-dark);
          border-radius: 50%;
          font-size: 16px;
          color: var(--careon-gray);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
          text-decoration: none;
        }
            
        .team-one__social a:nth-child(1) { transition-delay: 0.1s; }
        .team-one__social a:nth-child(2) { transition-delay: 0.15s; }
        .team-one__social a:nth-child(3) { transition-delay: 0.2s; }
        .team-one__social a:nth-child(4) { transition-delay: 0.25s; }

        .team-one__single:hover .team-one__social a {
          border: 1px solid var(--careon-white);
          color: var(--careon-white);
          transform: translateY(-3px);
        }

        .team-one__social a:hover {
          background-color: var(--careon-white);
          color: var(--careon-base) !important;
          transform: translateY(-5px) scale(1.1) !important;
          box-shadow: 0 5px 15px rgba(255, 255, 255, 0.3);
        }
        
         .view-profile-btn
        {
            margin-right:10px;
        }
        .view-profile-btn, .book-appointment {
          margin-top: 15px;
          padding: 7px 12px;
          
          border: none;
          border-radius: 5px; 
          font-size: 14px;
          cursor: pointer;
          opacity: 1;
          transform: translateY(10px);
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
          background: #166fa1;
          color: white;
          text-shadow: 0.5px 0px #fff;
              font-weight: normal;
    font-family: "Barlow", sans-serif !important;
    letter-spacing: 0.5px !important;
        }
        
        
        .view-profile-btn:hover, .book-appointment:hover
        {
            background: #166fa1;
              color: #fff;
              text-shadow: 0.5px 0px #fff;
              box-shadow: 0 4px 7px #222;
        }
        

        .icon-facebook::before { content: "f"; }
        .icon-twitter::before { content: "t"; }
        .icon-instagram::before { content: "i"; }
        .icon-pinterest::before { content: "p"; }

        .slider-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          border: none;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 10;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }

        .slider-btn:hover {
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
        }

        .slider-btn.prev {
          left: 5px;
        }

        .slider-btn.next {
          right: 5px;
        }

        @media (max-width: 991px) {
          .slider-wrapper {
            --slider-gap: 0px;
          }

          .team-one__single {
            padding: 30px 15px;
            min-height: auto;
          }

          .slider-containerbb {
            padding: 10px 0;
          }

          .slider-btn {
            width: 40px;
            height: 40px;
            font-size: 20px;
            background: rgba(37, 99, 235, 0.8);
          }
          
          .slider-btn.prev { left: 10px; }
          .slider-btn.next { right: 10px; }

          .section-title-heading {
            font-size: 20px;
          }

          .team-one__title {
            font-size: 18px;
            line-height: 24px;
          }
          
          .team-one__img { width: 160px; height: 160px; margin-bottom: 15px; }
          .view-profile-btn, .book-appointment { font-size: 13px; padding: 8px 12px; }
          .section-subtitless { font-size: 18px; text-align: center; display: block; }
        }
      `}</style>

      <section className="team-one">
        <div className="containerazx">
          <div className="section-title-box">
           <h6 className="section-subtitless">Our Doctors Team</h6>
            <h2 className="section-title-heading">
              	Excellence in Care, Trust in Every Treatment
            </h2>
               
            <div className="section-title-underline"></div><br/>
          </div>

          <div className="slider-containerbb">
            <button className="slider-btn prev" onClick={handlePrev}>‹</button>

            <div style={{ overflow: "hidden" }}>
              <div
                className={`slider-wrapper ${isTransitioning ? 'transitioning' : ''}`}
                style={{
                  '--items-per-view': itemsPerView,
                  '--current-index': currentIndex,
                  transform: `translateX(calc(-1 * var(--current-index) * (100% / var(--items-per-view) + var(--slider-gap, 30px) / var(--items-per-view))))`
                }}
              >
                {displayDoctors.map((doctor, index) => (
                  <div 
                    className="team-one__single" 
                    key={`${doctor.id}-${index}`}
                    onClick={() => handleDoctorClick(doctor.id)}
                  >
                    <div className="team-one__img-box">
                      <div className="team-one__img">
                        <img
                          src={doctor.image_url}
                          alt={doctor.name}
                          onError={(e) =>
                            (e.target.src =
                              "/assets/images/doctors/default-image.JPG")
                          }
                        />
                      </div>
                    </div>

                    <div className="team-one__content">
                      <h3 className="team-one__title">
                        <a href={`/doctor/${doctor.id}`} onClick={(e) => e.preventDefault()}>
                          {doctor.name}
                        </a>
                      </h3>

                      <p className="team-one__specialty">
                        {doctor.qualification}
                      </p>
                       <p className="team-one__sub-title">
                          {doctor.specialty}
                        </p>
                         <a className="view-profile-btn"> 
                            <span>View Profile</span>
                        </a>
                        <a href={`/appointment?doctor=${doctor.id}`} className="book-appointment"> 
                            <span>Book Appointment</span>
                        </a>
    
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="slider-btn next" onClick={handleNext}>›</button>
          </div>
        </div>
      </section>
    </>
  );
}