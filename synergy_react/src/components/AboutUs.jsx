import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import headerImg from "../assets/images/package/abouts.jpg";
import hospitalImg from "../assets/images/certificate/fc6dd7b91f1ce9d5618ed1ed0073b32d.png";
import About from "./About";
import FacilitiesSection from "./FacilitiesSection";
import SpecialitySection from "./SpecialitySection";
import ManagementTeam from "./ManagementTeam";
import IntroductionSection from "./IntroductionSection";
import NabhSection from "./NabhSection";
import InfrastructureSection from "./InfrastructureSection";
import VisionMissionSection from "./VisionMissionSection";

const AboutUs = () => {
  return (
    <>
      <div 
        className="about-us-page" 
        style={{ 
          overflowX: "hidden", 
          width: "100%",
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#fff",
          color: "#000"
        }}
      >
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
    }

  `}</style>
          <div
            className="page-header__bg"
            style={{
              backgroundImage: `url(${headerImg})`,
            }}
          ></div>
        </section>

        <section className="breadcrumb-section">
          <div className="page-header__bottom">
            <h3>About Us</h3>
            <ul className="thm-breadcrumb list-unstyled">
              <li><a href="/">Home / About Us</a></li>
            </ul>
          </div>
        </section>

        {/* INTRODUCTION SECTION */}
        <section id="introduction" style={{ scrollMarginTop: "200px" }}>
          <IntroductionSection />
        </section>

        {/* VISION MISSION SECTION */}
        <VisionMissionSection />

        {/* ABOUT SECTION (Restored) */}
        <About />

        {/* SPECIALITY SECTION (Restored) */}
         

        {/* MANAGEMENT TEAM SECTION */}
        <section id="management" style={{ scrollMarginTop: "200px" }}>
          <ManagementTeam />
        </section>

        {/* NABH AND DIGITAL NABH SECTION */}
        <section id="accrediations" style={{ scrollMarginTop: "200px" }}>
          <NabhSection />
        </section>

        {/* INFRASTRUCTURE SECTION (Restored) */}
        <InfrastructureSection />

        {/* FACILITIES SECTION */}
        <section id="infrastructure" style={{ scrollMarginTop: "200px" }}>
          <FacilitiesSection />
        </section>

        <Footer />
      </div>

      <style>{`
        .section-subtitle, .section-subtitles {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
          display: inline-block;
        }
        .section-subtitles { margin-left: 250px; }
        .section-title { font-size: 32px; font-weight: 700; margin-bottom: 20px; }

        @media (max-width: 768px) {
          .page-header { height: 220px; margin-top: 140px !important; }
          .page-header__bg { top: 0 !important; }
          .page-header__bottom { flex-direction: column; text-align: center; gap: 8px; padding: 15px 20px; }
          .page-header__bottom h3 { font-size: 24px; color: #fff; }
          .thm-breadcrumb li a { font-size: 14px; color: #fff; }
          .section-subtitles { margin-left: 0 !important; display: block; text-align: center; width: 100%; }
          .section-title { font-size: 26px; text-align: center; }
          .infrastructure-section { padding: 20px 15px; }
        }
      `}</style>
    </>
  );
};

export default AboutUs;
