import React from "react";
import hospitalImg from "../assets/images/certificate/fc6dd7b91f1ce9d5618ed1ed0073b32d.png";

const InfrastructureSection = () => {
  return (
        
<section class="infrastructure-section">
  <div class="infra-header">
    <h2>Infrastructure</h2>
  </div>
  <div class="infra-content">
    <div class="infra-left">
      <div class="infra-image">
       <img src={hospitalImg} alt="" />
      </div>
    </div>
    <div class="infra-right">
      <h3>Infrastructure</h3>
      <ul>
        <li>130 beded Superspeciality Hospital</li>
        <li>NABH Accredited</li>
        <li>Green initiative</li>
        <li>Approach road and Parking</li>
        <li>Ample Natural light for Patient care</li>
        <li>Bed lifts</li>
        <li>Pneumatic Tube System for transfer of blood sample & drugs</li>
      </ul>
    </div>
  </div>
<style>{`
.infrastructure-section {
  padding: 40px;
  max-width:1400px;
  margin:0 auto;
  background: #f8f9fb;
  font-family: Arial, sans-serif;
}
.infra-header h2 {
  background: #009688;
  color: #fff;
  padding: 15px 20px;
  display: inline-block;
  font-size: 24px;
  margin-bottom: 20px;
}
.infra-content {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}
.infra-left {
  flex: 1;
  min-width: 280px;
}
.infra-image img {
  width: 100%;
  max-width: 450px;
  border-radius: 8px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.2);
}
.infra-right {
  flex: 2;
  min-width: 350px;
}
.infra-right h3 {
  font-size: 20px;
  border-bottom: 2px solid #009688;
  display: inline-block;
  margin-bottom: 15px;
  padding-bottom: 5px;
}
.infra-right ul {
  list-style: none;
  padding: 0;
  margin-bottom: 20px;
}
.infra-right ul li {
  padding: 8px 0;
  position: relative;
  padding-left: 20px;
}
.infra-right ul li::before {
  content: "✓";
  color: #009688;
  font-weight: bold;
  position: absolute;
  left: 0;
}

@media (max-width: 768px) {
  .infrastructure-section {
    padding: 20px 15px;
  }
  .infra-left, .infra-right {
    min-width: 100% !important;
  }
  .infra-image img {
    max-width: 100%;
  }
}
  `}</style>
</section>
  );
};

export default InfrastructureSection;
