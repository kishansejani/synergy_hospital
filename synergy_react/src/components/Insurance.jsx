import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/helth insurance.jpg";

const Insurance = () => {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate("/SynergyHome");
  };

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
        <div className="page-header__overlay"></div>
      </section>

     
      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Insurance Providers</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Insurance Providers
            </li>
          </ul>
        </div>
      </section>

      
      <section className="insurance-section">
        <style>{`
          .insurance-section {
            padding: 50px 20px;
            background: linear-gradient(180deg, #ffffff, #f0f9ff);
          }
          .insurance-container {
            max-width: 1200px;
            margin: 0 auto;
          }
          .insurance-card {
            background: #fff;
            border-radius: 24px;
            padding: 60px;
            box-shadow: 0 30px 80px rgba(0,0,0,0.1);
          }
          .insurance-header {
            text-align: center;
            margin-bottom: 50px;
          }
          .insurance-header h2 {
            font-size: 48px;
            font-weight: 900;
            background: linear-gradient(135deg, #064972, #14A2A3);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .insurance-header p {
            font-size: 18px;
            color: #475569;
            max-width: 850px;
            margin: 0 auto;
          }
          .insurance-list {
            display: grid;
            grid-template-columns: 1fr;
            gap: 30px;
            margin-top: 40px;
          }
          .insurance-item {
            background: linear-gradient(
              135deg,
              rgba(20,162,163,0.08),
              rgba(6,73,114,0.08)
            );
            border-radius: 18px;
            padding: 24px;
          }
          .insurance-item h3 {
            font-size: 20px;
            color: #064972;
            margin-bottom: 12px;
          }
          .insurance-item p, .insurance-item ul {
            font-size: 16px;
            color: #334155;
            line-height: 1.7;
          }
          .insurance-item ul {
            padding-left: 20px;
          }
          .insurance-note {
            margin-top: 60px;
            padding: 30px;
            background: #064972;
            color: #fff;
            border-radius: 18px;
            text-align: center;
          }

          .read-more-section {
            margin-top: 50px;
            text-align: center;
          }

          .read-more-btn {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            padding: 18px 40px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            font-size: 18px;
            font-weight: 700;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 10px 30px rgba(20, 162, 163, 0.3);
            position: relative;
            overflow: hidden;
          }

          .read-more-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.6s ease;
          }

          .read-more-btn:hover::before {
            left: 100%;
          }

          .read-more-btn:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 15px 45px rgba(20, 162, 163, 0.5);
          }

          .read-more-btn:active {
            transform: translateY(-2px) scale(1.02);
          }

          .btn-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 24px;
            transition: transform 0.3s ease;
          }

          .read-more-btn:hover .btn-icon {
            transform: translateX(5px);
          }

          .btn-icon svg {
            width: 100%;
            height: 100%;
            fill: currentColor;
          }

          @media (max-width: 768px) {
            .insurance-header h2 {
              font-size: 34px;
            }
            .insurance-card {
              padding: 30px 20px;
            }
            .read-more-btn {
              padding: 16px 32px;
              font-size: 16px;
            }
          }
        `}</style>

        <div className="insurance-container">
          <div className="insurance-card">
            <div className="insurance-header">
              <h2>Insurance, TPA & Cashless Facility</h2>
              <p>
                Synergy Superspeciality Hospital provides support for insurance and TPA-based
                cashless services, subject to policy terms and approvals.
              </p>
            </div>

            <div className="insurance-list">
              <div className="insurance-item">
                <h3>Assistance for Patients</h3>
                <p>Our dedicated insurance desk assists patients with:</p>
                <ul>
                  <li>Documentation and pre-authorization</li>
                  <li>Coordination with insurance companies/TPAs</li>
                  <li>Claim submission and follow-up</li>
                </ul>
                <p>
                  Any non-payable or excluded expenses are clearly communicated to patients in advance.
                </p>
              </div>

              <div className="insurance-item">
                <h3>Payment Modes & Receipts</h3>
                <p>For patient convenience, the hospital accepts multiple payment modes, including:</p>
                <ul>
                  <li>Cash</li>
                  <li>Debit/Credit Cards</li>
                  <li>UPI & Digital Payments</li>
                </ul>
                <p>Official receipts are issued for all payments made.</p>
              </div>
            </div>

            <div className="insurance-note">
              For any insurance or cashless related queries, please contact our Insurance Desk at <strong>0281-6195000</strong>.
            </div>

            <div className="read-more-section">
              <button className="read-more-btn" onClick={handleReadMore}>
                <span>Explore More About Us</span>
                <div className="btn-icon">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Insurance;