import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/visitinghours.jpg";

const VisitingHours = () => {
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
            z-index: 1;
          }

          .page-header__bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 14px 20px;
            background: #064972;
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
            margin-top:10px;
            font-weight: 600;
          }

          .thm-breadcrumb li a {
            color: #fff;
             margin-top:10px;
            text-decoration: none;
          }
        `}</style>

        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        ></div>

        <div className="page-header__overlay"></div>
      </section>

    
      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Visiting Hours</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Visiting Hours
            </li>
          </ul>
        </div>
      </section>

     
      <section className="rights-section">
        <style>{`
          .rights-section {
            padding: 50px 20px;
            background: linear-gradient(180deg, #ffffff, #f0f9ff);
          }

          .rights-container {
            max-width: 1200px;
            margin: 0 auto;
          }

          .rights-card {
            background: #fff;
            border-radius: 24px;
            padding: 60px;
            box-shadow: 0 30px 80px rgba(0,0,0,0.1);
            position: relative;
          }

          .rights-card::before {
            content: "";
            position: absolute;
            top: -6px;
            left: 50%;
            transform: translateX(-50%);
            width: 120px;
            height: 6px;
          
            border-radius: 6px;
          }

          .section-header {
            text-align: center;
            margin-bottom: 60px;
          }

          .section-header h2 {
            font-size: 52px;
            font-weight: 900;
            margin-bottom: 15px;
            background: linear-gradient(135deg, #064972, #14A2A3);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .section-header p {
            font-size: 18px;
            color: #475569;
            max-width: 850px;
            margin: 0 auto;
            line-height: 1.8;
          }

          .rights-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }

          .right-item {
            display: flex;
            gap: 20px;
            padding: 25px;
            border-radius: 18px;
            background: linear-gradient(
              135deg,
              rgba(20,162,163,0.08),
              rgba(6,73,114,0.08)
            );
          }

          .right-icon {
            width: 52px;
            height: 52px;
            border-radius: 50%;
            background: linear-gradient(135deg, #14A2A3, #064972);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-weight: 900;
            font-size: 20px;
            flex-shrink: 0;
          }

          .right-text {
            font-size: 16px;
            color: #334155;
            line-height: 1.7;
          }

          .important-note {
            margin-top: 60px;
            padding: 30px;
            background: #064972;
            color: #fff;
            border-radius: 18px;
            text-align: center;
          }

          .important-note strong {
            display: block;
            font-size: 18px;
            margin-bottom: 10px;
          }

          @media (max-width: 768px) {
            .rights-grid {
              grid-template-columns: 1fr;
            }
            .section-header h2 {
              font-size: 34px;
            }
          }
        `}</style>

        <div className="rights-container">
          <div className="rights-card">
            <div className="section-header">
              <h2>Visiting Hours & Guidelines</h2>
              <p>
                We value your family and friends and recognise that they are an
                important part of your recovery. To ensure safety, comfort, and
                privacy for all patients, kindly follow the visiting guidelines
                mentioned below.
              </p>
            </div>

            <div className="rights-grid">
              <div className="right-item">
                <div className="right-icon">1</div>
                <div className="right-text">
                 For the comfort of all our patients, we request you to limit your visitors during visiting hours (Time 05:00pm to 06:30pm)
                </div>
              </div>

              <div className="right-item">
                <div className="right-icon">2</div>
                <div className="right-text">
                  Please note that visitors may be restricted according to a patient’s medical condition and/or special needs.
                </div>
              </div>

            

            
                  <div className="right-item">
                <div className="right-icon">3</div>
                <div className="right-text">
                  At the time of admission, you will be issued passes for attendants and visitors. Please request your attendant and visitors to wear/display these passes while in the hospital premises. In case of loss of the pass, you may get in touch with the Concierge Desk located in the hospital main entrance.
                </div>
              </div>

              <div className="right-item">
                <div className="right-icon">4</div>
                <div className="right-text">
                 Use of mobile phones is prohibited where critical medical equipment and patient monitoring systems are in operation. Please read and follow all posted signs about the usage of cell phones, only in approved areas. If you must use your cell phone in approved areas, please speak in a soft tone so that other patients are not disturbed.
                </div>
              </div>
                <div className="right-item">
                <div className="right-icon">5</div>
                <div className="right-text">
                  Visits by children under the age of 12 are not allowed on patient floors. This is to protect children from catching any infection
                </div>
              </div>

              <div className="right-item">
                <div className="right-icon">6</div>
                <div className="right-text">
                  Sanitise hands before and after visiting.
                </div>
              </div>

            </div>

            <div className="important-note">
              <strong>Patient Visiting Hours</strong>
              Morning: 11:30 AM – 12:30 PM (Visiting Pass Compulsory) <br />
              Evening: 05:00 PM – 06:00 PM (Visiting Pass Compulsory)
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default VisitingHours;
