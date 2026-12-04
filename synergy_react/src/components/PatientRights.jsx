import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/right.jpg";

const PatientRights = () => {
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
          <h3>Patient's Rights</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Patient's Rights
            </li>
          </ul>
        </div>
      </section>
 
      <section className="rights-section">
        <style>{`
          .rights-section {
            padding: 100px 20px;
            background: linear-gradient(180deg, #ffffff 0%, #f0f9ff 50%, #ffffff 100%);
            position: relative;
            overflow: hidden;
          }

          .rights-section::before {
            content: "";
            position: absolute;
            top: -50%;
            right: -10%;
            width: 600px;
            height: 600px;
            background: radial-gradient(circle, rgba(20, 162, 163, 0.08) 0%, transparent 70%);
            border-radius: 50%;
            z-index: 0;
          }

          .rights-section::after {
            content: "";
            position: absolute;
            bottom: -50%;
            left: -10%;
            width: 600px;
            height: 600px;
            background: radial-gradient(circle, rgba(6, 73, 114, 0.08) 0%, transparent 70%);
            border-radius: 50%;
            z-index: 0;
          }

          .rights-container {
            max-width: 1200px;
            margin: 0 auto;
            position: relative;
            z-index: 1;
          }

          .intro-card {
            background: linear-gradient(135deg, #064972 0%, #14A2A3 100%);
            color: #fff;
            border-radius: 28px;
            padding: 60px 50px;
            margin-bottom: 70px;
            box-shadow: 0 40px 100px rgba(6, 73, 114, 0.25);
            text-align: center;
            position: relative;
            overflow: hidden;
          }

          .intro-card::before {
            content: "";
            position: absolute;
            top: -50%;
            right: -20%;
            width: 400px;
            height: 400px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
          }

          .intro-card::after {
            content: "";
            position: absolute;
            bottom: -30%;
            left: -15%;
            width: 350px;
            height: 350px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 50%;
          }

          .intro-card-content {
            position: relative;
            z-index: 1;
          }

          .intro-card h2 {
            font-size: 48px;
            font-weight: 900;
            margin-bottom: 25px;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            letter-spacing: -0.5px;
          }

          .intro-card p {
            font-size: 18px;
            line-height: 1.9;
            opacity: 0.97;
            max-width: 950px;
            margin: 0 auto;
          }

          .section-card {
            background: #fff;
            border-radius: 24px;
            padding: 50px;
            margin-bottom: 40px;
            box-shadow: 0 15px 50px rgba(0, 0, 0, 0.08);
            border: 1px solid rgba(20, 162, 163, 0.1);
            position: relative;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            overflow: hidden;
          }

          .section-card::before {
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            width: 6px;
            height: 100%;
            background: linear-gradient(180deg, #14A2A3 0%, #064972 100%);
            transform: scaleY(0);
            transform-origin: bottom;
            transition: transform 0.4s ease;
          }

          .section-card:hover::before {
            transform: scaleY(1);
            transform-origin: top;
          }

          .section-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 25px 70px rgba(20, 162, 163, 0.2);
            border-color: rgba(20, 162, 163, 0.3);
          }

          .section-icon {
            width: 70px;
            height: 70px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            border-radius: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            color: #fff;
            margin-bottom: 25px;
            box-shadow: 0 10px 30px rgba(20, 162, 163, 0.3);
            transition: all 0.3s ease;
          }

          .section-card:hover .section-icon {
            transform: scale(1.1) rotate(5deg);
          }

          .section-title {
            font-size: 30px;
            font-weight: 800;
            color: #064972;
            margin-bottom: 30px;
            letter-spacing: -0.3px;
          }

          .rights-list {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          .rights-list li {
            display: flex;
            gap: 18px;
            padding: 20px 0;
            border-bottom: 2px solid #f1f5f9;
            font-size: 16px;
            color: #334155;
            line-height: 1.8;
            transition: all 0.3s ease;
          }

          .rights-list li:hover {
            padding-left: 10px;
            color: #064972;
          }

          .rights-list li:last-child {
            border-bottom: none;
          }

          .rights-list li::before {
            content: "✓";
            width: 32px;
            height: 32px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 900;
            flex-shrink: 0;
            font-size: 16px;
            box-shadow: 0 4px 12px rgba(20, 162, 163, 0.3);
            transition: all 0.3s ease;
          }

          .rights-list li:hover::before {
            transform: scale(1.15);
            box-shadow: 0 6px 18px rgba(20, 162, 163, 0.4);
          }

          .responsibilities-section {
            background: linear-gradient(135deg, rgba(6, 73, 114, 0.06), rgba(20, 162, 163, 0.06));
            border-radius: 24px;
            padding: 55px 50px;
            margin-top: 60px;
            border: 2px solid rgba(20, 162, 163, 0.15);
            position: relative;
            overflow: hidden;
          }

          .responsibilities-section::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #14A2A3, #064972, #14A2A3);
          }

          .responsibilities-title {
            font-size: 36px;
            font-weight: 900;
            color: #064972;
            margin-bottom: 35px;
            text-align: center;
            position: relative;
            display: inline-block;
            width: 100%;
          }

          .responsibilities-title::after {
            content: "";
            position: absolute;
            bottom: -12px;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 4px;
            background: linear-gradient(90deg, #14A2A3, #064972);
            border-radius: 2px;
          }

          .special-notes {
            background: linear-gradient(135deg, #064972 0%, #14A2A3 100%);
            color: #fff;
            border-radius: 24px;
            padding: 50px;
            margin-top: 60px;
            box-shadow: 0 30px 80px rgba(6, 73, 114, 0.3);
            position: relative;
            overflow: hidden;
          }

          .special-notes::before {
            content: "";
            position: absolute;
            top: -30%;
            right: -10%;
            width: 300px;
            height: 300px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 50%;
          }

          .special-notes-content {
            position: relative;
            z-index: 1;
          }

          .special-notes h3 {
            font-size: 32px;
            font-weight: 900;
            margin-bottom: 25px;
            color: #fff;
            display: flex;
            align-items: center;
            gap: 15px;
          }

          .special-notes h3::before {
            content: "★";
            font-size: 36px;
            color: #14A2A3;
          }

          .special-notes ul {
            list-style: none;
            padding: 0;
          }

          .special-notes li {
            padding: 15px 0;
            font-size: 17px;
            line-height: 1.8;
            display: flex;
            gap: 5px;
            align-items: flex-start;
          }

          .special-notes li::before {
            
            color: #14A2A3;
            font-weight: 900;
            font-size: 24px;
            flex-shrink: 0;
            margin-top: 2px;
          }

          .contact-highlight {
            background: rgba(255, 255, 255, 0.15);
            padding: 20px 25px;
            border-radius: 12px;
            margin-top: 20px;
            border: 2px solid rgba(255, 255, 255, 0.2);
            text-align: center;
          }

          .contact-highlight strong {
            font-size: 22px;
            color: rgba(238, 235, 235, 0.82);
            display: block;
            margin-bottom: 8px;
          }

          @media (max-width: 768px) {
            .intro-card {
              padding: 40px 30px;
            }
            .intro-card h2 {
              font-size: 32px;
            }
            .intro-card p {
              font-size: 16px;
            }
            .section-card {
              padding: 35px 25px;
            }
            .section-title {
              font-size: 24px;
            }
            .responsibilities-section {
              padding: 40px 25px;
            }
            .responsibilities-title {
              font-size: 28px;
            }
            .special-notes {
              padding: 35px 25px;
            }
            .special-notes h3 {
              font-size: 26px;
            }
          }
        `}</style>

        <div className="rights-container">
          <div className="intro-card">
            <div className="intro-card-content">
              <h2>Patients' Rights & Responsibilities</h2>
              <p>
                All the patients and their families visiting the hospital have the rights,
                which are respected by every staff member of the hospital. Patients and
                families may bring to the notice of the Hospital Administration if any
                instance of violation or perceived violation of these rights.
              </p>
            </div>
          </div>
 
          <div className="section-card">
            <div className="section-icon">🏥</div>
            <h3 className="section-title">Accessibility and Availability</h3>
            <ul className="rights-list">
              <li>
                To access medical care facility regardless of caste, religion, nationality
                or source of payment of your bills.
              </li>
              <li>To be provided with immediate care at the time of emergency.</li>
              <li>
                To complaint concerned authority in case of any delay or improper services
                without the care being affected.
              </li>
              <li>To access your clinical records.</li>
            </ul>
          </div>
 
          <div className="section-card">
            <div className="section-icon">🛡️</div>
            <h3 className="section-title">Dignity and Privacy of Patients</h3>
            <ul className="rights-list">
              <li>To receive due respect for personal dignity.</li>
              <li>
                To be provided with suitable privacy for undergoing examination, certain
                procedures and treatment.
              </li>
              <li>
                To respond your spiritual and religious needs in a polite & respectful
                manner without obstructing the ongoing treatment and in accordance with
                the hospital policies.
              </li>
            </ul>
          </div>
 
          <div className="section-card">
            <div className="section-icon">🔒</div>
            <h3 className="section-title">Protection and Safety</h3>
            <ul className="rights-list">
              <li>To have a safe and protective environment for you and your relatives.</li>
              <li>
                To be protected from abuse, neglect, assault, harassment, unnecessary use
                of restraint, manhandling and other similar instances.
              </li>
            </ul>
          </div>
 
          <div className="section-card">
            <div className="section-icon">📚</div>
            <h3 className="section-title">Right to Information and Education</h3>
            <ul className="rights-list">
              <li>
                You have a right to be informed and educated in a language that you can
                understand.
              </li>
              <li>
                To be informed about the services and care available at the hospital.
              </li>
              <li>To have information of your care providers.</li>
              <li>
                To be informed about your disease, care plan, alternative plans and
                possible outcomes.
              </li>
              <li>
                To be educated about safe and effective use of medicines and their
                potential side effects, diet and nutrition requirements, immunisation,
                prevention of infections, where applicable.
              </li>
            </ul>
          </div>
 
          <div className="section-card">
            <div className="section-icon">🤝</div>
            <h3 className="section-title">Involvement in Decision Making</h3>
            <ul className="rights-list">
              <li>To receive all information regarding your disease and care plan.</li>
              <li>To accept or refuse the medical treatment.</li>
              <li>To give your informed consent before treatment begins.</li>
              <li>To withdraw your consent and refusal treatment at anytime.</li>
              <li>
                To be fully involved in decision about your care and to be given the
                opportunity to ask questions.
              </li>
              <li>To have right to seek second opinion regarding clinical care.</li>
              <li>
                To be fully involved in consent on the conditions of like before the
                transfusion of blood and blood components, anaesthesia, surgery,
                initiation of any research protocol and any other invasive/high risk
                procedures/treatment.
              </li>
            </ul>
          </div>

          
          <div className="section-card">
            <div className="section-icon">💰</div>
            <h3 className="section-title">Treatment Cost</h3>
            <ul className="rights-list">
              <li>To be provided with the rough estimate of your bill amount.</li>
              <li>
                In case of planned hospitalization, to be provided with interim bills
                except for packages.
              </li>
              <li>
                To get information of day to day hospital bills in accordance with the
                hospital policy.
              </li>
            </ul>
          </div>

       
          <div className="section-card">
            <div className="section-icon">🔐</div>
            <h3 className="section-title">Confidentiality of Information</h3>
            <ul className="rights-list">
              <li>
                All information regarding your (medical or non-medical) is ideally kept
                confidential except in instances where disclosure is required by law.
              </li>
              <li>
                Records of the patient will not be provided to anyone without consent of
                patients. This will not apply to minors and individuals who are incapable
                of exercising rational decision-making.
              </li>
              <li>
                Only those personnel have the right to access patient information, who are
                involved in the care of the patient or any legal requirement.
              </li>
            </ul>
          </div>

        
          <div className="section-card">
            <div className="section-icon">📢</div>
            <h3 className="section-title">Voicing Complaint</h3>
            <ul className="rights-list">
              <li>To voice your complaint in case you feel aggrieved.</li>
              <li>
                To receive feedback on action taken on complaints registered by you in the
                hospital.
              </li>
            </ul>
          </div>

         
          <div className="responsibilities-section">
            <h3 className="responsibilities-title">Your Responsibilities</h3>
            <ul className="rights-list">
              <li>
                To provide your correct & detailed history of your healthcare problem to
                your doctor.
              </li>
              <li>
                To follow the treatment plans established by the consultant doctor, nurse,
                and the healthcare professionals.
              </li>
              <li>
                To be aware that you are solely responsible for the consequences in case
                of discontinuation of treatment prescribed by the care provider during the
                hospital stay.
              </li>
              <li>
                To understand that in case you leave against medical advice it will be at
                your own risk.
              </li>
              <li>To pay all the hospital bills in timely manner.</li>
              <li>
                To co-operate with the staff for maintaining the cleanliness and
                administrative procedures of the hospital.
              </li>
              <li>To follow the hospital rules and regulations.</li>
              <li>Responsibility of your belongings lies with you.</li>
            </ul>
          </div>

         
          <div className="special-notes">
            <div className="special-notes-content">
              <h3>Special Notes</h3>
              <ul>
                <li>
                  Your feedback is welcome at all times without affecting the care provided
                  to you.
                </li>
                <li>
                  Synergy Superspeciality Hospital respects their patients and treats all on
                  an equal platform.
                </li>
              </ul>
              <div className="contact-highlight">
                <strong>Have Questions or Suggestions?</strong>
                For any queries and suggestions kindly contact: <br />
                <strong style={{ fontSize: '24px', marginTop: '5px', display: 'block' }}>
                  +91 95121 40072
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PatientRights;