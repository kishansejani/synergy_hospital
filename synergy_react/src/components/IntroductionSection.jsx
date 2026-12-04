import React from "react";
import hospitalImg from "../assets/images/certificate/fc6dd7b91f1ce9d5618ed1ed0073b32d.png";

const IntroductionSection = () => {
  return (
    <section class="intro-overview py-5">
  <div class="containerxsa">
    <style>
      {`
.containerxsa{
    padding:10px;
}1
      `}
    </style>
    <div class="row align-items-center mb-5">
      <div class="col-lg-6 wow fadeInLeft" data-wow-delay="0.2s">
         
      <h2 class="section-titles" style={{ paddingLeft: "10px" }}>
  Overview
</h2>
        <p style={{ paddingLeft: "10px" }}>
        Synergy Superspeciality Hospital, one of the best super-specialty hospital in Rajkot with state-of-the-art infrastructure, serene ambience, enormous interiors, advanced medical facilities, dedicated nursing care and best doctors, has always strived to achieve the achieve the best clinical outcomes. In our constant endeavor to create a world-class patient-centric hospital, we have secured our position as one of the best multispecialty hospital in Rajkot with Google reviews rating of 4.9.
        </p>
        <p style={{ paddingLeft: "10px" }}>
        Accommodating close to 130 beds offering comprehensive primary care to quaternary care services with NABH and Digital NABH (first in its region) Accreditation. As one of the most trusted multispecialty hospital in Rajkot, we aspire to set up excellent clinical standards and keep on raising the benchmark.
        </p>
        
       <p style={{ paddingLeft: "10px" }}>
        Located in the posh western suburb of Rajkot, just 30 minutes from the airport, 10 minutes from railway and bus station and close to hotels & malls, the hospital is designed to ensure patients & caregivers never feel claustrophobic. Offering holistic treatment to every patient in a non-hospital-like environment.
        </p>
      </div>
      <div class="col-lg-6 text-center wow fadeInRight" data-wow-delay="0.4s">
    <img
  src={hospitalImg}
  alt="Vision"
  style={{ maxWidth: "100%", width: "500px", height: "auto" }}
/>
      </div>
    </div>
 <div class="row text-center">
   <div class="col-12 mb-5">      
   <h2 className="section-title-heading">At A Glance</h2>   
   <p class="text-muted">World-class healthcare services under one roof</p>
   <div className="section-title-underline"></div>   
   </div>
  
  <div class="col-md-3 col-sm-6 mb-4 wow zoomIn" data-wow-delay="0.1s">
    <div class="overview-card p-4 rounded shadow-sm h-100">
      <span class="overview-icon"><i class="fas fa-bed"></i></span>
      <h5>130 Beds</h5>
      <p>Modern infrastructure & comfort care</p>
    </div>
  </div>

  
  <div class="col-md-3 col-sm-6 mb-4 wow zoomIn" data-wow-delay="0.2s">
    <div class="overview-card p-4 rounded shadow-sm h-100">
      <span class="overview-icon"><i class="fas fa-award"></i></span>
      <h5>NABH Accredited</h5>
      <p>First Digital NABH Hospital in Saurashtra & Kutch</p>
    </div>
  </div>


  <div class="col-md-3 col-sm-6 mb-4 wow zoomIn" data-wow-delay="0.3s">
    <div class="overview-card p-4 rounded shadow-sm h-100">
      <span class="overview-icon"><i class="fas fa-heartbeat"></i></span>
      <h5>Heart Transplant Centre</h5>
      <p>First in Saurashtra & Kutch region</p>
    </div>
  </div>

  
  <div class="col-md-3 col-sm-6 mb-4 wow zoomIn" data-wow-delay="0.4s">
    <div class="overview-card p-4 rounded shadow-sm h-100">
      <span class="overview-icon"><i class="fas fa-star"></i></span>
      <h5>Google Reviews 15000+</h5>
      <p>Most highly rated hospital on Google</p>
    </div>
  </div>

 
  <div class="col-md-3 col-sm-6 mb-4 wow zoomIn" data-wow-delay="0.5s">
    <div class="overview-card p-4 rounded shadow-sm h-100">
      <span class="overview-icon"><i class="fas fa-user-md"></i></span>
      <h5>Superspeciality Care</h5>
      <p>Advanced medical & surgical services</p>
    </div>
  </div>

   
  <div class="col-md-3 col-sm-6 mb-4 wow zoomIn" data-wow-delay="0.6s">
    <div class="overview-card p-4 rounded shadow-sm h-100">
      <span class="overview-icon"><i class="fas fa-brain"></i></span>
      <h5>Stroke Unit</h5>
      <p>Dedicated Brain Stroke Care Unit</p>
    </div>
  </div>

 
  <div class="col-md-3 col-sm-6 mb-4 wow zoomIn" data-wow-delay="0.7s">
    <div class="overview-card p-4 rounded shadow-sm h-100">
      <span class="overview-icon"><i class="fas fa-ambulance"></i></span>
      <h5>24×7 Emergency</h5>
      <p>Emergency & Ambulance services</p>
    </div>
  </div>

 
  <div class="col-md-3 col-sm-6 mb-4 wow zoomIn" data-wow-delay="0.8s">
    <div class="overview-card p-4 rounded shadow-sm h-100">
      <span class="overview-icon"><i class="fas fa-microscope"></i></span>
      <h5>Diagnostics</h5>
      <p>Advanced lab & imaging services</p>
    </div>
  </div>
</div>

  </div>
  <style>
    {`
.section-subtitle {
  color: #0d6efd;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 10px;
  display: inline-block;
}

.section-subtitles {
  color: #0d6efd;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 10px;
 margin-left: 250px;
  display: inline-block;
}
.section-titles {
  font-size: 32px;
  font-weight: 700;
  color: #0d6efd;
  margin-bottom: 20px;
}
.overview-card {
  background: #fff;
  transition: all 0.3s ease;
  border: 1px solid #eee;
}
.overview-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
}
.overview-icon {
  font-size: 40px;
  color: #0d6efd;
  display: block;
  margin-bottom: 15px;
}

@media (max-width: 768px) {
  .section-subtitles {
    margin-left: 0 !important;
    display: block;
    text-align: center;
  }
  .section-titles {
    font-size: 26px;
    text-align: center;
    padding-left: 0 !important;
  }
  .intro-overview p {
    padding-left: 0 !important;
    text-align: justify;
  }
}
`}
  </style>
</section>
  );
};

export default IntroductionSection;
