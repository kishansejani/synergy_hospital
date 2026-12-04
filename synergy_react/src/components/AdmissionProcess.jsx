import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/admissionp.jpg";
import hospitalImg from "../assets/images/package/admission.jpg";
import hospitalImg1 from "../assets/images/package/discharge.jpg";

const AdmissionProcess = () => {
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
            margin-top: 10px;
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
          <h3>Admission Process</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Admission Process
            </li>
          </ul>
        </div>
      </section>
 
      <section className="admission-section">
        <style>{`
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-100px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(100px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes scaleIn {
            from {
              opacity: 0;
              transform: scale(0.8);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @keyframes glow {
            0%, 100% {
              box-shadow: 0 0 30px rgba(20, 162, 163, 0.5);
            }
            50% {
              box-shadow: 0 0 60px rgba(20, 162, 163, 0.9);
            }
          }

          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.05);
              opacity: 0.8;
            }
          }

          @keyframes rotate {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }

          .admission-section {
            padding: 100px 20px;
            background: linear-gradient(180deg, #ffffff 0%, #f0f9ff 100%);
            position: relative;
            overflow: hidden;
          }

          .admission-section::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -10%;
            width: 500px;
            height: 500px;
            background: radial-gradient(circle, rgba(20, 162, 163, 0.1) 0%, transparent 70%);
            border-radius: 50%;
            animation: float 8s ease-in-out infinite;
          }

          .admission-section::after {
            content: '';
            position: absolute;
            bottom: -30%;
            left: -10%;
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, rgba(6, 73, 114, 0.08) 0%, transparent 70%);
            border-radius: 50%;
            animation: float 10s ease-in-out infinite reverse;
          }

          .section-header {
            text-align: center;
            margin-bottom: 80px;
            animation: scaleIn 0.8s ease;
            position: relative;
            z-index: 1;
          }

          .section-header h2 {
            font-size: 52px;
            font-weight: 900;
            background: linear-gradient(135deg, #064972 0%, #14A2A3 50%, #064972 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 20px;
            letter-spacing: -1px;
          }

          .section-header p {
            font-size: 20px;
            color: #64748b;
            max-width: 700px;
            margin: 0 auto;
            line-height: 1.6;
          }

          .process-container {
            max-width: 1400px;
            margin: 0 auto;
            position: relative;
            z-index: 1;
          }

          .process-row {
            display: flex;
            align-items: center;
            gap: 60px;
            margin-bottom: 100px;
            position: relative;
          }

          .process-row.reverse {
            flex-direction: row-reverse;
          }

          .process-image {
            flex: 0 0 45%;
            position: relative;
            animation: slideInLeft 1s ease;
          }

          .process-row.reverse .process-image {
            animation: slideInRight 1s ease;
          }

          .image-wrapper {
            position: relative;
            border-radius: 30px;
            overflow: visible;
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .image-wrapper:hover {
            transform: translateY(-10px);
          }

          /* Animated border gradient */
          .image-wrapper::before {
            content: '';
            position: absolute;
            inset: -4px;
            background: linear-gradient(45deg, #14A2A3, #064972, #14A2A3, #064972);
            background-size: 400% 400%;
            border-radius: 32px;
            z-index: -1;
            animation: gradientShift 3s ease infinite;
            opacity: 0.8;
          }

          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .image-box {
            width: 100%;
            height: 500px;
            background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
            border-radius: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
            box-shadow: 0 30px 70px rgba(0, 0, 0, 0.2);
          }

          /* Animated background shapes */
          .image-box::before {
            content: '';
            position: absolute;
            width: 200px;
            height: 200px;
            background: linear-gradient(135deg, rgba(20, 162, 163, 0.2), rgba(6, 73, 114, 0.2));
            border-radius: 50%;
            top: -50px;
            right: -50px;
            animation: pulse 4s ease-in-out infinite;
          }

          .image-box::after {
            content: '';
            position: absolute;
            width: 150px;
            height: 150px;
            background: linear-gradient(135deg, rgba(6, 73, 114, 0.15), rgba(20, 162, 163, 0.15));
            border-radius: 50%;
            bottom: -30px;
            left: -30px;
            animation: pulse 5s ease-in-out infinite reverse;
          }

          .image-box img {
            width: 85%;
            height: 85%;
            object-fit: cover;
            border-radius: 20px;
            transition: all 0.5s ease;
            position: relative;
            z-index: 2;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
          }

          .image-wrapper:hover .image-box img {
            transform: scale(1.05);
            box-shadow: 0 25px 60px rgba(0, 0, 0, 0.25);
          }

          /* Decorative circles with better animation */
          .decorative-circle {
            position: absolute;
            width: 140px;
            height: 140px;
            border: 4px solid rgba(20, 162, 163, 0.6);
            border-radius: 50%;
            top: 20px;
            left: 20px;
            animation: rotate 20s linear infinite, glow 3s ease-in-out infinite;
            z-index: 3;
          }

          .decorative-circle::before {
            content: '';
            position: absolute;
            width: 20px;
            height: 20px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            border-radius: 50%;
            top: -10px;
            left: 50%;
            transform: translateX(-50%);
            box-shadow: 0 0 20px rgba(20, 162, 163, 0.8);
          }

          .decorative-circle-2 {
            position: absolute;
            width: 100px;
            height: 100px;
            border: 3px solid rgba(6, 73, 114, 0.6);
            border-radius: 50%;
            bottom: 30px;
            right: 30px;
            animation: rotate 15s linear infinite reverse, glow 4s ease-in-out infinite reverse;
            z-index: 3;
          }

          .decorative-circle-2::before {
            content: '';
            position: absolute;
            width: 15px;
            height: 15px;
            background: linear-gradient(135deg, #064972, #14A2A3);
            border-radius: 50%;
            bottom: -8px;
            right: 50%;
            transform: translateX(50%);
            box-shadow: 0 0 15px rgba(6, 73, 114, 0.8);
          }

          /* Floating particles */
          .particle {
            position: absolute;
            width: 8px;
            height: 8px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            border-radius: 50%;
            animation: floatParticle 6s ease-in-out infinite;
            opacity: 0.6;
            z-index: 1;
          }

          .particle:nth-child(1) {
            top: 10%;
            left: 15%;
            animation-delay: 0s;
          }

          .particle:nth-child(2) {
            top: 60%;
            right: 20%;
            animation-delay: 2s;
          }

          .particle:nth-child(3) {
            bottom: 15%;
            left: 25%;
            animation-delay: 4s;
          }

          @keyframes floatParticle {
            0%, 100% {
              transform: translate(0, 0) scale(1);
            }
            33% {
              transform: translate(20px, -30px) scale(1.2);
            }
            66% {
              transform: translate(-20px, 20px) scale(0.8);
            }
          }

          .process-content {
            flex: 1;
            animation: slideInRight 1s ease;
          }

          .process-row.reverse .process-content {
            animation: slideInLeft 1s ease;
          }

          .step-badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: white;
            padding: 10px 25px;
            border-radius: 50px;
            font-weight: 700;
            font-size: 16px;
            margin-bottom: 25px;
            box-shadow: 0 8px 20px rgba(20, 162, 163, 0.3);
            transition: all 0.3s ease;
          }

          .step-badge:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 30px rgba(20, 162, 163, 0.5);
          }

          .step-number {
            width: 35px;
            height: 35px;
            background: white;
            color: #14A2A3;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 900;
            font-size: 18px;
          }

          .process-content h3 {
            font-size: 42px;
            font-weight: 900;
            color: #0f172a;
            margin-bottom: 25px;
            line-height: 1.2;
          }

          .process-content p {
            font-size: 17px;
            line-height: 1.9;
            color: #475569;
            margin-bottom: 20px;
          }

          .highlight-box {
            background: linear-gradient(135deg, rgba(20, 162, 163, 0.08), rgba(6, 73, 114, 0.08));
            border-left: 4px solid #14A2A3;
            padding: 20px 25px;
            border-radius: 12px;
            margin-top: 30px;
          }

          .highlight-box strong {
            color: #14A2A3;
            font-weight: 700;
          }

          .features-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-top: 30px;
          }

          .feature-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 15px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            transition: all 0.3s ease;
          }

          .feature-item:hover {
            transform: translateX(5px);
            box-shadow: 0 6px 20px rgba(20, 162, 163, 0.15);
          }

          .feature-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }

          .feature-icon svg {
            width: 24px;
            height: 24px;
            stroke: white;
            stroke-width: 2;
            fill: none;
          }

          .feature-item span {
            font-size: 15px;
            color: #334155;
            font-weight: 600;
          }

          @media (max-width: 968px) {
            .process-row,
            .process-row.reverse {
              flex-direction: column;
              gap: 40px;
              margin-bottom: 60px;
            }

            .process-image,
            .process-content {
              flex: 0 0 100%;
            }

            .section-header h2 {
              font-size: 36px;
            }

            .process-content h3 {
              font-size: 32px;
            }

            .image-box {
              height: 400px;
            }

            .features-list {
              grid-template-columns: 1fr;
            }

            .decorative-circle {
              width: 100px;
              height: 100px;
            }

            .decorative-circle-2 {
              width: 70px;
              height: 70px;
            }
          }
        `}</style>

        <div className="section-header">
          <h2>Admission & Discharge Made Simple</h2>
          <p>Experience seamless healthcare with our streamlined admission and discharge procedures designed for your comfort and convenience.</p>
        </div>

        <div className="process-container">
          
         
          <div className="process-row">
            <div className="process-image">
              <div className="image-wrapper">
                <div className="image-box">
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="decorative-circle"></div>
                  <div className="decorative-circle-2"></div>
                  <img src={hospitalImg} alt="Admission Process" />
                </div>
              </div>
            </div>

            <div className="process-content">
              <div className="step-badge">
                <div className="step-number">1</div>
                <span>STEP ONE</span>
              </div>
              <h3>Admission Process</h3>
              <p>
                The front office staff at the reception will assist you during the admission process. They will generate a Unique Identification Number (UID) for the patient and all the medical records will be maintained and stored by the hospital for all future reference. They will also draw out an estimate and guide you for selecting the relevant category of room.
              </p>
              
              <div className="features-list">
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M9 11l3 3L22 4" />
                      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                    </svg>
                  </div>
                  <span>UID Generation</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                    </svg>
                  </div>
                  <span>Cost Estimation</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                      <path d="M9 22V12h6v10" />
                    </svg>
                  </div>
                  <span>Room Selection</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24">
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                    </svg>
                  </div>
                  <span>Cashless Option</span>
                </div>
              </div>

              <div className="highlight-box">
                <strong>Important:</strong> In addition, you will be required to make an advance payment. The advance shall be adjusted against the final bill at the time of discharge. Those seeking the cashless route would have to visit the insurance desk / TPA desk for the hospitalisation of the patient. The staff will escort the patient to the allotted room/bed and make you feel comfortable.
              </div>
            </div>
          </div>

          
          <div className="process-row reverse">
            <div className="process-image">
              <div className="image-wrapper">
                <div className="image-box">
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="decorative-circle"></div>
                  <div className="decorative-circle-2"></div>
                  <img src={hospitalImg1} alt="Discharge Process" />
                </div>
              </div>
            </div>

            <div className="process-content">
              <div className="step-badge">
                <div className="step-number">2</div>
                <span>STEP TWO</span>
              </div>
              <h3>Discharge Process</h3>
              <p>
                Your nurse will assist you in the discharge process which may take few hours to complete the process. Once your final bill is generated, you are expected to clear your dues by paying cash or by a credit/debit card. The nurse will hand over your discharge summary and belongings (like thermometer, urinal bedpan, etc. - used during the course of your stay). She will also explain the medications you need to continue after your discharge and any other follow-up instructions. In case you need a medical ambulance to drop you at your home, then please inform your nurse and she will make the necessary arrangement.
              </p>
              
              <div className="features-list">
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                    </svg>
                  </div>
                  <span>Discharge Summary</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24">
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                  </div>
                  <span>Secure Payment</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" />
                    </svg>
                  </div>
                  <span>Care Instructions</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24">
                      <rect x="1" y="3" width="15" height="13" />
                      <path d="M16 8h2a2 2 0 012 2v8a2 2 0 01-2 2H4" />
                      <circle cx="5.5" cy="18.5" r="2.5" />
                      <circle cx="18.5" cy="18.5" r="2.5" />
                    </svg>
                  </div>
                  <span>Ambulance Service</span>
                </div>
              </div>

              <div className="highlight-box">
                <strong>Payment Options:</strong> Final bill payment can be made via cash or credit/debit card. If you need a medical ambulance for transportation home, please inform your nurse in advance.
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default AdmissionProcess;