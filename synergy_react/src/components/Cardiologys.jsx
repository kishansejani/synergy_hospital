import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Import Images
import headerImg from "../assets/images/package/2f13a6fae516672e0ecad0f367662658.jpg";

import imgCardiologyPkg from "../assets/images/vision/2f13a6fae516672e0ecad0f367662658.jpg";

import drKinjal from "../assets/Synergy Doctors/Dr Kinjal Bhatt - R.jpg";
import drNilesh from "../assets/Synergy Doctors/Dr Nilesh Makadia - R.jpg";
import drTejas from "../assets/Synergy Doctors/Dr Tejas Pandya - R.jpg";
import drShrenik from "../assets/Synergy Doctors/Dr Shrenik Doshi  -R.jpg";

const Cardiologys = () => {
  return (
    <>
      <Header />

      {/* ---------------- PAGE HEADER ---------------- */}
<section className="page-header mt-5">
  <style>{`
    .page-header {
      position: relative;
      display: block;
      overflow: hidden;
      z-index: 1;
      height: 440px;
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

.page-header__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  
  background: linear-gradient(90deg,  #064972 ,  #064972 ,  #064972 );
  color: #ffffffff;  
  padding-left: 20px;
  padding-right: 20px;
 
}

    .page-header__bottom h3 {
      margin: 0;
      font-size: 32px;
      font-weight: 700;
      color: var(--careon-black);
    }

   
    .thm-breadcrumb {
      padding: 0;
      margin: 0;
      list-style: none;
    }

    .thm-breadcrumb li {
      display: inline-block;
      font-size: 18px;
      font-weight: 600;
      color: var(--careon-black);
    }

    .thm-breadcrumb li a {
      font-weight: 600;
      color: var(--careon-black);
    }

  `}</style>
 
  <div
    className="page-header__bg"
    style={{ backgroundImage: `url(${headerImg})` }}
  ></div>
</section>

 
<section className="containeraa">
  <div className="page-header__bottom">

 
    <h3>Cardiology</h3>
 
    <ul className="thm-breadcrumb list-unstyled">
      <li><a href="/">Home / Cardiology</a></li>
    </ul>

  </div>
</section>

      
      <section
        style={{
          padding: "60px 0",
          background: "#f5f7fb url('assets/images/backgrounds/pattern-light.png')",
          backgroundSize: "cover",
          
        }}
      >
         <div className="containeraxsqs" style={{ paddingLeft: "25px", paddingRight: "25px" }}>
          <h2
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#005b89",
              marginBottom: "30px",
            }}
          >
            Cardiology Package
          </h2>

          <div className="row" style={{ alignItems: "flex-start" }}>
            {/* LEFT COLUMN */}
             <div className="col-xl-5 col-lg-5 col-md-5" style={{ textAlign: "center" }}>
              <div
                style={{
                  position: "relative",
                  background: "rgba(255,255,255,0.85)",
                  padding: "5px",
                  borderRadius: "20px",
                  backdropFilter: "blur(6px)",
                  border: "2px solid rgba(0,166,183,0.3)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                  transition: "0.3s",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "-15px",
                    right: "-15px",
                    background: "linear-gradient(135deg, #ff4d4d, #d80f2a)",
                    color: "#fff",
                    padding: "14px 26px",
                    fontSize: "20px",
                    fontWeight: "800",
                    borderRadius: "50px 50px 50px 0",
                    transform: "rotate(-10deg)",
                    boxShadow: "0 10px 22px rgba(216,15,42,0.5)",
                    border: "3px solid #fff",
                  }}
                >
                  ₹ 3,500/-
                </div>

                <img
                  src={imgCardiologyPkg}
                  style={{
                    width: "100%",
                    display: "block",
                    borderRadius: "10px",
                  }}
                  alt="Cardiology"
                />
              </div>
            </div>

            {/* RIGHT COLUMN */}
            
            <div className="col-xl-7 col-lg-7 col-md-7">
              <div
                style={{
                  background: "#fff",
                  padding: "25px 30px",
                  borderRadius: "12px",
                  borderTop: "4px solid #00a6b7",
                  boxShadow: "0 4px 18px rgba(0,0,0,0.15)",
                }}
              >
                <h3 style={{ fontSize: "24px", fontWeight: "700", color: "#005b89" }}>
                  Cardiology Package
                </h3>

                <div
                  style={{
                    marginTop: "20px",
                    color: "#222",
                    fontSize: "16px",
                    lineHeight: "28px",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "8px 40px",
                  }}
                >
                  <div>➤ CBC</div>
                  <div>➤ Lipid Profile</div>
                  <div>➤ Blood Sugar (F+PPBS)</div>
                  <div>➤ ECG</div>
                  <div>➤ HbA1c</div>
                  <div>➤ 2D ECHO / TMT</div>
                  <div>➤ S. Electrolytes</div>
                  <div>➤ ECHO Screening</div>
                  <div>➤ S. Creatinine</div>
                  <div>➤ X-Ray Chest PA</div>
                  <div>➤ SGPT</div>
                  <div>➤ Dietician Consultation</div>
                  <div>➤ TSH</div>
                  <div>➤ Cardiologist Consultation</div>
                </div>

                <a
                  href="#appointment"
                  style={{
                    marginTop: "25px",
                    display: "inline-block",
                    background: "#00a6b7",
                    color: "#fff",
                    padding: "12px 26px",
                    fontSize: "16px",
                    fontWeight: "600",
                    borderRadius: "6px",
                    textDecoration: "none",
                    boxShadow: "0 4px 12px rgba(0,166,183,0.4)",
                  }}
                >
                  Book A Health Checkup
                </a>
              </div>
            </div>

           
          </div>
        </div>
      </section>

        {/* ---------------- DOCTORS SECTION ---------------- */}
          <section className="cardiology" id="cardiology">
          <style>{`
          
            .cardiology {
                padding: 100px 0;
                background: linear-gradient(135deg,#f9fcff,#eef5ff);
            }
            .cardiology__single {
                text-align: center;
                margin-bottom: 40px;
                border-radius: 20px;
                overflow: hidden;
                background: #fff;
                transition: all 0.4s ease;
                box-shadow: 0 5px 20px rgba(0,0,0,0.05);
            }
            .cardiology__single:hover {
                transform: translateY(-15px);
                box-shadow: 0 20px 50px rgba(0,0,0,0.15);
            }
            .cardiology__img-box {
                border-bottom: 5px solid #007bff;
                overflow: hidden;
            }
            .cardiology__img img {
                width: 100%;
                transition: .6s;
            }
            .cardiology__single:hover .cardiology__img img {
                transform: scale(1.15) rotate(2deg);
            }
            .cardiology__content {
                padding: 30px 20px;
            }
            .cardiology__title {
                font-size: 22px;
                font-weight: 700;
                margin-bottom: 8px;
            }
            .cardiology__title a {
                color: #222;
                text-decoration: none;
                position: relative;
                padding-bottom: 4px;
                transition: .3s;
            }
            .cardiology__title a::after {
                content: "";
                position: absolute;
                left: 0;
                bottom: -2px;
                width: 0%;
                height: 2px;
                background: #007bff;
                transition: width .4s;
            }
            .cardiology__title a:hover {
                color: #007bff;
            }
            .cardiology__title a:hover::after {
                width: 100%;
            }
            .cardiology__sub-title {
                font-size: 15px;
                color: #007bff;
                font-weight: 600;
            }
            .row { display: flex; flex-wrap: wrap; }
            .col-xl-3, .col-lg-3, .col-md-6 { width: 25%; padding: 15px; }
            @media(max-width: 992px) { .col-xl-3, .col-lg-3 { width: 50%; } }
            @media(max-width: 576px) { .col-xl-3 { width: 100%; } }
          `}</style>

          <div className="containerssa">
            <div className="row">

              {[
                { img: drKinjal, name: "Dr.Kinjal Bhatt", link: "/doctor-details_k" },
                { img: drNilesh, name: "Dr.Nilesh Makadia", link: "/doctor-details_n" },
                { img: drTejas, name: "Dr.Tejas Pandya", link: "/doctor-details_t" },
                { img: drShrenik, name: "Dr.Shrenik Doshi", link: "/doctor-details_s" },
              ].map((doc, i) => (
                <div className="col-xl-3 col-lg-3 col-md-6" key={i}>
                  <div className="cardiology__single">
                    <div className="cardiology__img-box">
                      <div className="cardiology__img">
                        <img src={doc.img} alt={doc.name} />
                      </div>
                    </div>

                    <div className="cardiology__content">
                      <h3 className="cardiology__title">
                        <a href={doc.link}>{doc.name}</a>
                      </h3>
                      <p className="cardiology__sub-title">Cardiology</p>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </section>

      <Footer />
    </>
  );
};

export default Cardiologys;
