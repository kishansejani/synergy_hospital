import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL =
  `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/SS_Speciality/api_ss_specialities`;

const SS_Speciality = () => {
  const [ss_specialities, setSS_Speciality] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.status === "success") {
          setSS_Speciality(res.data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  const getIcon = (name) => {
    const iconMap = {
      bed: "fa-hospital",
      icu: "fa-procedures",
      cathlab: "fa-heartbeat",
      dialysis: "fa-water",
      mri: "fa-x-ray",
      pharmacy: "fa-pills",
      emergency: "fa-ambulance",
    };

    const lowerName = name.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (lowerName.includes(key)) return icon;
    }
    return "fa-check-circle";
  };

  
  const stripHtmlTags = (html) => {
    if (!html) return "";
    
  
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    
    
    let text = tempDiv.textContent || tempDiv.innerText || "";
    
 
    text = text.replace(/\s+/g, ' ').trim();
    
    return text;
  };

  return (
    <section className="facilities-section">
      <style>{`
        .facilities-section {
          padding: 60px 0;
          background: #ffffff;
        }

        .facility-accordion {
          max-width: 1100px;
          margin: 0 auto;
        }

        .facility-item {
          border: 1px solid rgba(0,0,0,0.15);
          border-radius: 12px;
          margin-bottom: 20px;
          cursor: pointer;
          transition: 0.3s ease;
          background: #fff;
        }

        .facility-item.active {
          border-color: #0d6efd;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
        }

        .facility-title {
          padding: 18px 25px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-weight: 700;
        }

        .facility-title-left {
          display: flex;
          align-items: center;
          gap: 15px;
          font-size: 18px;
          color: #000;
        }
        
        .section-title-heading {
          font-size: 36px;
          font-weight: 700;
          line-height: 1.3;
          color: #0C3A42;
          background: linear-gradient(90deg, #000000ff, #009C9C);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: zoomTitle 2.5s infinite ease-in-out;
        }
        
        .section-title-underline {
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #00A5A5, #0077FF);
          margin: 14px auto 0;
          border-radius: 10px;
        }
        
        .facility-title-left i {
          font-size: 20px;
          color: #0d6efd;
        }

        .facility-toggle {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #0d6efd;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          transition: 0.3s ease;
        }

        .facility-item.active .facility-toggle {
          background: #dc3545;
        }

        .facility-content {
          max-height: 0;
          overflow: hidden;
          padding: 0 25px;
          transition: max-height 0.4s ease;
        }

        .facility-item.active .facility-content {
          max-height: 100%;
          padding-bottom: 20px;
        }

        .facility-content p {
          margin: 0;
          color: #475569;
          line-height: 1.6;
        }

        .loading-spinner,
        .no-facilities {
          text-align: center;
          padding: 50px;
          font-size: 18px;
          color: #0d6efd;
        }
      `}</style>

      <div className="containerpl">
        <div className="section-title-box text-center mb-5">
          <h6 className="section-subtitless">Excellence In Every Step</h6>
          <h2 className="section-title-heading">
            What Makes Star Synergy Special?
          </h2>
          <div className="section-title-underline"></div>
          <p style="font-size: 16px; margin-top: 10px; color: rgb(108, 117, 125);">Trusted by thousands of families across Saurashtra</p>
        </div>

        <div className="facility-accordion">
          {loading ? (
            <div className="loading-spinner">Loading facilities...</div>
          ) : ss_specialities.length === 0 ? (
            <div className="no-facilities">No specialities found</div>
          ) : (
            ss_specialities.map((specialities) => (
              <div
                key={specialities.id}
                className={`facility-item ${
                  activeId === specialities.id ? "active" : ""
                }`}
                onClick={() => toggleAccordion(specialities.id)}
              >
                <div className="facility-title">
                  <div className="facility-title-left">
                    <i className={`fa ${getIcon(specialities.name)}`}></i>
                    {specialities.name}
                  </div>
                  <div className="facility-toggle">
                    {activeId === specialities.id ? "−" : "+"}
                  </div>
                </div>

               
                
                <div className="facility-content"   dangerouslySetInnerHTML={{ __html: specialities.description }} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default SS_Speciality;