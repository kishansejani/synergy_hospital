import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/Emergency Ward.jpg";
import emergencyImg from "../assets/images/package/ambulance.jpg";

const EmergencyServices = () => {
  return (
    <>
      <Header />

      <section className="page-header mt-5">
        <style>{` 
          .page-header {
            position: relative;
            overflow: hidden;
            height: 440px;
          }
          .page-header__bg {
            position: absolute;
            top: 100px;
            left: 0;
            right: 0;
            bottom: 0;
            background-size: cover;
            background-position: center;
            z-index: -1;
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
            text-decoration: none;
          }
        `}</style>

        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        ></div>
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Emergency Services</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Emergency Services
            </li>
          </ul>
        </div>
      </section>

     
      <section className="admission-section">
        <style>{`
          .admission-section {
            padding: 100px 20px;
            background: linear-gradient(180deg, #ffffff 0%, #f0f9ff 100%);
          }

          .section-header {
            text-align: center;
            margin-bottom: 80px;
          }

          .section-header h2 {
            font-size: 52px;
            font-weight: 900;
            background: linear-gradient(135deg, #064972 0%, #14A2A3 50%, #064972 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .section-header p {
            font-size: 20px;
            color: #64748b;
            max-width: 800px;
            margin: 20px auto 0;
            line-height: 1.7;
          }

          .process-row {
            display: flex;
            gap: 60px;
            align-items: center;
            max-width: 1300px;
            margin: 0 auto;
          }

          .process-image {
            flex: 0 0 45%;
          }

          .image-wrapper {
            border-radius: 30px;
            overflow: hidden;
            box-shadow: 0 25px 60px rgba(0,0,0,0.15);
          }

          .image-box {
            height: 450px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .image-box img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .process-content {
            flex: 1;
          }

          .process-content h3 {
            font-size: 42px;
            font-weight: 900;
            color: #0f172a;
            margin-bottom: 25px;
          }

          .process-content p {
            font-size: 17px;
            line-height: 1.9;
            color: #475569;
            margin-bottom: 20px;
          }

          .highlight-box {
            background: linear-gradient(135deg, rgba(20,162,163,0.1), rgba(6,73,114,0.1));
            border-left: 4px solid #14A2A3;
            padding: 25px;
            border-radius: 12px;
            margin-top: 30px;
          }

          .features-list {
            display: grid;
            grid-template-columns: repeat(2,1fr);
            gap: 15px;
            margin-top: 30px;
          }

          .feature-item {
            background: #fff;
            padding: 15px;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            font-weight: 600;
          }

          @media (max-width: 968px) {
            .process-row {
              flex-direction: column;
            }
            .section-header h2 {
              font-size: 36px;
            }
          }
        `}</style>

        <div className="section-header">
          <h2>24×7 Emergency & Trauma Care</h2>
          <p>
            Immediate, expert medical care when every second counts — delivered
            with speed, compassion, and excellence.
          </p>
        </div>

        <div className="process-row">
          <div className="process-image">
            <div className="image-wrapper">
              <div className="image-box">
                <img src={emergencyImg} alt="Emergency Services" />
              </div>
            </div>
          </div>

          <div className="process-content">
            <h3>Always Ready. Always Reliable.</h3>

            <p>
              At <strong>Synergy Superspeciality Hospital</strong>, our Emergency
              Services operate <strong>24×7</strong> to provide immediate and
              life-saving medical care during critical situations. We understand
              that emergencies demand swift action, accurate diagnosis, and
              experienced clinical judgment.
            </p>

            <p>
              Our fully equipped <strong>Emergency & Trauma Care Unit</strong> is
              staffed round the clock by highly skilled emergency physicians,
              trained nursing personnel, and on-call specialists across multiple
              super-specialities. Advanced medical technology enables rapid
              assessment, stabilization, and timely intervention.
            </p>

            <div className="features-list">
              <div className="feature-item">Cardiac Emergencies</div>
              <div className="feature-item">Stroke Management</div>
              <div className="feature-item">Accidents & Trauma</div>
              <div className="feature-item">Respiratory Distress</div>
              <div className="feature-item">Neurological Emergencies</div>
              <div className="feature-item">Surgical Emergencies</div>
            </div>

            <div className="highlight-box">
              <strong>Integrated Care:</strong> Seamless coordination with ICU,
              Cath Lab, Operation Theatres, Radiology & Laboratory Services
              ensures faster diagnosis and life-saving treatment without delay.
              Patient safety, comfort, and transparent communication remain our
              highest priorities.
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default EmergencyServices;
