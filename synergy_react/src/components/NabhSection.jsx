import React, { useEffect, useState } from "react";
import hospitalImg from "../assets/images/certificate/fc6dd7b91f1ce9d5618ed1ed0073b32d.png";
import hospitalImg1 from "../assets/images/package/nabh-logo-png_seeklogo-398755.png";
import hospitalImg2 from "../assets/images/package/NABH Digital Logo.jpg";

const NabhSection = () => {
  const images = [hospitalImg, hospitalImg1, hospitalImg2];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="nabh-section py-5">
      <div className="containerxsa">
        <div className="text-center mb-5 wow fadeInUp">
          <h6 className="section-subtitle">
            <span className="icon-medical"></span> Accreditation
          </h6>
          <br />

          <h2 className="section-title-heading">
            NABH & DIGITAL NABH ACCREDIATION     
          </h2>
          <div className="section-title-underline"></div>
          <br />
          <p className="text-muted">
            Commitment to quality, safety & technology-driven healthcare
          </p>
        </div>

        <div className="row align-items-center">
          <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.2s">
<p style={{ paddingLeft: "10px" }}>
 

            
            
              <strong>Synergy Superspeciality Hospital</strong>,a 130-bedded advanced healthcare facility, proudly holds NABH accreditation, reflecting its unwavering commitment to patient safety, clinical excellence, and quality-driven healthcare delivery.
Strengthening this further, Synergy Hospital has embraced Digital NABH, integrating technology-driven systems for documentation, clinical workflows, patient records, and real-time quality monitoring.

            </p>
            <p style={{ paddingLeft: "10px" }}>
             Adding more feathers in accreditation, Synergy Hospital has received accreditation of DNB Cardiology and (IDCCM) The Indian Diploma in Critical Care Medicine for marking of high, uniform standards in medical education.
             </p>
          </div>

      
          <div className="col-lg-6 text-center wow fadeInRight" data-wow-delay="0.3s">
            <div className="nabh-images">
              <img
                src={images[activeIndex]}
                alt="NABH Certificate"
                className="main-cert fade-image"
                key={activeIndex}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .nabh-section {
          background: linear-gradient(180deg, #f8fbff, #ffffff);
        }

        .containerxsa {
          padding: 10px;
        }

        .fade-image {
          animation: fadeInOut 0.8s ease-in-out;
        }

        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: scale(0.98);
          }
          50% {
            opacity: 0.6;
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .nabh-images {
          position: relative;
        }
.section-title-heading {
  font-size: 36px;
  font-weight: 700;
  line-height: 1.3;
  color: #0C3A42;
  background: linear-gradient(90deg, #000000ff, #009C9C);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: zoomTitle 2.5s infinite ease-in-out;
}
.section-title-underline {
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #00A5A5, #0077FF);
  margin: 14px auto 0;
  border-radius: 10px;
}
        .main-cert {
          width: 420px;
          height: 300px;
          object-fit: contain;
          border-radius: 16px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
        }

        @media (max-width: 768px) {
          .main-cert {
            max-width: 100%;
            height: auto;
          }
        }
      `}</style>
    </section>
  );
};

export default NabhSection;