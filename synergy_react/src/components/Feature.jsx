import React, { useEffect } from "react";

const features = [
  {
    icon: "fas fa-heartbeat",
    title: "Quality Care",
    subtitle: "Personalized Treatment Plans",
    link: "wellSpring-wellness-center.html",
  },
  {
    icon: "fas fa-check",
    title: "Enhancing Quality Care",
    subtitle: "Advanced Medical Technology",
    link: "evergreen-medical-center.html",
  },
  {
    icon: "fas fa-hand-holding-heart",
    title: "Lives Through Care",
    subtitle: "Trusted By Thousands of Families",
    link: "pure-life-health-services.html",
  },
  {
    icon: "fas fa-hospital",
    title: "Compassionate Care",
    subtitle: "Round-the-clock Emergency Support",
    link: "vitality-health-solutions.html",
  },
];

const Feature = () => {

 
  useEffect(() => {
    const cards = document.querySelectorAll('.feature-one__feature-list li');
    cards.forEach(card => {
      const handleMouseMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
      }
      const handleMouseLeave = () => {
        card.style.transform = '';
      }
      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseleave', handleMouseLeave);
      }
    });
  }, []); 

  return (
    <section className="feature-one">
      <div className="container">
        <div className="feature-one__inner">

             <div className="section-title-box">
  

    <h2 className="section-title-heading">
        Your Wellness, Our Priority <br/>
              Empowering Healthier Lives
    </h2>

    <div className="section-title-underline"></div>
</div>

          

          <ul className="feature-one__feature-list">
            {features.map((feature, index) => (
              <li key={index}>
                <div className="feature-one__feature-list-left">
                  <div className="feature-one__feature-list-icon">
                    <i className={feature.icon}></i>
                  </div>
                  <h3 className="feature-one__feature-list-title">
                    <a href={feature.link}>{feature.title}</a>
                  </h3>
                </div>
                <div className="feature-one__feature-list-right">
                  <p className="feature-one__feature-list-sub-title">{feature.subtitle}</p>
                  <div className="feature-one__feature-list-arrow">
                    <a href={feature.link}>
                      <i className="fas fa-arrow-up"></i>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

       
      <style>{`
        :root {
          --primary-teal: #14a2a3;
          --primary-blue: #1f06ff;
          --dark: #111111;
          --white: #ffffff;
          --gray: #6b7280;
        }

        .feature-one {
          position: relative;
          
          max-width:1400px;
          margin: 0 auto;
          z-index: 1;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%);
          overflow: hidden;
        }
        
        
        .feature-one::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, rgba(20, 162, 163, 0.08), transparent);
          border-radius: 50%;
          animation: float 20s ease-in-out infinite;
        }

        .feature-one::after {
          content: '';
          position: absolute;
          bottom: -50%;
          left: -20%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(31, 6, 255, 0.06), transparent);
          border-radius: 50%;
          animation: float 25s ease-in-out infinite reverse;
        }

        @keyframes float {
          0%,100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, 50px) scale(1.1); }
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px;
          position: relative;
          z-index: 2;
        }

        .section-title {
          text-align: center;
          margin-bottom: 70px;
          animation: fadeInDown 0.8s ease;
        }

        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .section-title__tagline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 20px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 10px;
        }

        .section-title__tagline i {
          font-size: 24px;
          color: var(--primary-teal);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }

        .section-title__title {
          font-size: 48px;
          font-weight: 800;
          line-height: 1.3;
          color: var(--dark);
          max-width: 800px;
          margin: 0 auto;
          background: linear-gradient(135deg, var(--dark) 0%, var(--primary-teal) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .feature-one__feature-list {
          position: relative;
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .feature-one__feature-list li {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 45px;
          border-radius: 24px;
          backdrop-filter: blur(20px);
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          cursor: pointer;
          opacity: 0;
          transform: translateY(30px);
          animation: slideUp 0.6s ease forwards;
          border: 2px dotted rgb(13, 148, 136);
        }

        .feature-one__feature-list li:nth-child(1) { animation-delay: 0.1s; }
        .feature-one__feature-list li:nth-child(2) { animation-delay: 0.2s; }
        .feature-one__feature-list li:nth-child(3) { animation-delay: 0.3s; }
        .feature-one__feature-list li:nth-child(4) { animation-delay: 0.4s; }

        @keyframes slideUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .feature-one__feature-list li::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #53D1A2, #0B7CB2, #064972);
          opacity: 0;
          transition: opacity 0.5s ease;
          border-radius: 24px;
          z-index: 0;
        }

        .feature-one__feature-list li::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
          transform: rotate(45deg) translateX(-100%);
          transition: transform 0.6s ease;
        }

        .feature-one__feature-list li:hover::after {
          transform: rotate(45deg) translateX(100%);
        }

        .feature-one__feature-list li:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 60px rgba(20,162,163,0.2), 0 0 40px rgba(31,6,255,0.15);
          border-color: rgba(255,255,255,0.5);
        }

        .feature-one__feature-list li:hover::before {
          opacity: 1;
        }

        .feature-one__feature-list-left {
          display: flex;
          align-items: center;
          gap: 30px;
          max-width: 50%;
          position: relative;
          z-index: 1;
        }

        .feature-one__feature-list-icon {
          flex-shrink: 0;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffffff 0%, #f1f6ff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 25px rgba(20,162,163,0.15), inset 0 2px 8px rgba(255,255,255,0.8);
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          overflow: hidden;
        }

        .feature-one__feature-list-icon::before {
          content: '';
          position: absolute;
          inset: -10px;
        //   background: conic-gradient(from 0deg, var(--primary-teal), var(--primary-blue), var(--primary-teal));
          opacity: 0;
          transition: opacity 0.5s ease;
          animation: rotate 3s linear infinite;
          border-radius: 50%;
        }

        @keyframes rotate {
          to { transform: rotate(360deg); }
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-icon::before {
          opacity: 0.3;
        }

        .feature-one__feature-list-icon i {
          font-size: 44px;
          background: linear-gradient(135deg, var(--primary-teal), var(--primary-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          transition: all 0.5s ease;
          position: relative;
          z-index: 1;
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-icon {
          background: var(--white);
          transform: rotate(360deg) scale(1.1);
          box-shadow: 0 12px 35px rgba(255,255,255,0.3), inset 0 2px 15px rgba(20,162,163,0.2);
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-icon i {
          transform: scale(1.2);
          filter: drop-shadow(0 0 10px rgba(255,255,255,0.8));
        }

        .feature-one__feature-list-title {
          font-size: 28px;
          font-weight: 800;
          line-height: 1.3;
          margin: 0;
          position: relative;
          z-index: 1;
        }

        .feature-one__feature-list-title a {
          color: var(--dark);
          text-decoration: none;
          transition: all 0.4s ease;
          display: inline-block;
          position: relative;
        }

        .feature-one__feature-list-title a::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 3px;
          transition: width 0.4s ease;
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-title a {
          color: var(--white);
          transform: translateX(5px);
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-title a::after {
          width: 100%;
        }

        .feature-one__feature-list-right {
          display: flex;
          align-items: center;
          gap: 30px;
          position: relative;
          z-index: 1;
        }

        .feature-one__feature-list-sub-title {
          font-size: 17px;
          font-weight: 600;
          letter-spacing: 0.3px;
          
          color: var(--gray);
          transition: all 0.4s ease;
          max-width: 350px;
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-sub-title {
          color: rgba(255, 255, 255, 0.95);
          transform: translateX(-5px);
        }

        .feature-one__feature-list-arrow a {
          width: 65px;
          height: 65px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          color: var(--primary-teal);
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 6px 20px rgba(20, 162, 163, 0.15);
          text-decoration: none;
          position: relative;
          overflow: hidden;
        }

        .feature-one__feature-list-arrow a::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--white);
          border-radius: 50%;
          transform: scale(0);
          transition: transform 0.5s ease;
        }

        .feature-one__feature-list-arrow a i {
          position: relative;
          z-index: 1;
          transition: all 0.5s ease;
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-arrow a {
          background: var(--white);
          transform: rotate(45deg) scale(1.15);
          box-shadow: 0 10px 30px rgba(255,255,255,0.4);
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-arrow a::before {
          transform: scale(1);
        }

        .feature-one__feature-list li:hover .feature-one__feature-list-arrow a i {
          color: #0d9488;
          transform: rotate(0deg) scale(1.1);  
        }

        @media (max-width: 992px) {
          .feature-one { padding: 40px 0; }
          .section-title-heading { font-size: 32px; padding: 0 10px; }
          .feature-one__feature-list { gap: 20px; }
          .feature-one__feature-list li { 
            padding: 25px 20px; 
            flex-direction: row; 
            text-align: left;
            gap: 15px;
          }
          .feature-one__feature-list-left { max-width: 60%; }
          .feature-one__feature-list-right { max-width: 40%; gap: 15px; }
          .feature-one__feature-list-title { font-size: 20px; }
          .feature-one__feature-list-sub-title { font-size: 14px; }
        }

        @media (max-width: 768px) {
          .section-title-heading { font-size: 24px; margin-bottom: 30px; }
          .feature-one__feature-list li { 
            flex-direction: column; 
            text-align: center;
            gap: 20px;
          }
          .feature-one__feature-list-left, 
          .feature-one__feature-list-right { 
            max-width: 100%; 
            width: 100%; 
            justify-content: center; 
            flex-direction: column;
          }
          .feature-one__feature-list-icon { width: 80px; height: 80px; }
          .feature-one__feature-list-icon i { font-size: 36px; }
          .feature-one__feature-list-title { font-size: 22px; }
          .feature-one__feature-list-sub-title { font-size: 15px; }
          .feature-one__feature-list-arrow a { width: 60px; height: 60px; }
        }

        @media (max-width: 480px) {
          .section-title-heading { font-size: 20px; }
          .feature-one__feature-list li { padding: 30px 15px; }
          .feature-one__feature-list-icon { width: 70px; height: 70px; }
          .feature-one__feature-list-icon i { font-size: 30px; }
          .feature-one__feature-list-title { font-size: 18px; }
        }
      `}</style>
    </section>
  );
};

export default Feature;
