import React, { useState } from "react";
import hospitalImg from "../assets/images/certificate/fc6dd7b91f1ce9d5618ed1ed0073b32d.png";

const VisionMissionSection = () => {
  const [activeTab, setActiveTab] = useState("vision");

  return (
    <section className="vision-premium-section py-5">
      <style>{`
        .section-title-box {
          text-align: center;
          margin-bottom: 40px;
          position: relative;
          margin-top: 20px;
        }
        .section-title-tagline {
          font-size: 18px;
          font-weight: 750;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 10px;
          display: inline-block;
          text-transform: uppercase;
          animation: pulseTagline 2s infinite ease-in-out;
        }
        .section-title-heading {
          font-size: 36px;
          font-weight: 700;
          line-height: 1.3;
          color: #0C3A42;
          background: linear-gradient(90deg, #000000ff, #009C9C);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .section-title-underline {
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #00A5A5, #0077FF);
          margin: 14px auto 0;
          border-radius: 10px;
        }
        @keyframes pulseTagline {
          0% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); opacity: 0.9; }
        }
        .vision-premium-section {
          background: linear-gradient(135deg,#eef7ff,#e3f2fd,#f0faff);
          position: relative;
          overflow: hidden;
          max-width: 1400px;
          margin: 0 auto;
        }
        .vision-premium-section::before {
          content: "";
          position: absolute;
          width: 180px;
          height: 180px;
          background: rgba(91, 171, 255, 0.15);
          top: 10%;
          left: -50px;
          filter: blur(80px);
        }
        .vision-premium-section::after {
          content: "";
          position: absolute;
          width: 200px;
          height: 200px;
          background: rgba(0, 200, 255, 0.15);
          bottom: 5%;
          right: -60px;
          filter: blur(90px);
        }
        .vision-wrapper {
          display: flex;
          align-items: flex-start;
          gap: 50px;
          flex-wrap: wrap;
        }
        .vision-img {
          position: relative;
          margin-left: 20px;
          flex: 1;
          min-width: 320px;
          max-width: 500px;
        }
        .image-glow {
          position: absolute;
          top: -20px;
          left: -20px;
          width: 105%;
          height: 105%;
          background: radial-gradient(rgba(0,150,255,0.25), transparent 70%);
          filter: blur(50px);
          z-index: -1;
        }
        .vision-img img {
          width: 100%;
          border-radius: 22px;
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
          border: 3px solid rgba(255,255,255,0.5);
          animation: floatImage 5s ease-in-out infinite;
        }
        @keyframes floatImage {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        .vision-content {
          padding: 20px 45px;
          border-radius: 25px;
          flex: 1.5;
          min-width: 320px;
          backdrop-filter: blur(12px);
          position: relative;
        }
        .tab-buttons-container {
          display: flex;
          gap: 15px;
          margin-bottom: 30px;
          border-bottom: 2px solid rgba(0, 165, 165, 0.15);
          padding-bottom: 12px;
        }
        .tab-btn {
          background: transparent;
          border: none;
          outline: none;
          font-size: 18px;
          font-weight: 600;
          color: #64748b;
          padding: 8px 24px;
          cursor: pointer;
          position: relative;
          transition: all 0.3s ease;
          border-radius: 8px;
        }
        .tab-btn:hover {
          color: #008f8f;
          background: rgba(0, 165, 165, 0.05);
        }
        .tab-btn.active {
          color: #00A5A5;
          font-weight: 700;
          background: rgba(0, 165, 165, 0.1);
        }
        .tab-btn.active::after {
          content: "";
          position: absolute;
          bottom: -14px;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, #00A5A5, #0077FF);
          border-radius: 3px;
        }
        .tab-pane-content {
          animation: fadeIn 0.4s ease-in-out;
          color: #222;
          font-size: 17px;
          line-height: 1.8;
        }
        .values-list {
          list-style: none;
          padding: 0;
          margin: 20px 0 0 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .value-item {
          background: #ffffff;
          padding: 14px 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.02);
          border-left: 4px solid #00A5A5;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          transition: all 0.3s ease;
        }
        .value-item:hover {
          transform: translateX(6px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.06);
          background: #fdfeff;
          border-left-color: #0077FF;
        }
        .value-bullet {
          min-width: 10px;
          width: 10px;
          height: 10px;
          background: linear-gradient(135deg, #00A5A5, #0077FF);
          border-radius: 50%;
          margin-top: 8px;
          display: inline-block;
        }
        .value-text {
          color: #334155;
          font-size: 15.5px;
          line-height: 1.6;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media(max-width: 991px) {
          .vision-wrapper {
            flex-direction: column;
            text-align: center;
            gap: 30px;
          }
          .vision-img {
            margin-left: 0;
            display: flex;
            justify-content: center;
            width: 100%;
            padding: 0 15px;
          }
          .vision-img img {
            max-width: 100%;
            height: auto;
          }
          .vision-content {
            padding: 20px;
            text-align: left;
            width: 100%;
          }
          .tab-buttons-container {
            justify-content: center;
          }
          .value-item:hover {
            transform: none;
          }
        }
      `}</style>
      <div className="containerpl">
        <div className="section-title-box">
          <h6 className="section-subtitle">
            <span className="icon-medical"></span>Our Vision & Mission
          </h6>
          <h2 className="section-title-heading">
            Our Commitment to Excellence
          </h2>
          <div className="section-title-underline"></div>
        </div>
        <div className="vision-wrapper">
          <div className="vision-img">
            <div className="image-glow"></div>
            <img src={hospitalImg} alt="Vision" />
          </div>
          <div className="vision-content">
            <div className="tab-buttons-container">
              <button
                className={`tab-btn ${activeTab === "vision" ? "active" : ""}`}
                onClick={() => setActiveTab("vision")}
              >
                Vision
              </button>
              <button
                className={`tab-btn ${activeTab === "mission" ? "active" : ""}`}
                onClick={() => setActiveTab("mission")}
              >
                Mission
              </button>
              <button
                className={`tab-btn ${activeTab === "values" ? "active" : ""}`}
                onClick={() => setActiveTab("values")}
              >
                Values
              </button>
            </div>

            {activeTab === "vision" && (
              <div className="tab-pane-content">
                <p>
                  Passion for service, confidence of excellence and motivated for patient care, this is the benchmark practise we aim to create.
                </p>
              </div>
            )}

            {activeTab === "mission" && (
              <div className="tab-pane-content">
                <p>
                  Synergy Hospital has a mission to bring together talent and contemporary expertise to deliver outstanding healthcare services to the community.
                </p>
              </div>
            )}

            {activeTab === "values" && (
              <div className="tab-pane-content">
                <p style={{ fontWeight: "600", color: "#0C3A42", marginBottom: "15px" }}>
                  Honesty, Excellence, Accountability, Respect, Teamwork, Innovation, Learnings and You as focus (Heartily)
                </p>
                <ul className="values-list">
                  <li className="value-item">
                    <span className="value-bullet"></span>
                    <span className="value-text">Honesty embodies transparency and truthfulness; we deal in trustworthy manners with all.</span>
                  </li>
                  <li className="value-item">
                    <span className="value-bullet"></span>
                    <span className="value-text">We excel in whatever we do, clinical or service.</span>
                  </li>
                  <li className="value-item">
                    <span className="value-bullet"></span>
                    <span className="value-text">We remain responsible for our actions and shall strive to achieve satisfaction.</span>
                  </li>
                  <li className="value-item">
                    <span className="value-bullet"></span>
                    <span className="value-text">We respect all for not what they are but what more they can do as a partner.</span>
                  </li>
                  <li className="value-item">
                    <span className="value-bullet"></span>
                    <span className="value-text">The strength of the Team characteristics the outcome.</span>
                  </li>
                  <li className="value-item">
                    <span className="value-bullet"></span>
                    <span className="value-text">We lead by innovative practise that reduces cost and increase productivity.</span>
                  </li>
                  <li className="value-item">
                    <span className="value-bullet"></span>
                    <span className="value-text">Learning is a continuous process that has the ability to redefine our capabilities and create a competitive edge.</span>
                  </li>
                  <li className="value-item">
                    <span className="value-bullet"></span>
                    <span className="value-text">You as our customer is the prime focus of our existence, we need us to be together to achieve our mission.</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;

