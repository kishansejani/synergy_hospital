import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/visitinghours.jpg";
 

import otImage1 from "../assets/images/images/OPERATION 1.jpg";
import otImage2 from "../assets/images/images/OPERATION 2.jpg";
import otImage3 from "../assets/images/images/OPERATION 3.jpg";

 
import pathologyImage1 from "../assets/images/images/Pathology Lab.jpg";
import pathologyImage2 from "../assets/images/images/Physiotherapy.jpg";
import pathologyImage3 from "../assets/images/images/Neuro Lab.jpg";

 
import radiologyImage1 from "../assets/images/images/MRI.jpg";
import radiologyImage2 from "../assets/images/images/CT SCAN.jpg";
import radiologyImage3 from "../assets/images/images/X-ray.jpg";
import radiologyImage4 from "../assets/images/images/4D Echo.jpg";
import radiologyImage5 from "../assets/images/images/Mammography.jpg";

 
import cathLabImage1 from "../assets/images/images/Siemens Cath Lab.jpg";
import cathLabImage2 from "../assets/images/images/GE Cath Lab.jpg";
import cathLabImage3 from "../assets/images/images/4D Echo.jpg";
import cathLabImage4 from "../assets/images/images/TMT.jpg";

 
import opdImage1 from "../assets/images/images/HCP.jpg";
import opdImage2 from "../assets/images/images/OPD Area.jpg";
import opdImage3 from "../assets/images/images/Pharmacy.jpg";

import medical1 from "../assets/images/images/CRRT - SYNERGY.jpg";
import medical2 from "../assets/images/images/ECMO.jpg";
import medical3 from "../assets/images/images/bas011-5008s.jpg";

const Equipment = () => {
  const [activeSection, setActiveSection] = useState("ot");

  const sections = {
    ot: {
      number: 1,
      title: "Modular Operation Theatres",
      description:
        "5 Modular Operation Theatres and Endoscopy Unit are designed to provide best clinical outcomes due to its features like Class 100 HEPA integrated laminar airflow, modular design and optimum space utilisation. It is supported by adequate infrastructure backup to handle all critical surgeries. The trained staffs have a collaborative approach to maximise patient comfort and quick recovery. The team consists of Nursing Staff,Technicians, Physiotherapists and experienced Doctors.",
      images: [
        {
          src: otImage1,
          title: "Operation Theatre",
          
        },
        {
          src: otImage2,
          title: "Operation Theatre",
          
        },
        {
          src: otImage3,
          title: "Operation Theatre",
         
        },
      ],
    },
    pathology: {
      number: 2,
      title: "Pathology Laboratory",
      description:
        "Performing blood investigations with latest machines of Siemens with accuracy and perfection of the reports. Supported with Neuro Lab and Rehab Centre for better outcome of the patient.",
      images: [
        {
          src: pathologyImage1,
          title: "Pathology Lab",
          
        },
        {
          src: pathologyImage2,
          title: "Neurology Lab",
         
        },
        {
          src: pathologyImage3,
          title: "Rehab Centre",
         
        },
      ],
    },
    radiology: {
      number: 3,
      title: "Radiology & Imaging",
      description:
        "The diagnostics include Radiology and Imaging services with Siemens make Magnetom Sempra 1.5 Tesla, GE make 32 Slice CT Scan machine and Fixed Digital X Ray Machine. For the purpose of Mobile X ray and OT Radiology, Image intensifiers and Portable X Ray equipments are available. For imaging services a dedicated Radiology complex is available with Colour doppler and Ultrasound facility. This Complex is designed adjacent to the Emergency department to provide quick and efficient diagnostic services especially in emergency cases.",
      images: [
        {
          src: radiologyImage1,
          title: "MRI",
         
        },
        {
          src: radiologyImage2,
          title: "CT Scan",
         
        },
        {
          src: radiologyImage3,
          title: "X-Ray",
           
        },
        {
          src: radiologyImage4,
          title: "USG P9",
           
        },
        {
          src: radiologyImage5,
          title: "Mammography",
           
        },
      ],
    },
    cathlab: {
      number: 4,
      title: "Advanced Cath Lab",
      description:
        "Advance two Cath Labs of Siemens & GE make Cath Lab with latest technology, which can help perform complex adult and paediatric cardiac and peripheral vascular and neurology procedures has been installed. In addition the Cardiology sciences team of 7 doctors and Neuroscience team of 4 doctors have wide ranging experience in managing complex cases, ably assisted by the ICU setup and diagnostic support.",
      images: [
        {
          src: cathLabImage1,
          title: "Philips Azurion 7 C20",
          details:
            "The Philips Azurion 7 C20 is an advanced image-guided therapy system used in cath labs for procedures like interventional cardiology & neurology and compatible for CT scan procedures too.",
        },
        {
          src: cathLabImage2,
          title: "GE Latest Cath Lab",
          details:
            "GE Make latest Cath Lab very well supported in Cardiology as well Neurology Procedures.",
        },
      ],
      subsection: {
        title: "Non Invasive Equipments",
        
        images: [
          {
            src: cathLabImage3,
            title: "GE make Adavanced 4D Echo",
          },
          {
            src: cathLabImage4,
            title: "GE make TMT",
          },
        ],
      },
    },
    opd: {
      number: 5,
      title: "OPD Consultation & Health Check-up",
      description:
        "OPD Consultation is designed to facilitate smooth patient flow and ensure privacy, comfort, and efficiency and Health Check-up Lounge for corporate & insurance clients as well as individual clients to promote good health and preserve a healthy living style. This is serviced by experienced staff and doctors across all specialities to provide individualised healthcare management plan for optimum lifestyle.",
      images: [
        {
          src: opdImage1,
          title: "Health Check-up Lounge",
         
        },
        {
          src: opdImage2,
          title: "Patient Waiting Area",
          
        },
        {
          src: opdImage3,
          title: "OPD Pharmacy",
          
        },
      ],
    },
     Medical: {
      number: 6,
      title: "Medical",
      
      images: [
        {
          src: medical1,
          title: "CRRT",
         
        },
        {
          src: medical2,
          title: "ECMO",
          
        },
        {
          src: medical3,
          title: "HDF",
          
        },
      ],
    },
  };

  const currentSection = sections[activeSection];

  return (
    <>
      <Header />

      
      <section className="page-header mt-5">
        <style>{`
          .page-header {
            position: relative;
            height: 440px;
            overflow: hidden;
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
            transition: transform 0.3s ease;
          }

       

          .page-header__overlay {
            position: absolute;
            inset: 0;
            background: rgba(6, 73, 114, 0.55);
          }

          .page-header__content {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            text-align: center;
            padding: 0 20px;
            z-index: 1;
          }

          .page-header__bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 14px 20px;
            background: linear-gradient(90deg, #064972, #064972);
            color: #fff;
          }

          .page-header__bottom h3 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
          }

          .thm-breadcrumb li {
            display: inline-block;
            font-size: 16px;
            margin-top: 10px;
            font-weight: 600;
          }

          .thm-breadcrumb li a {
            color: #fff;
            margin-top: 10px;
            text-decoration: none;
            transition: color 0.3s ease;
          }

          .thm-breadcrumb li a:hover {
            color: #14A2A3;
          }

          @media (max-width: 768px) {
            .page-header__bottom {
              flex-direction: column;
              gap: 6px;
              align-items: flex-start;
            }
            .page-header__bottom h3 {
              font-size: 24px;
            }
          }
        `}</style>

        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        ></div>

        <div className="page-header__overlay"></div>

        <div className="page-header__content"></div>
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Our Equipment & Facilities</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Equipment
            </li>
          </ul>
        </div>
      </section>

     
      <section className="equipment-nav">
        <style>{`
          .equipment-nav {
            padding: 50px 20px 30px;
            background: linear-gradient(180deg, #f0f9ff, #ffffff);
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          }

          .nav-container {
            max-width: 1200px;
            margin: 0 auto;
          }

          .nav-buttons {
            display: flex;
            gap: 15px;
            justify-content: center;
            flex-wrap: wrap;
          }

          .nav-btn {
            padding: 16px 32px;
            background: #fff;
            color: #064972;
            border: 2px solid #e2e8f0;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          }

          .nav-btn:hover {
           background: #fff;
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgb(20, 163, 163);
            border-color: #14A2A3;
            color: #14A2A3;
          }

          .nav-btn.active {
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            border-color: transparent;
            box-shadow: 0 8px 30px rgba(20, 162, 163, 0.4);
          }

          @media (max-width: 768px) {
            .equipment-nav {
              padding: 30px 15px 20px;
            }
            .nav-btn {
              padding: 12px 20px;
              font-size: 14px;
            }
          }
        `}</style>

        <div className="nav-container">
          <div className="nav-buttons">
         <button
  className={`nav-btn ${activeSection === "ot" ? "active" : ""}`}
  onClick={() => setActiveSection("ot")}
>
  <i className="fas fa-procedures"></i> Operation Theatre
</button>

<button
  className={`nav-btn ${activeSection === "pathology" ? "active" : ""}`}
  onClick={() => setActiveSection("pathology")}
>
  <i className="fas fa-vials"></i> Pathology Lab
</button>

<button
  className={`nav-btn ${activeSection === "radiology" ? "active" : ""}`}
  onClick={() => setActiveSection("radiology")}
>
  <i className="fas fa-x-ray"></i> Radiology
</button>

<button
  className={`nav-btn ${activeSection === "cathlab" ? "active" : ""}`}
  onClick={() => setActiveSection("cathlab")}
>
  <i className="fas fa-heartbeat"></i> Cath Lab
</button>

<button
  className={`nav-btn ${activeSection === "opd" ? "active" : ""}`}
  onClick={() => setActiveSection("opd")}
>
  <i className="fas fa-user-md"></i> OPD Consultation
</button>

<button
  className={`nav-btn ${activeSection === "Medical" ? "active" : ""}`}
  onClick={() => setActiveSection("Medical")}
>
  <i className="fas fa-briefcase-medical"></i> Medical Facilities
</button>

          </div>
        </div>
      </section>

     
      <section className="equipment-content">
        <style>{`
          .equipment-content {
            padding: 60px 20px 100px;
            background: linear-gradient(180deg, #ffffff, #f0f9ff, #ffffff);
            min-height: 600px;
          }

          .content-container {
            max-width: 1200px;
            margin: 0 auto;
            animation: fadeIn 0.5s ease-in-out;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .section-header {
            text-align: center;
            margin-bottom: 50px;
          }

          .section-number {
            display: inline-block;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            border-radius: 50%;
            font-size: 28px;
            font-weight: 900;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            box-shadow: 0 10px 30px rgba(20, 162, 163, 0.3);
          }

          .section-title {
            font-size: 42px;
            font-weight: 900;
            background: linear-gradient(135deg, #064972 0%, #14A2A3 50%, #064972 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 20px;
          }

          .section-description {
            font-size: 18px;
            color: #475569;
            line-height: 1.9;
            max-width: 900px;
            margin: 0 auto;
            padding: 0 20px;
          }

          .images-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 35px;
            margin-top: 50px;
          }

          .image-card {
            background: #fff;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
            transition: all 0.4s ease;
            border: 2px solid transparent;
          }

          .image-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 25px 60px rgba(20, 162, 163, 0.25);
            border-color: #14A2A3;
          }

          .image-wrapper {
            position: relative;
            width: 100%;
            height: 280px;
            background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
            overflow: hidden;
          }

          .image-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
          }

          .image-card:hover img {
            transform: scale(1.1);
          }

          .image-content {
            padding: 25px;
          }

          .image-title {
            font-size: 20px;
            font-weight: 800;
            color: #064972;
            margin-bottom: 12px;
            line-height: 1.3;
          }

          .image-details {
            font-size: 15px;
            color: #64748b;
            line-height: 1.7;
          }

          .subsection {
            margin-top: 60px;
            padding: 40px;
            background: linear-gradient(135deg, rgba(6, 73, 114, 0.05), rgba(20, 162, 163, 0.05));
            border-radius: 20px;
            border-left: 5px solid #14A2A3;
          }

          .subsection-title {
            font-size: 28px;
            font-weight: 800;
            color: #064972;
            margin-bottom: 30px;
            display: flex;
            align-items: center;
            gap: 15px;
          }

          .subsection-title::before {
            content: "";
            width: 6px;
            height: 35px;
            background: linear-gradient(180deg, #14A2A3, #064972);
            border-radius: 3px;
          }

          @media (max-width: 768px) {
            .section-title {
              font-size: 32px;
            }
            .section-description {
              font-size: 16px;
            }
            .images-grid {
              grid-template-columns: 1fr;
              gap: 25px;
            }
            .subsection {
              padding: 25px 20px;
            }
          }
        `}</style>

        <div className="content-container" key={activeSection}>
          <div className="section-header">
            <div className="section-number">{currentSection.number}</div>
            <h2 className="section-title">{currentSection.title}</h2>
            <p className="section-description">{currentSection.description}</p>
          </div>

          <div className="images-grid">
            {currentSection.images.map((image, index) => (
              <div className="image-card" key={index}>
                <div className="image-wrapper">
                  <img src={image.src} alt={image.title} />
                </div>
                <div className="image-content">
                  <h3 className="image-title">{image.title}</h3>
                  {image.details && (
                    <p className="image-details">{image.details}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {currentSection.subsection && (
            <div className="subsection">
              <h3 className="subsection-title">
                {currentSection.subsection.title}
              </h3>
              <div className="images-grid">
                {currentSection.subsection.images.map((image, index) => (
                  <div className="image-card" key={index}>
                    <div className="image-wrapper">
                      <img src={image.src} alt={image.title} />
                    </div>
                    <div className="image-content">
                      <h3 className="image-title">{image.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Equipment;