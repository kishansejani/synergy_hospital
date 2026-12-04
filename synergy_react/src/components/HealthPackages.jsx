import React, { useEffect, useState } from "react";
import axios from "axios";

import Header from "../components/Header";
import Footer from "../components/Footer";
import headerImg from "../assets/images/banners/health-checkup.jpg";

const API_URL =
  `${import.meta.env.VITE_SITE_URL}/admin_panel/Helthpackage/api_health_packages`;

const HealthPackages = () => {
const [packages, setPackages] = useState([]);
 
  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.status === "success") {
          setPackages(res.data.data);
        }
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  return (
    <>
      <Header />
 
      <section className="page-header mt-5">
        <style>{`
          .page-header {
            position: relative;
            display: block;
            overflow: hidden;
            z-index: 1;
            height: 480px;
          }
          
          .package-description-html  {     margin-top: 20px;
    color: #333;
    font-size: 15px;
    line-height: 1.7; }
          .package-description-html ul { display:none; }
          
          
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
          .page-header__bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(90deg, #064972, #064972);
            color: #fff;
            padding: 12px 20px;
          }
          .page-header__bottom h3 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
          }
          .thm-breadcrumb {
            padding: 0;
            margin: 0;
            list-style: none;
          }
          .thm-breadcrumb li a {
            color: #fff;
            font-weight: 600;
          }
        `}</style>

        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        />
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Health Package</h3>
          <ul className="thm-breadcrumb">
            <li>
              <a href="/">Home / Health Package</a>
            </li>
          </ul>
        </div>
      </section>

  

      <section className="health-packages-premium">
     <style>{`
            .containerazs{
              max-width:1400px;
              margin:0 auto;
            }
            .health-packages-premium {
                padding: 40px 0;
                 max-width:1400px;
              margin:0 auto;
                background: linear-gradient(135deg, #e3edf7, #f7fbff);
            }
            .section-title-premium {
                text-align: center;
                font-size: 45px;
                font-weight: 700;
                color: #074c6c;
                margin-bottom: 12px;
                 margin-top: 12px;
            }
            .section-sub-premium {
                text-align: center;
                color: #555;
                font-size: 18px;
                max-width: 1000px;
                margin-bottom: 55px;
                 margin-left: auto;
  margin-right: auto;
            }
            .packages-grid-premium {
                display: grid;
                padding:10px;
                grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
                gap: 35px;
            }
            .package-card-premium {
                background: rgba(255, 255, 255, 0.65);
                border-radius: 20px;
                padding: 25px;
                text-align: center;
                box-shadow: 0 12px 30px rgba(0,0,0,0.08);
                border: 1px solid rgba(255, 255, 255, 0.4);
                transition: all .45s ease;
                position: relative;
                overflow: hidden;
            }
            .package-card-premium::before {
                content: "";
                position: absolute;
                inset: 0;
                border-radius: 20px;
                padding: 2px;
                background: linear-gradient(135deg, #00e0ff, #0066ff);
                -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                -webkit-mask-composite: xor;
                        mask-composite: exclude;
                opacity: 0.6;
            }
            .highlight-gold::before {
                background: linear-gradient(135deg, #ffcc00, #ff8800);
            }
            .highlight-platinum::before {
                background: linear-gradient(135deg, #ff0303, #ff0000);
            }
            .package-card-premium:hover {
                transform: translateY(-12px) scale(1.03);
                box-shadow: 0 18px 45px rgba(0,0,0,0.18);
            }
            .package-img-premium img {
                width: 100%;
                height: 190px;
                border-radius: 16px;
                object-fit: cover;
                transition: .4s ease;
            }
            .package-card-premium:hover img {
                transform: scale(1.07);
            }
            .package-card-premium h3 {
                margin-top: 18px;
                font-size: 22px;
                font-weight: 700;
                color: #064f7a;
            }
            .package-card-premium .price {
                font-size: 20px;
                font-weight: 800;
                margin-top: 8px;
                color: #0082d1;
            }

            @media (max-width: 768px) {
                .page-header { height: 260px !important; }
                .page-header__bg { top: 70px !important; }
                .page-header__bottom { flex-direction: column !important; text-align: center; gap: 8px; padding: 15px 10px; }
                .page-header__bottom h3 { font-size: 24px; }
                .thm-breadcrumb li a { font-size: 14px; }
                .section-title-premium { font-size: 28px; }
                .section-sub-premium { font-size: 15px; margin-bottom: 30px; }
                .packages-grid-premium { gap: 20px; padding: 5px; }
                .package-card-premium { padding: 15px; }
                .package-img-premium img { height: 160px; }
                .package-card-premium h3 { font-size: 18px; }
                .health-checkup-steps { padding: 40px 10px; }
                .health-checkup-steps .section-title-premium { font-size: 24px; }
                .health-checkup-steps .steps-list { font-size: 14px; }
            }
        `}</style>

        <div className="containerazs">
          <h2 className="section-title-premium">
            Health Checkup Packages
          </h2>
          <p className="section-sub-premium">
            Our health checkup plans are designed to promote preventive healthcare through early detection and timely intervention. Offering a range of comprehensive and customizable packages, these plans include essential screenings, diagnostic tests, and expert consultations to assess overall health and identify potential risks. With accurate reporting, expert medical guidance, and convenient scheduling, our health checkup plans help individuals take proactive steps toward long-term wellness.
          </p>

          <div className="packages-grid-premium">
  {packages.length === 0 && (
    <p style={{ textAlign: "center", width: "100%" }}>
      No packages found
    </p>
  )}

  {packages.map((pkg) => (
    <a
      key={pkg.id}
      href={`/health-package/${pkg.id}`}    
      className="package-card-premium"
    >
    
    
      <div className="package-img-premium">
        <img src={pkg.image_url} alt={pkg.title} />
      </div>
      <h3>{pkg.title}</h3>
      <div 
                className="package-description-html"
                dangerouslySetInnerHTML={{ __html: pkg.description }}
              />
      <p className="price">₹ {pkg.price}/-</p>
    </a>
  ))}
</div>

        </div>
      </section>
        <section className="health-checkup-steps">
  <div className="containerazs">
    <h2 className="section-title-premium">Steps to Keep in Mind</h2>
    <ul className="steps-list">
      <li>Prior appointment is mandatory to ensure a smooth and hassle-free experience.</li>
      <li>Appointments should be scheduled at least 24 hours in advance by calling between 9:00am and 6:00pm, Monday to Saturday.</li>
      <li>Patients are required to report between 8:00am and 9:00 am at the Health Check-up Department of Synergy Hospital. The complete check-up process generally takes approximately 6 hours, though the duration may vary depending on the selected package.</li>
      <li>Patients are advised to bring all previous medical records, X-rays, and investigation reports at the time of the visit. Morning medications should not be taken on the day of the check-up; however, prescribed medicines may be carried along and consumed after blood and urine sample collection.</li>
      <li>All blood and urine samples are collected in a fasting state, so patients should observe a minimum 12-hour fast and completely avoid alcohol prior to the test, although water intake is permitted.</li>
      <li>Complimentary breakfast or home sample collection is included in all packages at no additional cost. </li>
      <li>Pregnant women are requested to inform the Radiology Department before undergoing any investigations. Additional tests, procedures, or super-specialist consultations can be arranged if required or upon request and will be charged separately as per actual costs. </li>
      <li>Relatives are welcome to accompany patients, and family involvement is encouraged during counselling sessions.</li>
    </ul>
  </div>

  <style jsx>{`
    .health-checkup-steps {
      padding: 50px 15px;
      background: linear-gradient(135deg, #f0f7fc, #e0f1ff);
    }
    .health-checkup-steps .section-title-premium {
      text-align: center;
      font-size: 36px;
      color: #064972;
      margin-bottom: 30px;
    }
    .health-checkup-steps .steps-list {
      max-width: 1000px;
      margin: 0 auto;
      list-style: decimal inside;
      font-size: 16px;
      line-height: 1.8;
      color: #333;
      padding-left: 15px;
    }
    .health-checkup-steps .steps-list li {
      margin-bottom: 15px;
    }
  `}</style>
</section>

      <Footer />
    </>
  );
};

export default HealthPackages;