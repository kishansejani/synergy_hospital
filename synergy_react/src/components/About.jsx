import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import hospitalImg from "../assets/images/certificate/fc6dd7b91f1ce9d5618ed1ed0073b32d.png";

const About = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
     
    const observerOptions = {
      threshold: 0.2,
      rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);

    document.querySelectorAll(
      ".about-one__content-box, .about-one__img, .about-one__working-hour"
    ).forEach((el) => observer.observe(el));

    
    const handleScroll = () => {
      const img = document.querySelector(".about-one__img");
      if (img) {
        const scrolled = window.pageYOffset;
        img.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);

     
    document.querySelectorAll(".about-one__working-hour-list li").forEach((item) => {
      item.addEventListener("click", function () {
        this.style.transform = "scale(0.98)";
        setTimeout(() => {
          this.style.transform = "";
        }, 200);
      });
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  const handleReadMore = () => {
    navigate('/aboutus');
  };

  return (
    <section className="about-one">
  
  <i className="fas fa-heartbeat floating-icon"></i>
  <i className="fas fa-user-doctor floating-icon"></i>
  <i className="fas fa-hospital floating-icon"></i>

  <div className="container">
    <div className="row align-items-start about-one__inner">
 
      <div className="col-xl-6 col-lg-6 col-md-12 mt-5  about-left-content">
        <div className="about-one__content-box">
          <div className="section-title">
              <h6 className="section-subtitless">
               About Us
            </h6>
            <h3 className="section-title__title">
              Introduction
            </h3>
          </div>

          <p className="about-one__text">
  Driven by a mission to deliver world-class healthcare solutions to the community through advanced medical technology, ongoing research, and best-in-class management practices,{" "}
  <strong>Synergy Superspeciality Hospital</strong> has launched its newly built flagship NABH-accredited hospital in Rajkot
</p>


          <ul className="about-one__points-box">
            <li>
              <div className="icon"><i className="fas fa-check"></i></div>
              <p>Where Health Matters Most</p>
            </li>
            <li>
              <div className="icon"><i className="fas fa-check"></i></div>
              <p>Caring for You, Always</p>
            </li>
          </ul>

     
        </div>
      </div>

      <div className="col-xl-6 col-lg-6 col-md-12 mt-10 mb-5 about-right-content">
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
              <div className="video-title-overlay">
                <h4>Watch Our Corporate Video</h4>
                <p>Synergy Superspeciality Hospital Rajkot</p>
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
  </div>

      <style jsx>{`
        .video-container-wrapper {
          width: 100%;
          max-width: 680px;
          margin: 0 auto;
          position: relative;
          
          overflow: hidden;
           
        }

         

        .video-thumbnail {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%;
          cursor: pointer;
          overflow: hidden;
          
        }

        .thumbnail-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease, filter 0.5s ease;
        }

         

        .play-button-overlay {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 2;
        }

        .play-button {
          width: 90px;
          height: 90px;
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
          font-size: 32px;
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
          padding-bottom: 56.25%;
          height: 0;
          overflow: hidden;
        }

        .video-player iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: none;
        }

          .section-title__tagline {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #0fa9a3, #1f06ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 15px;
  margin-left: 45px;
  animation: textPulse 2s ease-in-out infinite;
}

@keyframes textPulse {
  0%, 100% {
    opacity: 1;
    letter-spacing: 2px;
  }
  50% {
    opacity: 0.85;
    letter-spacing: 3px;
  }
}
        .section-title__tagline i {
          font-size: 22px;
          color: #0fa9a3;
        }
        .section-title__title {
          font-size: 38px;
          font-weight: 600;
          line-height: 1.3;
          color: #111;
          margin-left: 50px;
          background: linear-gradient(135deg, #111 0%, #0fa9a3 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .about-one{
          // max-width:1400px;
        } 
        .about-one__text {
          font-size: 16px;
          line-height: 1.8;
          color: #666;
          margin-left:50px;
          margin-bottom: 25px;
        }
        .about-one__points-box {
          list-style: none;
          margin-left:50px;
          margin-top: 30px;
          padding: 0;
        }
        .about-one__points-box li {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 20px;
          background: rgba(255, 255, 255, 0.7);
          border-radius: 15px;
          margin-bottom: 15px;
          border: 2px solid transparent;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          overflow: hidden;
        }
        .about-one__points-box li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 4px;
          height: 100%;
          background: linear-gradient(180deg, #0fa9a3, #1f06ff);
          transform: scaleY(0);
          transition: transform 0.4s ease;
        }
        .about-one__points-box li:hover {
          transform: translateX(10px);
          border-color: #0fa9a3;
          box-shadow: 0 8px 25px rgba(20, 162, 163, 0.15);
        }
        .about-one__points-box li:hover::before {
          transform: scaleY(1);
        }
        .about-one__points-box li .icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.5s ease;
        }
        .about-one__points-box li:hover .icon {
          transform: rotate(360deg) scale(1.1);
          box-shadow: 0 5px 15px rgba(20, 162, 163, 0.4);
        }
        .about-one__points-box li .icon i {
          color: white;
          font-size: 16px;
        }
        .about-one__points-box li p {
          font-size: 16px;
          font-weight: 600;
          color: #111;
          margin: 0;
        }

        .about-one__btn-wrapper {
          margin-left: 50px;
          margin-top: 20px;
          margin-bottom: 10px;
          
        }

        .read-more-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 35px;
          font-size: 16px;
          font-weight: 700;
          color: white;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.4s ease;
          box-shadow: 0 8px 20px rgba(15, 169, 163, 0.3);
          position: relative;
          overflow: hidden;
        }

        .read-more-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #1f06ff, #0fa9a3);
          transition: left 0.4s ease;
          z-index: -1;
        }

        .read-more-btn:hover::before {
          left: 0;
        }

        .read-more-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(15, 169, 163, 0.4);
        }

        .read-more-btn:active {
          transform: translateY(-1px);
        }

        .read-more-btn i {
          transition: transform 0.3s ease;
        }

        .read-more-btn:hover i {
          transform: translateX(5px);
        }

        .about-one__right-section {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        .about-one__img {
          position: sticky;
          top: 0;
          height: 420px;
          margin-bottom: 800px;
        }
        .about-right-content {
          display: flex;
          justify-content: center;
          margin-top: 80px !important; 
        }
        .floating-icon {
          position: absolute;
          font-size: 40px;
          opacity: 0.1;
          animation: floatRandom 15s ease-in-out infinite;
        }
        .floating-icon:nth-child(1) {
          top: 10%;
          left: 5%;
          color: #0fa9a3;
          animation-delay: 0s;
        }
        .floating-icon:nth-child(2) {
          top: 60%;
          right: 8%;
          color: #1f06ff;
          animation-delay: 2s;
        }
        .floating-icon:nth-child(3) {
          bottom: 15%;
          left: 10%;
          color: #0fa9a3;
          animation-delay: 4s;
        }
        @keyframes floatRandom {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(90deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
          75% { transform: translateY(-30px) rotate(270deg); }
        }

        @media (max-width: 900px) {
          .video-container-wrapper {
            max-width: 100%;
          }
          
          .play-button {
            width: 70px;
            height: 70px;
          }
          
          .play-button i {
            font-size: 24px;
          }
          
          .video-title-overlay h4 {
            font-size: 18px;
          }
          
          .video-title-overlay p {
            font-size: 12px;
          }

          .about-one__btn-wrapper {
            margin-left: 20px;
          }

          .section-subtitless,
          .section-title__tagline,
          .section-title__title,
          .about-one__text,
          .about-one__points-box {
            margin-left: 20px;
          }
        }

        @media (max-width: 576px) {
          .about-one__btn-wrapper,
          .section-subtitless,
          .section-title__tagline,
          .section-title__title,
          .about-one__text,
          .about-one__points-box {
            margin-left: 0 !important;
          }
          .about-one__points-box li {
            padding: 12px 15px;
            font-size: 14px;
          }
          .about-one__points-box li p {
            font-size: 14px;
          }
          .section-title__title {
            font-size: 28px;
          }
          .about-one__text {
            text-align: justify;
          }
        }
      `}</style>
    </section>
  );
};

export default About;