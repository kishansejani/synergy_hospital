import React from "react";
import headerImg from "../assets/images/banners/Physiotherapy.jpg";
import physioImg from "../assets/images/homecare/ae97aa6673537561f94edfa7aab80952.jpg";
import Header from "./Header";
import Footer from "./Footer";

const PhysiotherapyCare = () => {
  return (
    <>
    
      <Header/>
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
   
    
       <h3>Physiotherapy Care</h3>
    
       <ul className="thm-breadcrumb list-unstyled">
         <li><a href="/">Home / Physiotherapy Care</a></li>
       </ul>
   
     </div>
   </section>
   

 
      <section
        style={{
          padding: "90px 0",
          background: "linear-gradient(135deg, #eef3f8, #dfe9f3)",
          overflow: "hidden",
        }}
      >
        <div className="containercsa">
          <div className="row" style={{ alignItems: "center" ,marginLeft:"5px"}}>
            {/* LEFT CONTENT */}
            <div
              className="col-xl-7 col-lg-7 col-md-12"
              style={{ animation: "fadeLeft 1s ease forwards" }}
            >
              <h2
                style={{
                  fontSize: "38px",
                  fontWeight: 800,
                  color: "#005b89",
                  marginBottom: "20px",
                }}
              >
                Physiotherapy & Rehabilitation at Home
              </h2>

              <div
                style={{
                  marginTop: "10px",
                  padding: "35px 40px",
                  borderRadius: "18px",
                  background: "rgba(255, 255, 255, 0.65)",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
                  backdropFilter: "blur(10px)",
                  borderLeft: "6px solid #00a6b7",
                }}
              >
                <p
                  style={{
                    fontSize: "17px",
                    color: "#222",
                    lineHeight: "30px",
                    marginBottom: "18px",
                  }}
                >
                  Physiotherapy and rehabilitation aims at alleviating pain and
                  reduced mobility. We provide a guided and protocol-based care
                  plan administered by highly qualified physiotherapists at a
                  time most convenient to the patient.
                </p>

                <p
                  style={{
                    fontSize: "17px",
                    color: "#222",
                    lineHeight: "30px",
                    marginBottom: "18px",
                  }}
                >
                  Our physiotherapists help patients regain mobility as far as
                  possible by assessing, diagnosing and treating disabilities.
                  Conditions such as back pain, paralysis, sports injuries,
                  neurological disorders, cerebral palsy, elderly joint disorders
                  and post-surgery cases benefit immensely from our home care
                  services.
                </p>

                <h4
                  style={{
                    color: "#005b89",
                    marginTop: "20px",
                    fontWeight: 700,
                  }}
                >
                  Our Physiotherapy Services Include:
                </h4>

                <ul
                  style={{
                    marginTop: "18px",
                    paddingLeft: 0,
                    listStyle: "none",
                    fontSize: "17px",
                    color: "#333",
                    lineHeight: "30px",
                  }}
                >
                  <li style={{ marginBottom: "10px" }}>
                    <i
                      className="fa fa-file-medical"
                      style={{
                        color: "#00a6b7",
                        marginRight: "10px",
                        fontSize: "18px",
                      }}
                    ></i>
                    Specialized Manipulative Physiotherapy
                  </li>

                  <li style={{ marginBottom: "10px" }}>
                    <i
                      className="fa fa-heartbeat"
                      style={{
                        color: "#00a6b7",
                        marginRight: "10px",
                        fontSize: "18px",
                      }}
                    ></i>
                    Chest / Cardiac Physiotherapy
                  </li>

                  <li style={{ marginBottom: "10px" }}>
                    <i
                      className="fa fa-user-md"
                      style={{
                        color: "#00a6b7",
                        marginRight: "10px",
                        fontSize: "18px",
                      }}
                    ></i>
                    Manual Physiotherapy
                  </li>

                  <li style={{ marginBottom: "10px" }}>
                    <i
                      className="fa fa-brain"
                      style={{
                        color: "#00a6b7",
                        marginRight: "10px",
                        fontSize: "18px",
                      }}
                    ></i>
                    Neuro Physiotherapy & Rehabilitation
                  </li>
                </ul>

                <div
                  style={{
                    marginTop: "25px",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#d80f2a",
                  }}
                >
                  📞 Home Care No: +91 95121 40074
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div
              className="col-xl-5 col-lg-5 col-md-12"
              style={{
                textAlign: "center",
                animation: "fadeRight 1s ease forwards",
              }}
            >
              <div
                style={{
                  marginTop: "30px",
                  position: "relative",
                  background: "rgba(255,255,255,0.75)",
                  padding: 0,
                  width: "100%",
                  borderRadius: "20px",
                  backdropFilter: "blur(8px)",
                  border: "2px solid rgba(0,166,183,0.3)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                  transition: "0.35s ease",
                  cursor: "pointer",
                }}
              >
                <img
                  src={physioImg}
                  style={{
                    width: "100%",
                    borderRadius: "16px",
                    display: "block",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
};

export default PhysiotherapyCare;
