import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/opdservice.jpg";

const OPDServices = () => {
  return (
    <>
      <Header />

      
      <section className="page-header mt-5">
        <style>{`
          .page-header {
            position: relative;
            height: 480px;
            padding-bottom:50px;
            overflow: hidden;
          }
          .page-header__bg {
            position: absolute;
            top: 20px;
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
          @media (max-width: 768px) {
            .page-header { height: 260px !important; }
            .page-header__bg { top: 70px !important; }
            .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
            .page-header__bottom h3 { font-size: 24px; }
            .thm-breadcrumb li { font-size: 14px; }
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
          <h3>OPD Services</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / OPD Services
            </li>
          </ul>
        </div>
      </section>

      
      <section className="opd-services-section">
        <style>{`
          .opd-services-section {
            padding: 50px 20px;
            background: linear-gradient(180deg, #ffffff, #f0f9ff);
          }
          .opd-container {
            max-width: 1200px;
            margin: 0 auto;
          }
          
          
          .opd-hero {
            text-align: center;
            margin-bottom: 80px;
          }
          .opd-hero h1 {
            font-size: 52px;
            font-weight: 900;
            background: linear-gradient(135deg, #064972, #14A2A3);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 20px;
          }
          .opd-hero p {
            font-size: 20px;
            color: #475569;
            max-width: 900px;
            margin: 0 auto;
            line-height: 1.7;
          }

        
          .service-card {
            background: #fff;
            border-radius: 24px;
            padding: 50px;
            margin-bottom: 40px;
            box-shadow: 0 30px 80px rgba(0,0,0,0.08);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 40px 100px rgba(0,0,0,0.12);
          }
          
          .service-header {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 30px;
          }
          .service-icon {
            width: 70px;
            height: 70px;
            border-radius: 20px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-size: 32px;
            font-weight: 800;
            flex-shrink: 0;
          }
          .service-header h2 {
            font-size: 36px;
            font-weight: 800;
            color: #064972;
            margin: 0;
          }
          
          .service-description {
            font-size: 17px;
            color: #475569;
            line-height: 1.8;
            margin-bottom: 30px;
          }

       
          .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 20px;
            margin-top: 30px;
          }
          .feature-item {
            padding: 24px;
            background: linear-gradient(135deg, rgba(20,162,163,0.08), rgba(6,73,114,0.08));
            border-radius: 16px;
            border-left: 4px solid #14A2A3;
          }
          .feature-item h4 {
            font-size: 18px;
            font-weight: 700;
            color: #064972;
            margin-bottom: 10px;
          }
          .feature-item p {
            font-size: 15px;
            color: #475569;
            line-height: 1.6;
            margin: 0;
          }

        
          .service-list {
            list-style: none;
            padding: 0;
            margin: 25px 0;
          }
          .service-list li {
            padding: 16px 20px;
            margin-bottom: 12px;
            background: linear-gradient(135deg, rgba(20,162,163,0.05), rgba(6,73,114,0.05));
            border-radius: 12px;
            border-left: 4px solid #14A2A3;
            font-size: 16px;
            color: #334155;
            line-height: 1.6;
            position: relative;
            padding-left: 50px;
          }
          .service-list li:before {
            content: "✓";
            position: absolute;
            left: 18px;
            top: 50%;
            transform: translateY(-50%);
            width: 24px;
            height: 24px;
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 14px;
          }

          
.why-choose-modern {
  margin-top: 80px;
  padding: 70px 50px;
  border-radius: 28px;
  background: linear-gradient(180deg, #f8fcff, #eef8fb);
}

.why-choose-modern h2 {
  text-align: center;
  font-size: 42px;
  font-weight: 900;
  background: linear-gradient(135deg, #064972, #14A2A3);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.why-subtitle {
  text-align: center;
  font-size: 18px;
  color: #475569;
  max-width: 800px;
  margin: 15px auto 60px;
}

.why-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 30px;
}

.why-card {
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(10px);
  border-radius: 22px;
  padding: 35px 30px;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0,0,0,0.08);
  transition: all 0.35s ease;
}

.why-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 30px 80px rgba(0,0,0,0.15);
}

.why-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 20px;
  border-radius: 20px;
  background: linear-gradient(135deg, #14A2A3, #064972);
  color: #fff;
  font-size: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.why-card h4 {
  font-size: 20px;
  font-weight: 700;
  color: #064972;
  margin-bottom: 12px;
}

.why-card p {
  font-size: 15px;
  color: #475569;
  line-height: 1.6;
}
 
.why-highlight {
  margin-top: 60px;
  padding: 40px;
  border-radius: 22px;
  background: linear-gradient(135deg, #064972, #14A2A3);
  color: #fff;
  text-align: center;
}

.why-highlight h3 {
  font-size: 30px;
  font-weight: 800;
  margin-bottom: 15px;
}

.why-highlight p {
  font-size: 17px;
  opacity: 0.95;
  max-width: 850px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .why-choose-modern {
    padding: 50px 20px;
  }
  .why-choose-modern h2 {
    font-size: 32px;
  }
}

          
          .process-flow {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            margin: 40px 0;
          }
          .process-step {
            position: relative;
            padding: 30px;
            background: #fff;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            text-align: center;
          }
          .process-number {
            width: 60px;
            height: 60px;
            margin: 0 auto 20px;
            border-radius: 50%;
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            font-size: 28px;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .process-step h3 {
            font-size: 22px;
            font-weight: 700;
            color: #064972;
            margin-bottom: 12px;
          }
          .process-step p {
            font-size: 15px;
            color: #475569;
            line-height: 1.6;
          }

           
          .opd-cta {
            background: #064972;
            color: #fff;
            border-radius: 24px;
            padding: 50px;
            text-align: center;
            margin-top: 60px;
          }
          .opd-cta h2 {
            font-size: 36px;
            font-weight: 800;
            margin-bottom: 20px;
          }
          .opd-cta p {
            font-size: 18px;
            margin-bottom: 30px;
            opacity: 0.9;
          }

          @media (max-width: 768px) {
            .opd-hero h1 {
              font-size: 36px;
            }
            .service-card {
              padding: 30px 20px;
            }
            .service-header {
              flex-direction: column;
              text-align: center;
            }
            .service-header h2 {
              font-size: 28px;
            }
            .why-choose {
              padding: 30px 20px;
            }
            .process-flow {
              grid-template-columns: 1fr;
            }
          }
        `}</style>

        <div className="opd-container">
           
          <div className="opd-hero">
            <h1>OPD Services at Synergy Superspeciality Hospital</h1>
            <p>
              Experience seamless, efficient, and compassionate outpatient care designed 
              to provide expert consultation, timely diagnosis, and comprehensive treatment 
              without hospital admission.
            </p>
          </div>

           
          <div className="service-card">
            <div className="service-header">
              <div className="service-icon">IN</div>
              <h2>OPD In – Easy Registration & Guided Care</h2>
            </div>
            <p className="service-description">
              The OPD process begins with a simple and hassle-free registration system. 
              Our trained front-desk team assists patients with appointment verification, 
              registration, and guidance throughout their visit.
            </p>
            
            <div className="process-flow">
              <div className="process-step">
                <div className="process-number">1</div>
                <h3>Registration</h3>
                <p>Quick and easy appointment verification and patient registration</p>
              </div>
              <div className="process-step">
                <div className="process-number">2</div>
                <h3>Direction</h3>
                <p>Guided to appropriate specialty clinics with minimal waiting time</p>
              </div>
              <div className="process-step">
                <div className="process-number">3</div>
                <h3>Queue Management</h3>
                <p>Advanced system ensuring organized and efficient patient flow</p>
              </div>
            </div>

            <p className="service-description">
              With advanced queue management and supportive staff, OPD In at Synergy Hospital 
              is structured to make patients feel welcomed, informed, and cared for from the very first step.
            </p>
          </div>

          
          <div className="service-card">
            <div className="service-header">
              <div className="service-icon">Rx</div>
              <h2>Expert Consultation & Diagnostic Support</h2>
            </div>
            <p className="service-description">
              Synergy Superspeciality Hospital offers OPD consultations across multiple specialties, 
              led by highly experienced doctors and surgeons.
            </p>

            <h4 style={{fontSize: '22px', fontWeight: '700', color: '#064972', marginBottom: '20px'}}>
              Each consultation focuses on:
            </h4>
            <ul className="service-list">
              <li>Detailed evaluation of symptoms</li>
              <li>Accurate diagnosis using advanced medical expertise</li>
              <li>Personalized treatment planning tailored to your needs</li>
            </ul>

            <div className="features-grid">
              <div className="feature-item">
                <h4>In-House Diagnostics</h4>
                <p>Complete laboratory tests, imaging, and screening services available on premises</p>
              </div>
              <div className="feature-item">
                <h4>Quick Reports</h4>
                <p>Receive reliable diagnostic reports promptly under one roof</p>
              </div>
              <div className="feature-item">
                <h4>Specialist Care</h4>
                <p>Access to multiple superspeciality departments and expert consultants</p>
              </div>
            </div>
          </div>

         
          <div className="service-card">
            <div className="service-header">
              <div className="service-icon">OUT</div>
              <h2>OPD Out – Clear Guidance & Continuity of Care</h2>
            </div>
            <p className="service-description">
              After consultation and investigations, patients are guided through the OPD Out process 
              with complete clarity and comprehensive support.
            </p>

            <ul className="service-list">
              <li>Explanation of diagnosis and treatment plan</li>
              <li>Prescription of medications with detailed instructions</li>
              <li>Advice on lifestyle modifications and preventive care</li>
              <li>Scheduling of follow-up visits or further procedures, if required</li>
            </ul>

            <p className="service-description">
              Our team ensures that patients leave the hospital with clarity, confidence, 
              and complete information about their next steps in the healing journey.
            </p>
          </div>

    
        <div className="why-choose-modern">
  <h2>Why Patients Trust Synergy for OPD Care</h2>
  <p className="why-subtitle">
    A modern outpatient experience built on clinical excellence, speed, and compassion.
  </p>

  <div className="why-cards">
    <div className="why-card">
      <div className="why-icon">🏥</div>
      <h4>NABH Accredited Care</h4>
      <p>
        Quality-driven processes, patient safety protocols, and standardized OPD care.
      </p>
    </div>

    <div className="why-card">
      <div className="why-icon">👨‍⚕️</div>
      <h4>Experienced Specialists</h4>
      <p>
        Consult senior doctors and superspecialists across multiple disciplines.
      </p>
    </div>

    <div className="why-card">
      <div className="why-icon">⏱️</div>
      <h4>Minimal Waiting Time</h4>
      <p>
        Streamlined OPD workflow with efficient queue & appointment management.
      </p>
    </div>

    <div className="why-card">
      <div className="why-icon">🧪</div>
      <h4>Diagnostics Under One Roof</h4>
      <p>
        Lab tests, imaging, and reports seamlessly integrated with consultations.
      </p>
    </div>

    <div className="why-card">
      <div className="why-icon">🤝</div>
      <h4>Transparent & Ethical</h4>
      <p>
        Clear communication, honest medical advice, and patient-first decisions.
      </p>
    </div>

    <div className="why-card">
      <div className="why-icon">🔄</div>
      <h4>Continuity of Care</h4>
      <p>
        From OPD to admission or follow-up—your care journey stays connected.
      </p>
    </div>
  </div>

  <div className="why-highlight">
    <h3>OPD Care That Goes Beyond Consultation</h3>
    <p>
      At Synergy Superspeciality Hospital, OPD services are designed to deliver
      confidence, clarity, and continuity — not just prescriptions.
    </p>
  </div>
</div>


           
          <div className="service-card" style={{marginTop: '60px'}}>
            <div className="service-header">
              <div className="service-icon">🏥</div>
              <h2>Peripheral OPD Services</h2>
            </div>
            <p className="service-description">
              Our Peripheral OPD services are an extension of our commitment to make advanced 
              superspeciality healthcare accessible, affordable, and closer to the community. 
              Through strategically located peripheral OPDs, we bring expert medical consultation 
              to patients in surrounding towns and semi-urban or rural areas.
            </p>

            <h4 style={{fontSize: '22px', fontWeight: '700', color: '#064972', margin: '30px 0 20px'}}>
              Bringing Superspeciality Care Closer to You
            </h4>
            <p className="service-description">
              Peripheral OPDs serve as the first point of medical contact, ensuring early diagnosis, 
              timely intervention, and appropriate referral when required. Patients receive the same 
              ethical, evidence-based care that Synergy Superspeciality Hospital is known for.
            </p>

            <h4 style={{fontSize: '22px', fontWeight: '700', color: '#064972', margin: '30px 0 20px'}}>
              Comprehensive Consultation & Initial Evaluation
            </h4>
            <ul className="service-list">
              <li>Specialist consultations by visiting Synergy doctors</li>
              <li>Detailed clinical evaluation and treatment advice</li>
              <li>Review of previous medical reports and investigations</li>
              <li>Guidance for further tests, procedures, or hospital admission if necessary</li>
            </ul>

            <div className="features-grid" style={{marginTop: '30px'}}>
              <div className="feature-item">
                <h4>Seamless Referral</h4>
                <p>Priority appointments at main hospital with clear communication between departments</p>
              </div>
              <div className="feature-item">
                <h4>Continuity of Care</h4>
                <p>Integrated system ensuring no repetition or confusion in treatment</p>
              </div>
              <div className="feature-item">
                <h4>Community-Focused</h4>
                <p>Reduced travel burden with cost-effective consultation services</p>
              </div>
            </div>
          </div>
 
          <div className="opd-cta">
            <h2>Experience Excellence in Outpatient Care</h2>
            <p>
              At Synergy Superspeciality Hospital, Rajkot, our OPD services are not just about 
              consultation—they are about comprehensive care, trust, and long-term health management, 
              delivered with compassion and excellence.
            </p>
            <p style={{fontSize: '20px', fontWeight: '600', marginTop: '20px'}}>
              Quality healthcare that reaches beyond hospital walls
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default OPDServices;