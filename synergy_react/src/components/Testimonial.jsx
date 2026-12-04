import React, { useEffect, useState } from "react";
import axios from "axios";

const Testimonial = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Texttestimonial/api_text_testimonials`
      );

      if (res.data.status === "success") {
        setTestimonials(res.data.data);
      }
    } catch (error) {
      console.error("Testimonial API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading testimonials...</p>;
  }

  if (!testimonials.length) {
    return <p style={{ textAlign: "center" }}>No testimonials found</p>;
  }

  const item = testimonials[current];

  return (
    <section className="testimonial-one">
            <style>{`
        .testimonial-one {
          position: relative;
          display: block;
          
          max-width:1400px;
          margin: 0 auto;
          z-index: 1;
        }
    
        .testimonial-one__left {
          position: relative;
          display: block;
          margin-top:120px;
          margin-left: 20px;
          margin-right: 70px;
        }

        .testimonial-one__img img {
          width: 100%;
          border-radius: 12px;
          
          max-height:500px;
          margin-bottom: 100px;
        }

        .testimonial-one__right {
          position: relative;
          display: block;
          margin-top:50px;
        }

        .testimonial-one__right .section-title {
          margin-bottom: 36px;
        }

        .testimonial-one__carousel {
          position: relative;
          display: block;
          margin-top: 41px;
        }

        .testimonial-one__single {
          position: relative;
          display: block;
          background-color: #f7f9ff;
          border-radius: 12px;
          border-bottom: 2px solid #0d6efd;
          padding: 40px 40px 79px;
          transition: all 0.3s ease;
        }

        .testimonial-one__ratting {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .testimonial-one__ratting span {
          font-size: 16px;
          color: #000;
        }

        .testimonial-one__ratting span.icon-star-color {
          color: rgba(0,0,0,0.3);
        }

        .testimonial-one__text {
          font-size: 18px;
          line-height: 26px;
          margin: 20px 0 32px;
          color:#222;
        }

        .testimonial-one__client-info h4 {
          font-size: 20px;
          font-weight: 700;
          margin: 0;
        }

        .testimonial-one__client-info h4 a {
          color: #000;
          text-decoration: none;
        }

        .testimonial-one__client-info p {
          margin-top: 8px;
          color: #49515c !important;
        }

        .testimonial-one__quote {
          position: absolute;
          bottom: 90px;
          right: 40px;
        }
.section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .testimonial-one__quote span {
          font-size: 55px;
          color: rgba(13,110,253,0.3);
        }

        /* Carousel Nav */
        .carousel-nav {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-top: 20px;
          margin-bottom:20px;
        }

        .carousel-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #0d6efd;
          color: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          font-size: 18px;
        }

        .carousel-btn:hover {
          background-color: #000;
        }

        @media (max-width: 768px) {
          .testimonial-one__left, .testimonial-one__right {
            margin: 0;
            text-align: center;
          }
          .testimonial-one__left { margin-top: 20px; }
          .testimonial-one__img img { margin-bottom: 30px; max-height: 300px; display: block; margin-left: auto; margin-right: auto; }
          .sections-title__title { font-size: 24px; text-align: center; display: block; width: 100%; left: 0 !important; }
          .section-subtitless { font-size: 16px; text-align: center; display: block; width: 100%; left: 0 !important; margin-bottom: 15px; }
          .testimonial-one__single { padding: 30px 20px 60px; }
          .testimonial-one__text { font-size: 14px; }
        }
      `}</style>
      <div className="container">
        <div className="row">
       
          <div className="col-xl-6">
            <div className="testimonial-one__left">
              <div className="testimonial-one__img">
                <img src={item.image_url} alt={item.patient_name} />
              </div>
            </div>
          </div>

         
          <div className="col-xl-6">
            <div className="testimonial-one__right">
              <div className="section-title text-left">
               <h6 className="section-subtitless">Patient's Testimonials</h6>
                <h3 className="sections-title__title">
                  Enhancing Lives Through Care
                </h3>
              </div>

              <div className="testimonial-one__single">
                <div className="testimonial-one__quote">
                  <span>"</span>
                </div>

                <div className="testimonial-one__ratting">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>

                <p className="testimonial-one__text">
                  {item.description}
                </p>

                <div className="testimonial-one__client-info">
                  <h4>{item.patient_name}</h4>
                  <p>{item.treatment}</p>
                </div>
              </div>
 
              <div className="carousel-nav">
                <div className="carousel-btn" onClick={prevSlide}>‹</div>
                <div className="carousel-btn" onClick={nextSlide}>›</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
