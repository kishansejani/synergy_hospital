// Faq.jsx
import React, { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "What should I do in case of a medical emergency?",
    answer:
      "Healthcare is a crucial aspect of our well-being. From hospitals to clinics, it encompasses a wide range of healthcare services.",
  },
  {
    id: 2,
    question: "What are Dedicated to Better Health?",
    answer:
      "Healthcare is a crucial aspect of our well-being. From hospitals to clinics, it encompasses a wide range of healthcare services.",
  },
  {
    id: 3,
    question: "How can I maintain a healthy lifestyle?",
    answer:
      "Healthcare is a crucial aspect of our well-being. From hospitals to clinics, it encompasses a wide range of healthcare services.",
  },
];

const Faq = () => {
  const [activeId, setActiveId] = useState(2); 

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="faq-one">
      <style>{`
        .faq-one {
          position: relative;
          display: block;
          counter-reset: count;
          max-width:1400px;
          margin: 0 auto;
          z-index: 1;
        }
        .containerazx{
        max-width: 1400px;
          margin: 0 auto;
          // padding: 0 15px;
        }
        .faq-one__inner {
          position: relative;
          display: block;
          background-color: #f7f9ff;
          border-radius: 60px;
          padding: 120px 60px;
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
        .faq-one__left {
          position: relative;
          display: block;
          margin-right: 40px;
        }

        .faq-one__left .section-title {
          margin-bottom: 39px;
        }

        .accrodion {
          position: relative;
          display: block;
          border: 1px solid rgba(0,0,0,0.23);
          border-radius: 12px;
          transition: all 500ms ease;
          margin-bottom: 30px;
          cursor: pointer;
        }

        .accrodion-title {
          position: relative;
          display: block;
          padding: 20px 30px;
          padding-left: 80px;
          transition: all 200ms linear;
          font-weight: bold;
        }

        .accrodion-title h4 {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          line-height: 28px;
          color: #000;
        }

        .accrodion-title h4::before {
          content: "+";
          position: absolute;
          top: 50%;
          right: 30px;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: #0d6efd;
          color: #fff;
          transform: translateY(-50%);
          transition: all 0.3s ease;
        }
        
.section-subtitless {
          color: #0d6efd;
          font-size: 18px;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .accrodion.active .accrodion-title h4::before {
          content: "-";
        }

        .accrodion-content {
          max-height: 0;
          overflow: hidden;
          padding-left: 80px;
          padding-right: 50px;
          transition: max-height 0.4s ease;
        }

        .accrodion.active .accrodion-content {
          max-height: 300px;  
          margin-top: 10px;
           padding-bottom: 25px;
        }
        .accrodion-content .inner {
              padding-top: 5px;
            }

        .accrodion-content p {
          margin: 0;
          color:#222;
        }

        .faq-one__right {
          position: relative;
          display: block;
          margin-left: -10px;
        }

        .faq-one__img {
          position: relative;
          display: block;
          overflow: hidden;
          border-radius: 12px;
        }

        .faq-one__img::before {
          position: absolute;
          top: 0;
          left: -100%;
          display: block;
          content: '';
          width: 50%;
          height: 100%;
          background: linear-gradient(to right, rgba(255, 255, 255, .7) 0%, rgba(255, 255, 255, .3) 100%);
          transform: skewX(17deg);
          z-index: 1;
        }

        .faq-one__img:hover::before {
          animation: shine 1.9s;
        }

        @keyframes shine {
          0% { left: -100%; }
          100% { left: 100%; }
        }

        .faq-one__img img {
          width: 100%;
          border-radius: 12px;
        }

        @media (max-width: 768px) {
          .faq-one__inner {
            padding: 40px 15px;
            border-radius: 20px;
          }
          .faq-one__left {
            margin-right: 0;
            margin-bottom: 20px;
          }
          .section-title-heading { font-size: 22px; }
          .sections-title__title { font-size: 20px; }
          .accrodion-title { padding: 15px 50px 15px 20px; }
          .accrodion-title h4 { font-size: 15px; line-height: 1.5; }
          .accrodion-title h4::before { right: 10px; width: 25px; height: 25px; font-size: 16px; }
          .accrodion-content { padding-left: 20px; padding-right: 15px; }
        }
      `}</style>

      <div className="containerazx">
        <div className="faq-one__inner">
          <div className="row">
            <div className="col-xl-7">
              <div className="faq-one__left">
                <div className="section-title text-left sec-title-animation animation-style2">
                  <h6 className="section-subtitless">
                     Ask Question
                  </h6>
                  <h3 className="sections-title__title">
                    Partner in Health Matters Most Caring Always
                  </h3>
                </div>

                <div className="faq-one-accrodion">
                  {faqs.map((faq) => (
                    <div
                      key={faq.id}
                      className={`accrodion ${activeId === faq.id ? "active" : ""}`}
                      onClick={() => toggleAccordion(faq.id)}
                    >
                      <div className="accrodion-title">
                        <h4>{faq.question}</h4>
                      </div>
                      <div className="accrodion-content">
                        <div className="inner">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-xl-5">
              <div className="faq-one__right">
                <div className="faq-one__img">
                  <img
                    src="/src/assets/resources/faq-one-img-1.jpg"
                    alt="FAQ Illustration"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
