import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/awards-and-chievements.jpg";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Awards/api_awards`;

const Awards = () => {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fullImg, setFullImg] = useState("");
  const [open, setOpen] = useState(false);
 
  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        if(res.data.status === "success"){
          setAwards(res.data.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  const showAward = (src) => {
    setFullImg(src);
    setOpen(true);
  };

  const closeAward = () => setOpen(false);

  return (
    <>
      <Header />
      
    
   <section className="page-header mt-5">
     <style>{`
       .page-header {
  position: relative;
  overflow: hidden;
  height: 480px;
}

.page-header__bg {
  position: absolute;
  inset: 0; /* top, right, bottom, left = 0 */
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top center;  
  transform: translateY(40px); 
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
   
    
       <h3>Awards</h3>
    
       <ul className="thm-breadcrumb list-unstyled">
         <li><a href="/">Home / Awards</a></li>
       </ul>
   
     </div>
   </section>

      <style>{`
        .awards-section { 
          padding: 80px 20px; 
          max-width: 1400px; 
          margin: 0 auto; 
          font-family: 'Inter', sans-serif; 
        }
        
        .awards-section h2 { 
          font-size: 42px; 
          font-weight: 800; 
          text-align: center; 
          margin-bottom: 60px; 
          background: linear-gradient(90deg, #14A2A3, #1f06ff); 
          -webkit-background-clip: text; 
          -webkit-text-fill-color: transparent; 
        }
        
        .award-card { 
          display: flex;
          align-items: center;
          gap: 40px;
          border: 2px solid #14A2A3; 
          border-radius: 20px; 
          padding: 40px; 
          margin-bottom: 50px; 
          transition: transform 0.3s, box-shadow 0.3s;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }
        
        .award-card:hover { 
          transform: translateY(-8px); 
          box-shadow: 0 15px 35px rgba(20, 162, 163, 0.2); 
        }
        
        .award-card.reverse {
          flex-direction: row-reverse;
        }
        
        .award-image-container {
          flex: 0 0 45%;
          display: flex;
          justify-content: center;
          align-items: center;
         
          border-radius: 15px;
           
          
        }
        
        .award-card img { 
          width: 100%;
          max-width: 350px;
          height: auto;
          object-fit: contain;
          border-radius: 10px;
        }
        
        .award-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .award-title { 
          font-size: 28px; 
          font-weight: 700; 
          color: #111; 
          margin: 0;
          line-height: 1.3;
        }
        
        .award-desc { 
          font-size: 17px; 
          color: #555; 
          line-height: 1.6;
          margin: 0;
        }
        
        .show-award-btn { 
          padding: 14px 35px; 
          background: linear-gradient(135deg, #14A2A3 0%, #0e7f80 100%);
          color: #fff; 
          font-weight: 600; 
          font-size: 16px;
          border-radius: 10px; 
          cursor: pointer; 
          transition: all 0.3s; 
          border: none;
          align-self: flex-start;
          box-shadow: 0 4px 15px rgba(20, 162, 163, 0.3);
        }
        
        .show-award-btn:hover { 
          background: linear-gradient(135deg, #0e7f80 0%, #14A2A3 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(20, 162, 163, 0.4);
        }
        
        .award-lightbox { 
          position: fixed; 
          top:0; 
          left:0; 
          width: 100%; 
          height: 100%; 
          background: rgba(0,0,0,0.95); 
          display: flex; 
          justify-content: center; 
          align-items: center; 
          z-index: 9999; 
          animation: fadeIn 0.3s ease-in-out; 
        }
        
        .award-lightbox img { 
          max-width: 90%; 
          max-height: 90%; 
          border-radius: 15px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.5);
        }
        
        .close-lightbox { 
          position: fixed; 
          top: 30px; 
          right: 40px; 
          color: white; 
          font-size: 45px; 
          cursor: pointer; 
          z-index: 10000;
          transition: transform 0.2s;
        }
        
        .close-lightbox:hover {
          transform: scale(1.1);
        }
        
        @keyframes fadeIn { 
          from { opacity: 0; } 
          to { opacity: 1; } 
        }
        
        .loading { 
          text-align: center; 
          padding: 60px; 
          font-size: 22px; 
          color: #14A2A3; 
          font-weight: 600;
        }
        
        .no-awards { 
          text-align: center; 
          padding: 60px; 
          font-size: 20px; 
          color: #999; 
        }
        
        @media (max-width: 968px) {
          .award-card,
          .award-card.reverse {
            flex-direction: column;
          }
          
          .award-image-container {
            flex: 0 0 auto;
            width: 100%;
          }
          
          .award-title {
            font-size: 24px;
          }
          
          .awards-section h2 {
            font-size: 32px;
          }
        }
        @media (max-width: 768px) {
          .page-header { height: 260px !important; }
          .page-header__bg { transform: translateY(0px) !important; }
          .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
          .page-header__bottom h3 { font-size: 24px; }
          .thm-breadcrumb li { font-size: 14px; }
          .award-card { padding: 20px; gap: 20px; }
          .awards-section { padding: 40px 15px; }
        }
      `}</style>

      <section className="awards-section">
        <h2>Awards & Achievements</h2>
        {loading ? (
          <div className="loading">Loading awards...</div>
        ) : (
          awards.length > 0 ? (
            awards.map((award, index) => (
              <div className={`award-card ${index % 2 !== 0 ? 'reverse' : ''}`} key={index}>
                <div className="award-image-container">
                  <img src={award.person_img_url} alt={`Award ${index+1}`} />
                </div>
                <div className="award-content">
                  <h3 className="award-title">{award.title}</h3>
              
                  {award.award_img_url && (
                    <button className="show-award-btn" onClick={() => showAward(award.award_img_url)}>
                      Click here to view
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="no-awards">No awards found</div>
          )
        )}
      </section>

      {open && (
        <>
          <div className="close-lightbox" onClick={closeAward}>✖</div>
          <div className="award-lightbox" onClick={closeAward}>
            <img src={fullImg} alt="Award Full" />
          </div>
        </>
      )}

      <Footer />
    </>
  );
};

export default Awards;