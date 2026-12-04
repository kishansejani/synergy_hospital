import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import drImage from "../assets/Synergy Doctors/Dr Kinjal Bhatt - R.jpg";

const DrDetails = ({
  name = "Dr. Kinjal Bhatt",
  speciality = "Interventional Cardiologist",
  img = drImage,
  degree = "MD, DM Cardiology (AIIMS), FACC, FESC, FSCAI",
  patients = "20",
  experience = "10",
  certification = "15",
  biography = "",
  workingDays = "",
}) => {
  return (
    <>
      <Header />

       
      <style>{`
/*--------------------------------------------------------------
# Team Details
--------------------------------------------------------------*/
.team-details {
    position: relative;
    display: block;
    max-width: 1400px;
  margin: 0 auto;
    padding: 120px 0 120px;
    z-index: 1;
}

.team-details__top {
    position: relative;
    display: block;
    margin-bottom: 100px;
}

.team-details__left {
    position: relative;
    display: block;
    margin-right: 30px;
}

.team-details__img {
    position: relative;
    display: block;
}

.team-details__img img {
    width: 100%;
    border-radius: var(--careon-bdr-radius);
}

.team-details__social {
    position: absolute;
    bottom: 40px;
    left: 40px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.team-details__social a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 35px;
    height: 35px;
    font-size: 16px;
    color: var(--careon-black);
    background-color: var(--careon-extra);
    border-radius: 50%;
}

.team-details__social a:hover {
    color: var(--careon-white);
    background-color: var(--careon-base);
}

.team-details__right {
    margin-left: 45px;
    margin-top: 57px;
}

.team-details__name {
    font-size: 48px;
    font-weight: 700;
    line-height: 58px;
    margin-bottom: 10px;
    background: linear-gradient(90deg, #24c6dc,#3610f5);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.team-details__counter {
    display: flex;
    align-items: center;
    gap: 50px;
    margin-top: 40px;
    margin-bottom: 64px;
}

.team-details__counter li {
    display: flex;
    align-items: center;
    gap: 25px;
}

.team-details__counter li .icon span {
    font-size: 49px;
    color: var(--careon-base);
}

.team-details__counter-count-box {
    display: flex;
    align-items: center;
}

.team-details__counter-count-box h3,
.team-details__counter-count-box span {
    font-size: 24px;
    font-weight: 700;
    color: var(--careon-black);
}

.team-details__biography {
    background-color: var(--careon-white);
    box-shadow: 0px 4.4px 20px -1px rgba(19, 16, 34, 0.05);
    border-radius: var(--careon-bdr-radius);
    margin-left: -343px;
    padding: 42px 60px 41px;
}

.team-details__biography-title {
    font-size: 30px;
    font-weight: 700;
    margin-bottom: 22px;
}

.team-details__bottom-list li {
    display: flex;
    align-items: center;
    gap: 20px;
    border: 3px solid var(--careon-bdr-color);
    border-radius: var(--careon-bdr-radius);
    padding: 20px 29px;
}

.team-details__bottom-list li + li {
    margin-top: 30px;
}

.team-details__bottom-list li p {
    max-width: 155px;
    font-size: 24px;
    font-weight: 700;
    color: var(--careon-black);
}

/*--------------------------------------------------------------
# End
--------------------------------------------------------------*/
      `}</style>

       
      <div className="team-details">
        <div className="container">
          <div className="team-details__top">
            <div className="row">

               
              <div className="col-xl-6">
                <div className="team-details__left">
                  <div className="team-details__img">
                    <img src={img} alt={name} />
                    <div className="team-details__social">
                      <a href="#"><span className="icon-facebook" /></a>
                      <a href="#"><span className="icon-twitter" /></a>
                      <a href="#"><span className="icon-instagram" /></a>
                      <a href="#"><span className="icon-pinterest" /></a>
                    </div>
                  </div>
                </div>
              </div>

            
              <div className="col-xl-6">
                <div className="team-details__right">
                  <h3 className="team-details__name">{name}</h3>
                  <p className="team-details__sub-title">{speciality}</p>

                  <ul className="team-details__counter list-unstyled">
                    <li>
                      <div className="icon"><span className="icon-patient" /></div>
                      <div>
                        <div className="team-details__counter-count-box">
                          <h3>{patients}</h3><span>K</span>
                        </div>
                        <p>Patients</p>
                      </div>
                    </li>

                    <li>
                      <div className="icon"><span className="icon-tofi" /></div>
                      <div>
                        <div className="team-details__counter-count-box">
                          <h3>{experience}</h3><span>+ Year</span>
                        </div>
                        <p>Experiences</p>
                      </div>
                    </li>

                    <li>
                      <div className="icon"><span className="icon-certification" /></div>
                      <div>
                        <div className="team-details__counter-count-box">
                          <h3>{certification}</h3><span>+</span>
                        </div>
                        <p>Certification</p>
                      </div>
                    </li>
                  </ul>

                  <div className="team-details__biography">
                    <h3 className="team-details__biography-title">Biography</h3>
                    <p>
                      {biography ||
                        `Synergy Superspeciality Hospital has the best Cardiology infrastructure in Saurashtra & Kutch...`}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* BOTTOM SECTION */}
          <div className="team-details__bottom">
            <ul className="team-details__bottom-list list-unstyled">
              <li>
                <p>Speciality:</p>
                <span>{speciality}</span>
              </li>

              <li>
                <p>Degrees:</p>
                <span>{degree}</span>
              </li>

              <li>
                <p>Working Days:</p>
                <span
                  dangerouslySetInnerHTML={{
                    __html:
                      workingDays ||
                      `Mon–Fri : 10 AM – 2 PM <br> 5 PM – 7 PM <br> Sat : 10 AM – 2 PM`,
                  }}
                />
              </li>
            </ul>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default DrDetails;
