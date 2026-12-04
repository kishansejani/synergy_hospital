import React from "react";
import headerImg from "../assets/images/banners/clinical-excellence.jpg";
import homecareImg from "../assets/images/homecare/9421dd91564a68f5ae6c42393615f7e5.jpg";
import Footer from "./Footer";
import Header from "./Header";

const HomeCare = () => {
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

 
    <h3>Home Care</h3>
 
    <ul className="thm-breadcrumb list-unstyled">
      <li><a href="/">Home / Home Care</a></li>
    </ul>

  </div>
</section>


       
      <section
        style={{
          padding: "80px 0",
          background: "linear-gradient(135deg, #eef3f8, #dfe9f3)",
          overflow: "hidden",
        }}
      >
        <div
          className="containersds"
          style={{
            display: "flex",
            alignItems: "center",
            
            gap: "50px",
            marginLeft:"50px",
            flexWrap: "wrap",
          }}
        >
          {/* LEFT CONTENT */}
          <div style={{ flex: 1, minWidth: "320px" }}>
            <h2
              style={{
                fontSize: "38px",
                fontWeight: "800",
                color: "#005b89",
                marginBottom: "15px",
                animation: "fadeDown 1s ease forwards",
              }}
            >
              Synergy Homecare Services
            </h2>

            <p
              style={{
                fontSize: "18px",
                color: "#333",
                maxWidth: "760px",
                lineHeight: "30px",
                animation: "fadeDown 1.2s ease forwards",
              }}
            >
              Bringing compassionate healthcare to the comfort of your home — with
              care, precision, and expertise.
            </p>

            {/* GLASS BOX */}
            <div
              style={{
                marginTop: "35px",
                padding: "35px 40px",
                borderRadius: "18px",
                background: "rgba(255, 255, 255, 0.65)",
                boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
                backdropFilter: "blur(10px)",
                borderLeft: "6px solid #00a6b7",
                animation: "fadeUp 1s ease forwards",
              }}
            >
              <p
                style={{
                  fontSize: "17px",
                  color: "#222",
                  lineHeight: "28px",
                }}
              >
                Synergy Hospital extends health care services at the comfort and
                convenience of your home.
              </p>

              <h4
                style={{
                  marginTop: "20px",
                  color: "#005b89",
                  fontWeight: "700",
                  fontSize: "22px",
                }}
              >
                When would you need these services?
              </h4>

              {/* LIST */}
              <ul
                style={{
                  marginTop: "20px",
                  paddingLeft: "0",
                  listStyle: "none",
                  fontSize: "17px",
                  color: "#333",
                  lineHeight: "30px",
                }}
              >
                <li style={{ marginBottom: "10px" }}>
                  <i
                    className="fa fa-stethoscope"
                    style={{ color: "#00a6b7", marginRight: "10px", fontSize: "18px" }}
                  ></i>
                  Doctor Intervention is not required.
                </li>

                <li style={{ marginBottom: "10px" }}>
                  <i
                    className="fa fa-map-marker-alt"
                    style={{ color: "#00a6b7", marginRight: "10px", fontSize: "18px" }}
                  ></i>
                  Accessibility being a constraint to your nearest medical centre.
                </li>

                <li style={{ marginBottom: "10px" }}>
                  <i
                    className="fa fa-wheelchair"
                    style={{ color: "#00a6b7", marginRight: "10px", fontSize: "18px" }}
                  ></i>
                  Patient unable to visit hospital (disability or restricted mobility).
                </li>

                <li style={{ marginBottom: "10px" }}>
                  <i
                    className="fa fa-user-shield"
                    style={{ color: "#00a6b7", marginRight: "10px", fontSize: "18px" }}
                  ></i>
                  Senior citizen with no caretaker available.
                </li>

                <li style={{ marginBottom: "10px" }}>
                  <i
                    className="fa fa-vial"
                    style={{ color: "#00a6b7", marginRight: "10px", fontSize: "18px" }}
                  ></i>
                  Blood sample collection for frequent monitoring.
                </li>

                <li style={{ marginBottom: "10px" }}>
                  <i
                    className="fa fa-heartbeat"
                    style={{ color: "#00a6b7", marginRight: "10px", fontSize: "18px" }}
                  ></i>
                  Monitoring & evaluation of specific medical parameters.
                </li>
              </ul>

              <p
                style={{
                  marginTop: "25px",
                  fontSize: "17px",
                  color: "#222",
                  lineHeight: "28px",
                }}
              >
                Our services include <b>Homecare Lab Sample Collection, Nursing Care,
                and Physiotherapy</b>. Every service is tailored to your medical
                needs and performed by professionally trained doctors, nurses, and
                physiotherapists.
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            style={{
              flex: 1,
              minWidth: "420px",
              display: "flex",
              justifyContent: "center",
              animation: "floatImage 3s ease-in-out infinite",
            }}
          >
            <img
              src={homecareImg}
              alt="Homecare"
              style={{
                width: "100%",
                maxWidth: "480px",
                borderRadius: "20px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              }}
            />
          </div>
        </div>

        {/* Animations */}
        <style>{`
          @keyframes fadeUp {
            0% {opacity:0; transform:translateY(40px);}
            100% {opacity:1; transform:translateY(0);}
          }

          @keyframes fadeDown {
            0% {opacity:0; transform:translateY(-20px);}
            100% {opacity:1; transform:translateY(0);}
          }

          @keyframes floatImage {
            0% {transform: translateY(0);}
            50% {transform: translateY(-18px);}
            100% {transform: translateY(0);}
          }
        `}</style>
      </section>
      <Footer/>
    </>
  );
};

export default HomeCare;
