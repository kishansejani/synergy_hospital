import React, { useEffect, useRef } from "react";
import c1 from "../assets/images/clinical/1.png";
import c2 from "../assets/images/clinical/2.png";
import c3 from "../assets/images/clinical/3.png";
import c4 from "../assets/images/clinical/4.png";
import c5 from "../assets/images/clinical/5.png";
import c6 from "../assets/images/clinical/6.png";
import c7 from "../assets/images/clinical/7.png";
import c8 from "../assets/images/clinical/8.png";
import c9 from "../assets/images/clinical/9.png";
import c10 from "../assets/images/clinical/10.png";
import c11 from "../assets/images/clinical/11.png";
import c12 from "../assets/images/clinical/12.png";
import c13 from "../assets/images/clinical/13.png";
import c14 from "../assets/images/clinical/14.png";
import c15 from "../assets/images/clinical/15.png";
import c16 from "../assets/images/clinical/16.png";
import c17 from "../assets/images/clinical/17.png";
import c18 from "../assets/images/clinical/18.png";
import c19 from "../assets/images/clinical/19.png";
import c20 from "../assets/images/clinical/20.png";
import c21 from "../assets/images/clinical/21.png";
import c22 from "../assets/images/clinical/22.png";
import c23 from "../assets/images/clinical/23.png";
import c24 from "../assets/images/clinical/24.png";
import c25 from "../assets/images/clinical/25.png";
import c26 from "../assets/images/clinical/26.png";
import headerImg from "../assets/images/banners/clinical-excellence.jpg";
import Footer from "./Footer";
import Header from "./Header";

// Placeholder icon for "Advanced Imaging" - the client has not supplied the logo yet.
// To use the real logo: import it (e.g. import advancedImagingLogo from "../assets/images/clinical/27.png")
// and set ADVANCED_IMAGING_LOGO to it; the SVG below is then no longer shown.
const ADVANCED_IMAGING_LOGO = null;

const AdvancedImagingIcon = () => (
  <svg viewBox="0 0 120 120" width="100%" height="140" role="img" aria-label="Advanced Imaging" style={{ padding: 10 }}>
    <rect x="14" y="30" width="92" height="60" rx="10" fill="none" stroke="#499eff" strokeWidth="5" />
    <circle cx="60" cy="60" r="20" fill="none" stroke="#499eff" strokeWidth="5" />
    <circle cx="60" cy="60" r="7" fill="#499eff" />
    <path d="M28 44h12M80 76h12" stroke="#499eff" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const ClinicalExcellent = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      if (!card) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            card.classList.add("show");
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(card);
    });
  }, []);

  const departments = [
    { img: c1, title: "Accident & Emergency Medical Services" },
    { img: c2, title: "Advanced Trauma Care Unit" },
    { img: c3, title: "Andrology & Urology" },
    { img: c4, title: "Arthoplasty & Joint Replacement Surgery" },
    { img: c5, title: "Arthoscopic Surgery & Sports Medicine" },
    { img: c6, title: "Cardiology" },
    { img: c7, title: "Cardiothoracic & Vascular Surgery" },
    { img: c8, title: "Critical Care Medicine" },
    { img: c9, title: "Gastroentrology" },
    { img: c10, title: "Gastrointestinal & HPB Surgery" },
    { img: c11, title: "General Surgery" },
    { img: c12, title: "Gynaecology & Obstetrics" },
    { img: c13, title: "Internal Medicine" },
    { img: c14, title: "Laparoscopic Surgery" },
    { img: c15, title: "Nephrology" },
    { img: c16, title: "Neurology" },
    { img: c17, title: "Neurosurgery & Spine Surgery" },
    { img: c18, title: "Obesity & Bariatric Surgery" },
    { img: c19, title: "Oncology" },
    { img: c20, title: "Orthopaedics" },
    { img: c21, title: "Otorhinolaryngology" },
    { img: c22, title: "Paediatric Cardiology" },
    { img: c23, title: "Pathology & Laboratory Medicine" },
    { img: c24, title: "Plastic Surgery" },
    { img: c25, title: "Radio-diagnosis & Imaging Services" },
    { img: c26, title: "Respiratory Medicine" },
  ];

  return (
    <>
<Header/>
<section className="page-header mt-5">
  <style>{`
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

.page-header__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  
  background: linear-gradient(90deg,  #064972 ,  #064972 ,  #064972 );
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
      text-decoration: none;
    }

    @media (max-width: 768px) {
      .page-header { height: 180px; margin-top: 140px !important; }
      .page-header__bg { top: 0 !important; }
      .page-header__bottom { flex-direction: column; text-align: center; gap: 8px; padding: 15px 20px; align-items: center; }
      .page-header__bottom h3 { font-size: 24px; color: #fff; }
      .thm-breadcrumb { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 4px; }
      .thm-breadcrumb li { font-size: 14px; color: #fff; }
      .thm-breadcrumb li a { font-size: 14px; color: #fff; }
    }

  `}</style>
 
  <div
    className="page-header__bg"
    style={{ backgroundImage: `url(${headerImg})` }}
  ></div>
</section>

 
<section className="containeraa">
  <div className="page-header__bottom">

 
    <h3>Clinical Excellent</h3>
 
    <ul className="thm-breadcrumb list-unstyled">
      <li><a href="/">Home / Clinical Excellent</a></li>
    </ul>

  </div>
</section>

      <style>{`
        .clinical-section {
          padding: 80px 0;
           max-width:1400px;
              margin:0 auto;
          background: linear-gradient(135deg, #0a0f1a, #102039);
          color: #fff;
        }

        .clinical-title {
          font-size: 42px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 10px;
          background: linear-gradient(90deg, #06b6d4, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .clinical-subtitle {
          text-align: center;
          font-size: 16px;
          color: #cfd6e4;
          margin-bottom: 40px;
        }

      .departments-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);  
          gap: 25px;
          padding: 10px;
        }


        .advanced-imaging-grid { grid-template-columns: repeat(6, 1fr); }
        @media (max-width: 1200px) { .advanced-imaging-grid { grid-template-columns: repeat(4, 1fr); } }
        @media (max-width: 900px) { .advanced-imaging-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 600px) { .advanced-imaging-grid { grid-template-columns: repeat(2, 1fr); } }

        .dept-card {
          background: rgba(255,255,255,0.06);
          border-radius: 16px;
          overflow: hidden;
          text-align: center;
          padding-bottom: 16px;
          transition: 0.4s;
          border: 1px solid rgba(255,255,255,0.08);
          cursor: pointer;
          opacity: 0;
          transform: translateY(30px);
        }

        .dept-card.show {
          opacity: 1;
          transform: translateY(0);
        }

          .dept-card img {
            width: 100%;
            height: 140px;              
            object-fit: contain;       
            transition: 0.4s;
            // margin-top: 0px;
            padding: 10px;             
            background: rgba(255,255,255,0.04);
            border-radius: 12px;
          }



        .dept-card:hover img {
          transform: scale(1.08);
        }

        .dept-card h3 {
          font-size: 16px;
          margin-top: 12px;
  
          color: #499effff;
          line-height: 22px;
        }

        .dept-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 35px rgba(175, 27, 27, 0.45);
        }

        @media (max-width: 1200px) {
          .departments-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 900px) {
          .departments-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
          }
        }

        @media (max-width: 600px) {
          .clinical-section {
            padding: 40px 0;
          }
          .clinical-title {
            font-size: 28px;
          }
          .clinical-subtitle {
            font-size: 14px;
            margin-bottom: 25px;
          }
          .departments-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
            padding: 8px;
          }
          .dept-card {
            border-radius: 12px;
            padding-bottom: 10px;
          }
          .dept-card img {
            height: 100px;
            padding: 6px;
          }
          .dept-card h3 {
            font-size: 13px;
            line-height: 1.4;
            margin-top: 8px;
            padding: 0 4px;
          }
        }
      `}</style>
        
      <section className="clinical-section">
        <div className="containerazdd">
          <h2 className="clinical-title">Clinical Excellence</h2>
          <p className="clinical-subtitle">
            World-class expertise across multiple medical specialties
          </p>

          <div className="departments-grid">
            {departments.map((dept, index) => (
              <div
                className="dept-card"
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
              >
                <img src={dept.img} alt={dept.title} />
                <h3>{dept.title}</h3>
              </div>
            ))}
          </div>

          <h2 className="clinical-title" style={{ fontSize: 32, marginTop: 50 }}>Advanced Imaging</h2>
          <div className="departments-grid advanced-imaging-grid">
            <div className="dept-card show">
              {ADVANCED_IMAGING_LOGO ? (
                <img src={ADVANCED_IMAGING_LOGO} alt="Advanced Imaging" />
              ) : (
                <AdvancedImagingIcon />
              )}
              <h3>Advanced Imaging</h3>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
};

export default ClinicalExcellent;
