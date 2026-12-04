import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/billing.png";

const Billing = () => {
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
          <h3>Billing Procedure</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Billing Procedure
            </li>
          </ul>
        </div>
      </section>

     
      <section className="billing-section">
        <style>{`
          .billing-section {
            padding: 50px 20px;
            background: linear-gradient(180deg, #ffffff, #f0f9ff);
          }
          .billing-container {
            max-width: 1200px;
            margin: 0 auto;
          }
          .billing-card {
            background: #fff;
            border-radius: 24px;
            padding: 60px;
            box-shadow: 0 30px 80px rgba(0,0,0,0.1);
          }
          .billing-header {
            text-align: center;
            margin-bottom: 50px;
          }
          .billing-header h2 {
            font-size: 48px;
            font-weight: 900;
            background: linear-gradient(135deg, #064972, #14A2A3);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .billing-header p {
            font-size: 18px;
            color: #475569;
            max-width: 850px;
            margin: 0 auto;
          }
          .billing-list {
            display: grid;
            grid-template-columns: 1fr;
            gap: 30px;
            margin-top: 40px;
          }
          .billing-item {
            background: linear-gradient(
              135deg,
              rgba(20,162,163,0.08),
              rgba(6,73,114,0.08)
            );
            border-radius: 18px;
            padding: 24px;
          }
          .billing-item h3 {
            font-size: 20px;
            color: #064972;
            margin-bottom: 12px;
          }
          .billing-item p, .billing-item ul {
            font-size: 16px;
            color: #334155;
            line-height: 1.7;
          }
          .billing-item ul {
            padding-left: 20px;
          }
          .billing-note {
            margin-top: 60px;
            padding: 30px;
            background: #064972;
            color: #fff;
            border-radius: 18px;
            text-align: center;
          }
          @media (max-width: 768px) {
            .billing-header h2 {
              font-size: 34px;
            }
          }
        `}</style>

        <div className="billing-container">
          <div className="billing-card">
            <div className="billing-header">
              <h2>Billing Procedure at Synergy Superspeciality Hospital</h2>
              <p>
                At Synergy Superspeciality Hospital, Rajkot, we follow a transparent,
                structured, and patient-centric billing system to ensure clarity,
                accuracy, and convenience for all patients and their families.
              </p>
            </div>

            <div className="billing-list">
              <div className="billing-item">
                <h3>Registration & Initial Billing</h3>
                <p>
                  At the time of OPD registration or hospital admission, patients are guided
                  through the initial billing process. Estimated costs for consultations,
                  investigations, procedures, or hospital stays are explained clearly,
                  wherever applicable. Our billing executives assist patients in
                  understanding charges, payment options, and documentation requirements.
                </p>
              </div>

              <div className="billing-item">
                <h3>Advance Deposit & Estimates</h3>
                <p>
                  For inpatient admissions or planned procedures, an advance deposit is collected
                  based on the estimated cost of treatment.
                </p>
                <ul>
                  <li>The estimate includes room charges, professional fees, investigations, and other expected services.</li>
                  <li>Patients and attendants are informed that estimates may vary depending on clinical requirements during treatment.</li>
                  <li>Regular updates are provided in case of any change in the treatment plan or expenses.</li>
                </ul>
              </div>

              <div className="billing-item">
                <h3>Ongoing Billing During Treatment</h3>
                <p>
                  All medical services availed during OPD visits or hospital stay — such as investigations,
                  medications, procedures, room charges, and consumables — are systematically recorded
                  and updated in the hospital billing system. Interim bills can be generated upon request
                  to help patients and families track expenses throughout the treatment process.
                </p>
              </div>

              <div className="billing-item">
                <h3>Discharge Billing Process</h3>
                <p>
                  At the time of discharge, a final consolidated bill is prepared after accounting for:
                </p>
                <ul>
                  <li>Total services availed</li>
                  <li>Advance payments made</li>
                  <li>Insurance approvals (if applicable)</li>
                </ul>
                <p>
                  Our billing team explains the final bill in detail and addresses any queries before settlement
                  to ensure complete transparency.
                </p>
              </div>
            </div>

            <div className="billing-note">
              For any billing-related queries, please contact our Billing Department at <strong>0281-6195000</strong>.
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Billing;
