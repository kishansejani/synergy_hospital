import React from "react";

const Brand = () => {

   
  const brandImages = [
    "1.jpg", "2.jpeg", "3.jpg", "4.png", "5.jpg",
    "6.jpg", "7.png", "8.png", "9.jpg", "10.jpg",
    "11.png", "12.jpg", "13.png", "14.jpg", "15.jpg",
    "16.png", "17.png", "18.png", "19.png", "20.png",
    "21.png", "22.jpg", "23.png", "24.png", "25.png",
    "26.png", "27.png", "28.jpg", "29.jpg", "30.png",
    "31.png", "32.png", "33.png", "34.png", "35.png"
  ];

  
  const sliderImages = [...brandImages, ...brandImages];

  return (
    <section className="brand-one">
      <style>{`
     .brand-one {
  position: relative;
  
  max-width: 1400px;
  margin: 0 auto;
  background: linear-gradient(135deg, #ffffff, #eef5ff);
  overflow: hidden;
}

.section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          font-size: 26px;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .containerzaq {
          max-width: 1400px;
          margin: 0 auto;
        }

        .brand-one::before,
        .brand-one::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          opacity: 0.15;
        }

        .brand-one::before {
          top: -120px;
          left: -120px;
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, #0d6efd, transparent);
        }

        .brand-one::after {
          bottom: -150px;
          right: -150px;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, #00c6ff, transparent);
        }

       .brand-slider-wrapper {
  width: 100%;
  overflow: hidden;
  padding: 30px 0 50px;  
}


        .brand-track {
          display: flex;
          width: max-content;
          animation: scroll 80s linear infinite;
        }

        .brand-track:hover {
          animation-play-state: paused;
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .brand-item {
          flex: 0 0 auto;
          padding: 20px;
        }

        .brand-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(8px);
          border-radius: 16px;
          padding: 20px 30px;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
          transition: 0.3s;
        }

        .brand-card:hover {
          transform: translateY(-8px) scale(1.06);
        }

        .brand-card img {
          height: 70px;
          object-fit: contain;
          transition: 0.3s;
        }

        .brand-card:hover img {
          transform: scale(1.08);
        }

        @media (max-width: 768px) {
          .brand-card { padding: 15px 20px; border-radius: 12px; }
          .brand-card img { height: 50px; }
          .section-title-heading { font-size: 26px; }
          .section-subtitless { font-size: 18px; }
          .brand-slider-wrapper { padding: 20px 0 30px; }
        }
      `}</style>

      <div className="containerzaq">
        <div className="section-title-box">
          <h6 className="section-subtitless">Our Trusted Partners</h6>
          <h2 className="section-title-heading">
            <span className="highlight"></span>Corporate Tie-Ups
          </h2>
          <div className="section-title-underline"></div>
        </div>

        <div className="brand-slider-wrapper">
          <div className="brand-track">
            {sliderImages.map((img, index) => (
              <div className="brand-item" key={index}>
                <div className="brand-card">
                  <img
                    src={`/src/assets/brand/${img}`}
                    alt={`Brand ${index + 1}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Brand;
