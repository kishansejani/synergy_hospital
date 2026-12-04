import React from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

const projects = [
  {
    id: 1,
    image: "/src/assets/project/1.jpeg",
    subTitle: "Wellness Program",
    title: "Redefining Family Health Services",
  },
  {
    id: 2,
    image: "/src/assets/project/2.jpeg",
    subTitle: "Digital Care",
    title: "Telemedicine for Rural Areas",
  },
  {
    id: 3,
    image: "/src/assets/project/3.jpeg",
    subTitle: "Smart Hospitals",
    title: "AI Powered Patient Monitoring",
  },
];

const Project = () => {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate('/peripheral-opds');
  };

  return (
    <section className="project-one">
      <style>{`
        .project-one {
          position: relative;
          display: block;
          max-width:1400px;
          margin: 0 auto;
          z-index: 1;
          padding: 60px 0;
        }
        
        .containercsa{
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 15px;
        }

        .section-title-box {
          text-align: center;
          margin-bottom: 50px;
        }

        .section-title-tagline {
          font-size: 16px;
          font-weight: 600;
          color: #0d6efd;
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
          margin: 0 auto 10px;
        }

        .section-title-underline {
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #0d6efd, #00c6ff);
          margin: 0 auto;
          border-radius: 2px;
        }
        
        .project-one__single {
          position: relative;
          display: block;
          margin-bottom: 30px;
          overflow: hidden;
          border-radius: 18px;
          transition: all 0.4s ease;
        }

        .project-one__single:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 35px rgba(0,0,0,0.15);
        }

        .project-one__img-box {
          position: relative;
          display: block;
        }

        .project-one__img {
          position: relative;
          display: block;
          overflow: hidden;
          border-radius: 18px;
        }

        .project-one__img::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 109, 119, 0) 20%, rgba(0, 109, 119, 0.85) 100%);
          transform: scaleY(0);
          transform-origin: bottom;
          transition: all 0.6s ease;
          z-index: 1;
        }

        .project-one__single:hover .project-one__img::before {
          transform: scaleY(1);
        }

        .project-one__img img {
          width: 100%;
          height: 550px;
          object-fit: cover;
          border-radius: 18px;
          transition: transform 0.6s ease;
        }

        .project-one__single:hover .project-one__img img {
          transform: scale(1.1) rotate(2deg);
        }

        .project-one__content {
          position: absolute;
          bottom: 30px;
          left: 20px;
          right: 20px;
          text-align: center;
          z-index: 2;
        }

        .project-one__sub-title {
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          opacity: 0;
          transform: translateY(-40px);
          transition: all 0.6s ease;
        }

        .project-one__title {
          font-size: 22px;
          line-height: 32px;
          font-weight: 700;
          margin-top: 8px;
          color: #ffffff;
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.6s ease;
        }

        .project-one__single:hover .project-one__sub-title {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.2s;
        }

        .project-one__single:hover .project-one__title {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.4s;
        }

        .project-one__single::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 18px;
          padding: 2px;
          background: linear-gradient(45deg, #0d6efd, #00c6ff, #0d6efd);
          background-size: 300% 300%;
          animation: shimmerBorder 6s infinite linear;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }

        @keyframes shimmerBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

       .project-read-more-box {
  text-align: center;
  margin-top: 50px;
}

.project-thm-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 38px;
  font-size: 16px;
  font-weight: 700;
  border-radius: 50px;
  background: #ffffff;
  color: #14A2A3;
  border: 2px solid #14A2A3;
  overflow: hidden;
  transition: all 0.35s ease;
  cursor: pointer;
}

.project-thm-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #14A2A3, #1f06ff);
  z-index: -1;
  transform: translateX(-100%);
  transition: 0.45s ease;
}

.project-thm-btn::after {
  content: "";
  position: absolute;
  top: 0;
  left: -120%;
  width: 60%;
  height: 100%;
  background: linear-gradient(
    120deg,
    transparent,
    rgba(255, 255, 255, 0.7),
    transparent
  );
  transform: skewX(-25deg);
  transition: 0.6s ease;
}

.project-thm-btn:hover {
  color: #fff;
  border-color: transparent;
  transform: translateY(-4px) scale(1.04);
  box-shadow: 0 10px 25px rgba(20, 162, 163, 0.3);
}

.project-thm-btn:hover::before {
  transform: translateX(0);
}

.project-thm-btn:hover::after {
  left: 120%;
}

.project-thm-btn svg {
  transition: 0.4s ease;
}

.project-thm-btn:hover svg {
  transform: rotate(180deg) scale(1.2);
}


        @media (max-width: 768px) {
          .project-one__content {
            bottom: 20px;
            left: 10px;
            right: 10px;
          }
          
          .project-one__title {
            font-size: 18px;
            opacity: 1;
            transform: translateY(0);
          }
          
          .project-one__sub-title {
            opacity: 1;
            transform: translateY(0);
          }

          .project-one__img img {
            height: 350px;
          }

          .section-title-heading {
            font-size: 26px;
          }
          
          .project-one__img::before { transform: scaleY(1); opacity: 0.5; }
        }
      `}</style>

      <div className="containercsa">
        <div className="section-title-box">
          <h6 className="section-title-tagline">
            Peripheral OPDs
          </h6>

          <h2 className="section-title-heading">
            Your Wellness Our Priority – Healthier Lives
          </h2>

          <div className="section-title-underline"></div>
        </div>

        <div className="row">
          {projects.map((project, index) => (
            <div 
              className="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" 
              data-wow-delay={`${(index + 1) * 100}ms`}
              key={project.id}
            >
              <div className="project-one__single">
                <div className="project-one__img-box">
                  <div className="project-one__img">
                    <img src={project.image} alt={project.title} />
                  </div>
                 
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="project-read-more-box">
  <button className="project-thm-btn" onClick={handleReadMore}>
    Read More <FaPlus />
  </button>
</div>

      </div>
    </section>
  );
};

export default Project;