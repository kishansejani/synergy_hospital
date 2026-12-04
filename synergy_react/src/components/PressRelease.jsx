import React, { useRef, useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/press-release.jpg";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Pressrelease/api_press_release`;

const PressRelease = () => {
  const [openEventId, setOpenEventId] = useState(null);
  const [pressReleases, setPressReleases] = useState({});
  const [loading, setLoading] = useState(true);
  const cardRefs = useRef({});

  useEffect(() => {
  
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.status === "success") {
          setPressReleases(res.data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
   
    Object.values(cardRefs.current).forEach((ref) => {
      if (ref) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) entry.target.classList.add("show");
          },
          { threshold: 0.2 }
        );
        observer.observe(ref);
      }
    });
  }, [pressReleases]);

  const toggleDetails = (eventId) => {
    setOpenEventId(openEventId === eventId ? null : eventId);
    
    if (openEventId !== eventId) {
      setTimeout(() => {
        const element = document.getElementById(`details-${eventId}`);
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 200);
    }
  };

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
            background: linear-gradient(90deg, #064972, #064972, #064972);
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
          <h3>Press Release</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li><a href="/">Home / Press Release</a></li>
          </ul>
        </div>
      </section>

      <style>{`
        .press-section {
          padding: 80px 20px;
          max-width: 1400px;
          margin: 0 auto;
          font-family: 'Inter', sans-serif;
        }

        .press-title {
          font-size: 42px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 50px;
          background: linear-gradient(90deg, #14A2A3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .press-year {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 30px;
          margin-top: 50px;
          color: #14A2A3;
          border-bottom: 3px solid #14A2A3;
          padding-bottom: 10px;
          display: inline-block;
        }

        .year-section {
          margin-bottom: 40px;
        }

        .press-card {
          display: flex;
          gap: 25px;
          background: #fff;
          padding: 25px;
          border-radius: 15px;
          position: relative;
          border-left: 6px solid #14A2A3;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s, box-shadow 0.3s;
          cursor: pointer;
          margin-bottom: 30px;
          opacity: 0;
          transform: translateY(30px);
        }

        .press-card.show {
          opacity: 1;
          transform: translateY(0);
          transition: all 0.6s ease-out;
        }

        .press-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
        }

        .press-date {
          background: #14A2A3;
          color: #fff;
          padding: 15px 18px;
          border-radius: 12px;
          font-size: 18px;
          text-align: center;
          min-width: 100px;
          max-height: 100px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          flex-shrink: 0;
        }

        .press-date span {
          font-size: 26px;
          font-weight: 700;
        }

        .press-info {
          flex: 1;
        }

        .press-info h3 {
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 12px;
          color: #111;
        }

        .press-desc {
          font-size: 16px;
          margin-bottom: 15px;
          line-height: 1.6;
          color: #333;
        }

        .read-more-btn {
          padding: 10px 20px;
          background: #14A2A3;
          color: #fff;
          font-weight: 600;
          border-radius: 8px;
          display: inline-block;
          cursor: pointer;
          transition: all 0.3s;
          border: none;
        }

        .read-more-btn:hover {
          background: #0e7f80;
        }

        .press-details {
          margin-top: 15px;
          background: #f4f4f4;
          padding: 25px;
          text-align:center;
          border-radius: 15px;
          border: 1px solid #e0e0e0;
          animation: fadeIn 0.5s ease-in-out;
          display: none;
        }

        .press-details.open {
          display: block;
        }

        .details-title {
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 15px;
          color: #14A2A3;
        }

        .details-main-img {
         
          max-height: 800px;
          border-radius: 12px;
          margin-bottom: 20px;
           
        }

        .loading-spinner {
          text-align: center;
          padding: 60px;
          font-size: 20px;
          color: #14A2A3;
        }

        .no-releases {
          text-align: center;
          padding: 60px;
          font-size: 18px;
          color: #666;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px);}
          to { opacity: 1; transform: translateY(0);}
        }

        @media(max-width: 768px) {
          .press-card {
            flex-direction: column;
            padding: 15px;
          }
          
          .press-date {
            width: 100%;
            max-width: 100px;
            padding: 10px;
          }
          
          .details-main-img {
            width: 100%;
            height: auto;
            max-height: none;
          }
          .page-header { height: 260px !important; }
          .page-header__bg { top: 70px !important; }
          .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
          .page-header__bottom h3 { font-size: 24px; }
          .thm-breadcrumb li { font-size: 14px; }
          .press-section { padding: 40px 15px; }
        }
      `}</style>

      <section className="press-section">
        <h2 className="press-title">Press Release</h2>

        {loading ? (
          <div className="loading-spinner">Loading press releases...</div>
        ) : Object.keys(pressReleases).length === 0 ? (
          <div className="no-releases">No press releases found</div>
        ) : (
          Object.keys(pressReleases)
            .sort((a, b) => b - a)  
            .map((year) => (
              <div key={year} className="year-section">
                <div className="press-year">{year}</div>

                {pressReleases[year].map((press) => (
                  <React.Fragment key={press.id}>
                    <div
                      className="press-card"
                      onClick={() => toggleDetails(press.id)}
                      ref={(el) => (cardRefs.current[press.id] = el)}
                    >
                      <div className="press-date">
                        <span>{press.day}</span> {press.month}
                      </div>

                      <div className="press-info">
                        <h3>{press.title}</h3>
                        <div
                          className="press-desc"
                          dangerouslySetInnerHTML={{ __html: press.description }}
                        ></div>

                        <div className="read-more-btn">
                          {openEventId === press.id ? "Show Less" : "Read More"}
                        </div>
                      </div>
                    </div>

                    <div
                      id={`details-${press.id}`}
                      className={`press-details ${
                        openEventId === press.id ? "open" : ""
                      }`}
                    >
                      <div className="details-title">Press Release Details</div>

                      <div
                        dangerouslySetInnerHTML={{ __html: press.description }}
                      ></div>

                      {press.image_url && (
                        <img
                          src={press.image_url}
                          className="details-main-img"
                          alt={press.title}
                        />
                      )}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            ))
        )}
      </section>

      <Footer />
    </>
  );
};

export default PressRelease;