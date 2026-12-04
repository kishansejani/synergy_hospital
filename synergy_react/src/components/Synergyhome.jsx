import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import Header from "./Header";
import Footer from "./Footer";
import BannerSlider from "./BannerSlider";
import ServicesOne from "./ServicesOne";
import HealthCheckup from "./Healthcheckup";
import Feature from "./Feature";
import About from "./About";
import Brand from "./Brand";
// import Project from "./Project";
import Faq from "./Faq";
import VideoTestimonial from "./VideoTestimonial";
import Blog from "./Blog";
import Doctor from "./Doctor";
import Tpa from "./Tpa";
import AppointmentForm from "./AppointmentForm";

const Synergyhome = () => {
  const [showButton, setShowButton] = useState(false);

   
  useEffect(() => {
    if (window.location.hash === "#about") {
      setTimeout(() => {
        const aboutSection = document.querySelector("#about");
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 400);
    }
  }, []);

 
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 300) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

   
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      
      <style>
        {`
          html {
            scroll-behavior: smooth;
          }

          /* Custom Scrollbar */
          .homepage::-webkit-scrollbar {
            width: 10px;
          }
          .homepage::-webkit-scrollbar-track {
            background: #e8fafa;
            border-radius: 10px;
          }
          .homepage::-webkit-scrollbar-thumb {
            background: #14A2A3;
            border-radius: 10px;
          }
          .homepage::-webkit-scrollbar-thumb:hover {
            background: #0e7c7d;
          }

          /* Bounce In Animation */
          @keyframes bounceIn {
            0% { transform: translateY(40px); opacity: 0; }
            60% { transform: translateY(-10px); opacity: 1; }
            80% { transform: translateY(5px); }
            100% { transform: translateY(0); }
          }

          /* Neon Glow Hover */
          .scroll-top-btn:hover {
            box-shadow: 0 0 20px rgba(20,162,163,0.8), 0 0 35px rgba(20,162,163,0.4);
            transform: scale(1.15);
          }

          /* Pulse Shadow Effect */
          @keyframes pulse {
            0% { box-shadow: 0 0 5px rgba(20,162,163,0.4); }
            50% { box-shadow: 0 0 15px rgba(20,162,163,0.8); }
            100% { box-shadow: 0 0 5px rgba(20,162,163,0.4); }
          }

          .scroll-top-btn {
            animation: bounceIn 0.6s ease-out, pulse 1.8s infinite;
          }
        `}
      </style>

       
      <div
        className="homepage"
        style={{
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#fff",
          color: "#000",
          overflowX: "hidden",
        }}
      >
        <Header />

<br/>
      {/* ===== Banner Section ===== */}
  <BannerSlider />


  {/* ===== Service One Section ===== */}
  <ServicesOne />

  {/* ===== Feature Section ===== */}
  <Feature />
  
   {/* ===== Doctor Section ===== */}
  <Doctor />
  
  {/* ===== Helth Checkup Section ===== */}
  <HealthCheckup />





 

  {/* ===== Brand Section ===== */}
  <Brand />

    {/* ===== Tpa Insurace Section ===== */}
  <Tpa />

  {/* ===== Project Section ===== 
<div id="project">
  <Project />
</div> */}

    {/* ===== Faq Section ===== */}
    <Faq />    

  {/* ===== Testimonial Section ===== */}
    <VideoTestimonial />

  {/* ===== Blog Section ===== */}
    <Blog />

    {/* ===== Appointment Section ===== */}
<div id="appointment-section">
  <AppointmentForm />
</div>

        <Footer />

         
        {showButton && (
          <button
            onClick={scrollToTop}
            className="scroll-top-btn"
            style={{
              position: "fixed",
              bottom: "30px",
              left: "30px",    
              background: "#14A2A3",
              border: "none",
              color: "#fff",
              borderRadius: "50%",
              width: "55px",
              height: "55px",
              fontSize: "22px",
              cursor: "pointer",
              zIndex: 1000,
              transition: "0.3s ease",
            }}
          >
            <FaArrowUp />
          </button>
        )}
      </div>
    </>
  );
};

export default Synergyhome;
