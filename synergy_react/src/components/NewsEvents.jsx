import React, { useRef, useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/news-event.jpg";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Newsevents/api_news_events`;

const NewsEvents = () => {
  const [openEventId, setOpenEventId] = useState(null);
  const [newsEvents, setNewsEvents] = useState({});
  const [loading, setLoading] = useState(true);
  const cardRefs = useRef({});

  useEffect(() => {
    // Fetch news & events from API
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.status === "success") {
          setNewsEvents(res.data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    // Intersection Observer for animation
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
  }, [newsEvents]);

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
          <h3>News & Events</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li><a href="/">Home / News & Events</a></li>
          </ul>
        </div>
      </section>

      <style>{`
        .news-section {
          padding: 80px 20px;
          max-width: 1400px;
          margin: 0 auto;
          font-family: 'Inter', sans-serif;
        }

        .news-title {
          font-size: 42px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 50px;
          background: linear-gradient(90deg, #14A2A3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .news-year {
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

        .news-card {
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

        .news-card.show {
          opacity: 1;
          transform: translateY(0);
          transition: all 0.6s ease-out;
        }

        .news-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
        }

        .news-date {
          background: #14A2A3;
          color: #fff;
          padding: 15px 18px;
          border-radius: 12px;
          font-size: 18px;
          text-align: center;
          min-width: 100px;
          max-height:100px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          flex-shrink: 0;
        }

        .news-date span {
          font-size: 26px;
          font-weight: 700;
        }

        .news-info {
          flex: 1;
        }

        .news-info h3 {
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 12px;
          color: #111;
        }

        .news-desc {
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

        .news-details {
          margin-top: 15px;
          background: #f4f4f4;
          padding: 25px;
          border-radius: 15px;
          border: 1px solid #e0e0e0;
          animation: fadeIn 0.5s ease-in-out;
          display: none;
        }

        .news-details.open {
          display: block;
        }

        .details-title {
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 15px;
          color: #14A2A3;
        }

        .details-main-img {
          width: 100%;
          max-height: 400px;
          border-radius: 12px;
          margin-bottom: 20px;
          object-fit: cover;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 15px;
          margin-top: 20px;
        }

        .gallery-img {
          width: 100%;
          height: 200px;
          border-radius: 10px;
          object-fit: cover;
          cursor: pointer;
          transition: transform 0.3s;
        }

        .gallery-img:hover {
          transform: scale(1.05);
        }

        .loading-spinner {
          text-align: center;
          padding: 60px;
          font-size: 20px;
          color: #14A2A3;
        }

        .no-events {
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
          .news-card {
            flex-direction: column;
            padding: 15px;
          }
          
          .news-date {
            width: 100%;
            max-width: 100px;
            padding: 10px;
          }
          
          .gallery-grid {
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          }
          .page-header { height: 260px !important; }
          .page-header__bg { top: 70px !important; }
          .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
          .page-header__bottom h3 { font-size: 24px; }
          .thm-breadcrumb li { font-size: 14px; }
          .news-section { padding: 40px 15px; }
        }
      `}</style>

      <section className="news-section">
        <h2 className="news-title">News & Events</h2>

        {loading ? (
          <div className="loading-spinner">Loading news & events...</div>
        ) : Object.keys(newsEvents).length === 0 ? (
          <div className="no-events">No news or events found</div>
        ) : (
          Object.keys(newsEvents)
            .sort((a, b) => b - a)  
            .map((year) => (
              <div key={year} className="year-section">
                <div className="news-year">{year}</div>

                {newsEvents[year].map((event) => (
                  <React.Fragment key={event.id}>
                    <div
                      className="news-card"
                      onClick={() => toggleDetails(event.id)}
                      ref={(el) => (cardRefs.current[event.id] = el)}
                    >
                      <div className="news-date">
                        <span>{event.day}</span> {event.month}
                      </div>

                      <div className="news-info">
                        <h3>{event.news_event_title}</h3>
                        <div
  className="news-desc"
  dangerouslySetInnerHTML={{ __html: event.news_event_description }}
></div>

                        <div className="read-more-btn">
                          {openEventId === event.id ? "Show Less" : "Read More"}
                        </div>
                      </div>
                    </div>

                 <div
  id={`details-${event.id}`}
  className={`news-details ${
    openEventId === event.id ? "open" : ""
  }`}
>
  <div className="details-title">Event Details</div>

  <div
    dangerouslySetInnerHTML={{ __html: event.description }}
  ></div>

  {event.image_url && (
    <img
      src={event.image_url}
      className="details-main-img"
      alt={event.title}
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

export default NewsEvents;