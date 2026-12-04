import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/aca.jpg";

const Academics = () => {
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
  inset: 0;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center; 
  transform: translateY(40px);      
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
            padding: 0 20px;
            z-index: 1;
          }

          .page-header__content h1 {
            font-size: 52px;
            font-weight: 900;
            margin: 0;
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

          @media (max-width: 768px) {
            .page-header__content h1 {
              font-size: 36px;
            }
            .page-header__bottom {
              flex-direction: column;
              gap: 6px;
              align-items: flex-start;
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
          <h3>Academics</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Academics
            </li>
          </ul>
        </div>
      </section>

   
      <section className="academics-section">
        <style>{`
          .academics-section {
            padding: 100px 20px;
            background: linear-gradient(180deg, #ffffff, #f0f9ff);
          }

          .academics-container {
            max-width: 1200px;
            margin: 0 auto;
          }

          .section-header {
            text-align: center;
            margin-bottom: 70px;
          }

          .section-header h2 {
            font-size: 52px;
            font-weight: 900;
            margin-bottom: 15px;
            background: linear-gradient(135deg, #064972 0%, #14A2A3 50%, #064972 100%);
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

          .program-card {
            background: #fff;
            border-radius: 24px;
            padding: 50px;
            box-shadow: 0 30px 80px rgba(0, 0, 0, 0.1);
            position: relative;
            margin-bottom: 50px;
          }

          .program-card::before {
            content: "";
            position: absolute;
            top: -6px;
            left: 50%;
            transform: translateX(-50%);
            width: 120px;
            height: 6px;
            border-radius: 6px;
          }

          .program-header {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 35px;
            padding-bottom: 25px;
            border-bottom: 2px solid #e2e8f0;
          }

          .program-number {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background: linear-gradient(135deg, #14A2A3, #064972);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-weight: 900;
            font-size: 32px;
            flex-shrink: 0;
          }

          .program-title {
            flex: 1;
          }

          .program-title h3 {
            font-size: 36px;
            font-weight: 900;
            color: #0f172a;
            margin: 0 0 8px 0;
          }

          .program-subtitle {
            font-size: 16px;
            color: #64748b;
            font-weight: 600;
          }

          .program-description {
            font-size: 17px;
            color: #475569;
            line-height: 1.8;
            margin-bottom: 35px;
          }

          .info-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-bottom: 35px;
          }

          .info-item {
            padding: 20px;
            background: linear-gradient(135deg, rgba(20, 162, 163, 0.08), rgba(6, 73, 114, 0.08));
            border-radius: 14px;
            border-left: 4px solid #14A2A3;
          }

          .info-label {
            font-size: 13px;
            font-weight: 700;
            color: #064972;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
          }

          .info-value {
            font-size: 16px;
            color: #334155;
            font-weight: 600;
          }

          .subsection-title {
            font-size: 22px;
            font-weight: 800;
            color: #064972;
            margin: 35px 0 20px 0;
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .subsection-title::before {
            content: "";
            width: 6px;
            height: 28px;
            background: linear-gradient(180deg, #14A2A3, #064972);
            border-radius: 3px;
          }

          .eligibility-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-bottom: 30px;
          }

          .eligibility-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 15px 20px;
            background: #f8fafc;
            border-radius: 10px;
            font-size: 15px;
            color: #334155;
            font-weight: 600;
          }

          .eligibility-item::before {
            content: "✓";
            width: 26px;
            height: 26px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 900;
            flex-shrink: 0;
          }

          .pathway-flow {
            background: linear-gradient(135deg, rgba(6, 73, 114, 0.05), rgba(20, 162, 163, 0.05));
            padding: 25px;
            border-radius: 14px;
            margin-bottom: 30px;
            text-align: center;
            font-size: 17px;
            color: #0f172a;
            font-weight: 700;
            line-height: 2;
          }

          .pathway-arrow {
            color: #14A2A3;
            font-weight: 900;
            margin: 0 10px;
          }

          .opportunities-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
            margin-bottom: 35px;
          }

          .opportunity-item {
            display: flex;
            gap: 15px;
            padding: 18px;
            background: #ffffff;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            transition: all 0.3s ease;
          }

          .opportunity-item:hover {
            border-color: #14A2A3;
            transform: translateX(5px);
            box-shadow: 0 10px 30px rgba(20, 162, 163, 0.15);
          }

          .opportunity-icon {
            width: 12px;
            height: 12px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            border-radius: 50%;
            margin-top: 6px;
            flex-shrink: 0;
          }

          .opportunity-text {
            font-size: 15px;
            color: #334155;
            line-height: 1.6;
          }

          .impact-box {
            padding: 30px;
            background: #064972;
            color: #fff;
            border-radius: 16px;
            margin-top: 35px;
          }

          .impact-box strong {
            font-size: 20px;
            display: block;
            margin-bottom: 12px;
            color: #14A2A3;
          }

          .impact-box p {
            margin: 0;
            font-size: 16px;
            line-height: 1.7;
          }

          @media (max-width: 968px) {
            .info-grid {
              grid-template-columns: 1fr;
            }
            .eligibility-list {
              grid-template-columns: 1fr;
            }
            .opportunities-grid {
              grid-template-columns: 1fr;
            }
          }

          @media (max-width: 768px) {
            .section-header h2 {
              font-size: 34px;
            }
            .program-card {
              padding: 35px 25px;
            }
            .program-title h3 {
              font-size: 28px;
            }
            .program-header {
              flex-direction: column;
              align-items: flex-start;
            }
            .pathway-flow {
              font-size: 14px;
              padding: 15px;
              line-height: 1.6;
              word-break: break-word;
            }
          }
        `}</style>

        <div className="academics-container">
          <div className="section-header">
            <h2>Career Opportunity Pathways</h2>
            <p>
              Synergy Superspeciality Hospital offers comprehensive medical education
              programs under expert faculty with state-of-the-art infrastructure,
              shaping future leaders in specialized medical care.
            </p>
          </div>

        
          <div className="program-card">
            <div className="program-header">
              <div className="program-number">1</div>
              <div className="program-title">
                <h3>DrNB Cardiology</h3>
                <div className="program-subtitle"> 
                  3-Year Superspeciality Program | NBEMS – DrNB Superspeciality in Cardiology
                </div>
              </div>
            </div>

            <p className="program-description">
              We are the official NAT Board DrNB course provider, offering a comprehensive
              3-year Superspeciality Program under the most senior teachers and the largest
              cardiology team in Saurashtra and Kutch.
            </p>

            <div className="info-grid">
              <div className="info-item">
                <div className="info-label">Seats Available</div>
                <div className="info-value">2 seats per year</div>
              </div>
              <div className="info-item">
                <div className="info-label">Duration</div>
                <div className="info-value">3 Years</div>
              </div>
              <div className="info-item">
                <div className="info-label">Admission Process</div>
                <div className="info-value">DrNB Superspeciality Entrance Test</div>
              </div>
            </div>

            <h4 className="subsection-title">Eligibility</h4>
            <div className="eligibility-list">
              <div className="eligibility-item">MD Medicine</div>
              <div className="eligibility-item">DNB Medicine</div>
            </div>

            <h4 className="subsection-title">Career Pathway Flow</h4>
            <div className="pathway-flow">
              MBBS <span className="pathway-arrow">→</span> MD/DNB Medicine{" "}
              <span className="pathway-arrow">→</span> DrNB Cardiology (3 Years){" "}
              <span className="pathway-arrow">→</span> Consultant Cardiologist /
              Interventional Cardiologist / Academic Faculty / Research Specialist
            </div>

            <h4 className="subsection-title">Career Opportunities After Completion</h4>
            <div className="opportunities-grid">
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  Consultant Cardiologist in Superspeciality Hospitals
                </div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  Interventional Cardiologist (Cath Lab & Advanced Cardiac Procedures)
                </div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  Heart Failure & Preventive Cardiology Specialist
                </div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">Cardiac Imaging Specialist</div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">Academic Faculty / Teaching Role</div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  Clinical Researcher & Trial Investigator
                </div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  Private Practice & Corporate Hospital Leadership
                </div>
              </div>
            </div>

            <div className="impact-box">
              <strong>Future Growth & Impact</strong>
              <p>
                Graduates gain expertise in advanced cardiac diagnostics, interventions,
                electrophysiology, and evidence-based cardiac care, enabling leadership
                roles in tertiary and quaternary care institutions.
              </p>
            </div>
          </div>

         
          <div className="program-card">
            <div className="program-header">
              <div className="program-number">2</div>
              <div className="program-title">
                <h3>IDCCM – Intensive Care Fellowship</h3>
                <div className="program-subtitle">
                  1 or 2 Year Program | ISCCM Accredited
                </div>
              </div>
            </div>

            <p className="program-description">
              We are the official ISCCM course provider, offering a comprehensive 1 or 2-year
              program under the most senior teachers and leading critical care team in
              Saurashtra and Kutch, with the highest ICU bed capacity and all superspeciality
              consultants available.
            </p>

            <div className="info-grid">
              <div className="info-item">
                <div className="info-label">Seats Available</div>
                <div className="info-value">4 seats per year</div>
              </div>
              <div className="info-item">
                <div className="info-label">Duration</div>
                <div className="info-value">1 or 2 Years</div>
              </div>
              <div className="info-item">
                <div className="info-label">Admission Process</div>
                <div className="info-value">Via ISCCM Portal</div>
              </div>
            </div>

            <h4 className="subsection-title">Eligibility</h4>
            <div className="eligibility-list">
              <div className="eligibility-item">MD Medicine</div>
              <div className="eligibility-item">MD Pulmonary & Chest Medicine</div>
              <div className="eligibility-item">MD / Diploma Anesthesia</div>
              <div className="eligibility-item">
                CTCCM (Certified Training in Critical Care Medicine)
              </div>
            </div>

            <h4 className="subsection-title">Career Pathway Flow</h4>
            <div className="pathway-flow">
              MBBS <span className="pathway-arrow">→</span> MD/DNB (Medicine / Pulmonary
              / Anesthesia) <span className="pathway-arrow">→</span> IDCCM (1–2 Years){" "}
              <span className="pathway-arrow">→</span> Intensivist / ICU Consultant /
              Critical Care Specialist
            </div>

            <h4 className="subsection-title">Career Opportunities After Completion</h4>
            <div className="opportunities-grid">
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  ICU Consultant / Intensivist in Superspeciality Hospitals
                </div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  Critical Care Physician (Medical / Surgical / Neuro / Cardiac ICUs)
                </div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">Emergency & Trauma Care Specialist</div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">Organ Transplant ICU Specialist</div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  ECMO & Advanced Life Support Expert
                </div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  Hospital ICU Director / Clinical Lead
                </div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">Academic Faculty & Training Mentor</div>
              </div>
              <div className="opportunity-item">
                <div className="opportunity-icon"></div>
                <div className="opportunity-text">
                  Research in Critical Care & Emergency Medicine
                </div>
              </div>
            </div>

            <div className="impact-box">
              <strong>Future Growth & Impact</strong>
              <p>
                IDCCM specialists become leaders in advanced life support, ventilatory
                management, sepsis care, trauma stabilization, and multi-organ failure
                management in high-acuity hospital environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Academics;