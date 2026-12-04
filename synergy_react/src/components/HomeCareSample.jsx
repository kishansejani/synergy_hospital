import React from "react";
import headerImg from "../assets/images/banners/health-checkup.jpg";
import homecareImg from "../assets/images/homecare/ae97aa6673537561f94edfa7aab80952.jpg";
import Footer from "./Footer";
import Header from "./Header";

const HomeCareSample = () => {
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

 
    <h3>Homecare Sample</h3>
 
    <ul className="thm-breadcrumb list-unstyled">
      <li><a href="/">Home / Homecare Sample</a></li>
    </ul>

  </div>
</section>

    
      <section
        style={{
          padding: "90px 0",
          background: "linear-gradient(135deg, #eef3f8, #dfe9f3)",
          overflow: "hidden",
           maxWidth: "1400px",
            margin: "0 auto",
          
        }}
      >
      
        <div
  className="containersas"
  style={{ maxWidth: "1400px", margin: "0 auto" }}
>
          
          <div className="row" style={{ alignItems: "center" , marginLeft:"5px"}}>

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
                Synergy Homecare Services
              </h2>
 
              <div
                style={{
                  marginTop: "10px",
                  padding: "25px 40px",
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
                  Our in-house lab collection services allow you to evaluate your
                  health status with complete comfort and convenience. We offer a
                  wide range of investigations at your home, from routine blood
                  sugar monitoring to advanced tests assessing kidney, heart,
                  liver and overall health.
                </p>

                <p
                  style={{
                    fontSize: "17px",
                    color: "#222",
                    lineHeight: "30px",
                    marginBottom: "18px",
                  }}
                >
                  With this service, you only need to visit the hospital for
                  doctor consultations or non-pathological investigations if
                  required. Your valuable time and effort spent in coming for
                  blood collection and report collection is saved.
                </p>

                <p
                  style={{
                    fontSize: "17px",
                    color: "#222",
                    lineHeight: "30px",
                    marginBottom: "18px",
                  }}
                >
                  Our trained and qualified lab technicians ensure safe and
                  hygienic sample collection from your home. All procedures and
                  reports strictly follow <b>NABH quality assurance protocols.</b>
                </p>

               
                <h4
                  style={{
                    color: "#005b89",
                    marginTop: "20px",
                    fontWeight: 700,
                  }}
                >
                  Our Homecare Services Include:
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
                  <li style={{ marginBottom: "8px" }}>
                    <i
                      className="fa fa-vial"
                      style={{ color: "#00a6b7", marginRight: "8px" }}
                    ></i>
                    Lab samples collected at your doorstep with prior appointment
                  </li>

                  <li style={{ marginBottom: "8px" }}>
                    <i
                      className="fa fa-file-medical"
                      style={{ color: "#00a6b7", marginRight: "8px" }}
                    ></i>
                    Lab reports delivered through courier or email
                  </li>

                  <li style={{ marginBottom: "8px" }}>
                    <i
                      className="fa fa-microscope"
                      style={{ color: "#00a6b7", marginRight: "8px" }}
                    ></i>
                    Specialized tests arranged as per requirement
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

           
            <div
              className="col-xl-5 col-lg-5 col-md-12"
              style={{ textAlign: "center", animation: "fadeRight 1s ease forwards" }}
            >
              <div
                style={{
                  marginTop: "30px",
                  position: "relative",
                  background: "rgba(255,255,255,0.75)",
                  padding: "0px",
                  width: "100%",
                  borderRadius: "20px",
                  backdropFilter: "blur(8px)",
                  border: "2px solid rgba(0,166,183,0.3)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                  transition: "0.35s ease",
                  cursor: "pointer",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-10px) scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 50px rgba(0,0,0,0.20)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 30px rgba(0,0,0,0.12)";
                }}
              >
                <img
                  src={homecareImg}
                  style={{
                    width: "100%",
                    borderRadius: "16px",
                    display: "block",
                  }}
                  alt="homecare"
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

export default HomeCareSample;
