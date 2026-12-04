import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/rules.jpg";

const HospitalRules = () => {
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
            background-size: cover;
            background-position: center;
            z-index: -1;
          }
          .page-header__overlay {
            position: absolute;
            inset: 0;
            background: rgba(6,73,114,0.55);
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
            font-weight: 600;
             margin-top: 10px;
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
        <div className="page-header__overlay"></div>
      </section>

     
      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Hospital Rules</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Hospital Rules
            </li>
          </ul>
        </div>
      </section>

       
      <section className="rules-section">
        <style>{`
          .rules-section {
            padding: 50px 20px;
            background: linear-gradient(180deg, #ffffff, #f0f9ff);
          }
          .rules-container {
            max-width: 1200px;
            margin: 0 auto;
          }
          .rules-card {
            background: #fff;
            border-radius: 24px;
            padding: 40px;
            box-shadow: 0 30px 80px rgba(0,0,0,0.1);
          }
          .rules-header {
            text-align: center;
            margin-bottom: 50px;
          }
          .rules-header h2 {
            font-size: 48px;
            font-weight: 900;
            background: linear-gradient(135deg, #064972, #14A2A3);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .rules-header p {
            font-size: 18px;
            color: #475569;
            max-width: 850px;
            margin: 0 auto;
          }
          .rules-list {
            display: grid;
           grid-template-columns: 1fr; 
            gap: 10px;
          }
          .rule-item {
            display: flex;
            gap: 18px;
            padding: 12px;
            background: linear-gradient(
              135deg,
              rgba(20,162,163,0.08),
              rgba(6,73,114,0.08)
            );
            border-radius: 18px;
          }
          .rule-number {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }
          .rule-text {
            font-size: 16px;
            margin-top: 8px;
            color: #334155;
            line-height: 1.7;
          }
          .rules-note {
            margin-top: 60px;
            padding: 30px;
            background: #064972;
            color: #fff;
            border-radius: 18px;
            text-align: center;
          }
          @media (max-width: 768px) {
            .rules-list {
              grid-template-columns: 1fr;
            }
            .rules-header h2 {
              font-size: 34px;
            }
          }
        `}</style>

        <div className="rules-container">
          <div className="rules-card">
            <div className="rules-header">
              <h2>General Hospital Rules</h2>
              <p>
                To ensure safety, hygiene, and smooth functioning of hospital
                services, patients and visitors are requested to strictly follow
                the rules mentioned below.
              </p>
            </div>

            <div className="rules-list">
              <div className="rule-item">
                <div className="rule-number">1</div>
                <div className="rule-text">
                  Bringing outside food for patients or relatives is strictly
                  prohibited.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">2</div>
                <div className="rule-text">
                  Relatives may have food only at the hospital canteen, which is
                  open from <strong>7:30 AM to 9:30 PM</strong>.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">3</div>
                <div className="rule-text">
                  Flowers and fruits are not allowed inside hospital premises.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">4</div>
                <div className="rule-text">
                  Photography and videography inside the hospital premises are
                  strictly prohibited.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">5</div>
                <div className="rule-text">
                  Please do not offer gifts in cash or kind to doctors or staff.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">6</div>
                <div className="rule-text">
                  Changing to a higher billing class will apply charges from
                  the date of admission.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">7</div>
                <div className="rule-text">
                  Changing to a lower billing class will apply charges only from
                  the time of transfer.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">8</div>
                <div className="rule-text">
                  Hospital premises are under continuous CCTV surveillance.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">9</div>
                <div className="rule-text">
                  Children below 12 years are not allowed in wards or ICU.
                </div>
              </div>

              <div className="rule-item">
                <div className="rule-number">10</div>
                <div className="rule-text">
                  After discharge instructions, the process may take at least
                  3 hours due to multiple departmental clearances.
                </div>
              </div>
            </div>

            <div className="rules-note">
              For complaints or suggestions, please contact our Customer Care
              Department at <strong>0281-6195000</strong>.  
              Kindly take care of your valuables; the hospital is not
              responsible for any loss.
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HospitalRules;
