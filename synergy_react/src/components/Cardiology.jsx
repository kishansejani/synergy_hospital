import React, { useEffect, useState } from "react";
import axios from "axios";

import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/cardiologists.jpg";

const API_URL =
  `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/api/specialities`;

const Cardiology = () => {
  const [specialities, setSpecialities] = useState([]);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.status === "success") {
          setSpecialities(res.data.data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="our-team-page">
      <Header />

      
      <section className="page-header mt-5">
        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        />
      </section>

     
      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Cardiology</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home / Cardiology</a>
            </li>
          </ul>
        </div>
      </section>

      
      <section className="team-two">
        <div className="containerac">
          <div className="doctors-grid">
            {specialities.length === 0 && (
              <p style={{ textAlign: "center" }}>No data found</p>
            )}

            {specialities.map((item) => (
              <div className="doctor-card oval" key={item.id}>
                <div className="doctor-info">
                  <h3 className="doctor-name">{item.cat_name}</h3>
                  <p className="doctor-specialty">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cardiology;
