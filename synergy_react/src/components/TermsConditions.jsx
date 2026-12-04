import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const TermsConditions = () => {
  return (
    <>
      <Header />

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes borderGrow {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .terms-container {
          max-width: 1200px;
          margin: 180px auto;
          padding: 20px 25px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          line-height: 1.8;
          color: #2d3748;
          animation: fadeInUp 0.8s ease-out;
        }

        
        .terms-title {
          font-size: 36px;
          font-weight: 800;
          margin-bottom: 20px;
          padding-left: 20px;
          border-left: 6px solid #14A2A3;
          background: linear-gradient(135deg, #14A2A3, #1f06ff, #14A2A3);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: slideInLeft 0.8s ease-out, gradientShift 3s ease infinite;
          position: relative;
        }

        .terms-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          height: 3px;
          background: linear-gradient(90deg, #14A2A3, #1f06ff);
          animation: borderGrow 1s ease-out 0.3s forwards;
          width: 0;
        }

        .terms-subtitle {
          font-size: 18px;
          color: #718096;
          margin-bottom: 50px;
          padding-left: 20px;
          animation: fadeInUp 0.8s ease-out 0.2s backwards;
        }

        
        .section-heading {
          margin-top: 60px;
          margin-bottom: 25px;
          padding-left: 18px;
          padding-top: 10px;
          padding-bottom: 10px;
          border-left: 5px solid #14A2A3;
          font-size: 26px;
          font-weight: 700;
          color: #0d7c7d;
          background: linear-gradient(90deg, rgba(20, 162, 163, 0.05), transparent);
          border-radius: 0 8px 8px 0;
          transition: all 0.3s ease;
          animation: slideInLeft 0.6s ease-out;
          position: relative;
          overflow: hidden;
        }

        .section-heading::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 0;
          background: linear-gradient(90deg, rgba(20, 162, 163, 0.1), transparent);
          transition: width 0.4s ease;
        }

        .section-heading:hover::before {
          width: 100%;
        }

        .section-heading:hover {
          padding-left: 25px;
          border-left-width: 7px;
          transform: translateX(5px);
        }

        
        .content-section {
          animation: fadeInUp 0.6s ease-out;
          margin-bottom: 30px;
        }

        .terms-container p {
          font-size: 17px;
          margin-bottom: 18px;
          color: #4a5568;
          animation: fadeInUp 0.6s ease-out;
          transition: color 0.3s ease;
        }

        .terms-container p:hover {
          color: #2d3748;
        }

        
        .terms-container ul {
          margin: 25px 0 35px 0;
          padding-left: 0;
          list-style: none;
        }

        .terms-container ul li {
          font-size: 17px;
          margin-bottom: 18px;
          padding-left: 40px;
          position: relative;
          color: #4a5568;
          animation: slideInLeft 0.5s ease-out backwards;
          transition: all 0.3s ease;
        }

        .terms-container ul li:nth-child(1) { animation-delay: 0.1s; }
        .terms-container ul li:nth-child(2) { animation-delay: 0.2s; }
        .terms-container ul li:nth-child(3) { animation-delay: 0.3s; }
        .terms-container ul li:nth-child(4) { animation-delay: 0.4s; }
        .terms-container ul li:nth-child(5) { animation-delay: 0.5s; }

         
        .terms-container ul li::before {
          content: '';
          position: absolute;
          left: 0;
              top: 8px;
    width: 12px;
    height: 12px;
          background: linear-gradient(135deg, #14A2A3, #1f06ff);
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .terms-container ul li::after {
          content: '✓';
          position: absolute;
          left: 7px;
          top: 6px;
          color: white;
          font-size: 14px;
          font-weight: bold;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .terms-container ul li:hover {
          padding-left: 50px;
          color: #2d3748;
        }

        .terms-container ul li:hover::before {
          transform: rotate(360deg) scale(1.2);
          box-shadow: 0 4px 12px rgba(20, 162, 163, 0.4);
        }

        .terms-container ul li:hover::after {
          opacity: 1;
        }

        
        .terms-container strong {
          color: #0d7c7d;
          font-weight: 700;
          position: relative;
          padding: 0 4px;
          transition: all 0.3s ease;
        }

        .terms-container strong:hover {
          color: #14A2A3;
        }

         
        .info-box {
          background: linear-gradient(135deg, rgba(20, 162, 163, 0.05), rgba(31, 6, 255, 0.05));
          border-left: 4px solid #14A2A3;
          padding: 25px;
          margin: 30px 0;
          border-radius: 0 12px 12px 0;
          animation: fadeInUp 0.6s ease-out;
          transition: all 0.3s ease;
        }

        .info-box:hover {
          box-shadow: 0 8px 24px rgba(20, 162, 163, 0.15);
          transform: translateX(5px);
        }

        .info-box p {
        
          margin-bottom: 0;
        }

         
        .submission-section {
          background: linear-gradient(135deg, rgba(20, 162, 163, 0.03), transparent);
          padding: 40px;
          border-radius: 16px;
          margin-top: 60px;
          border: 2px solid rgba(20, 162, 163, 0.1);
          animation: fadeInUp 0.8s ease-out;
          transition: all 0.3s ease;
        }

        .submission-section:hover {
          border-color: rgba(20, 162, 163, 0.3);
          box-shadow: 0 12px 32px rgba(20, 162, 163, 0.1);
        }

        .submission-heading {
          font-size: 28px;
          font-weight: 700;
          color: #14A2A3;
          margin-bottom: 25px;
          padding-left: 18px;
          border-left: 5px solid #14A2A3;
          animation: slideInLeft 0.6s ease-out;
        }
        
 .bullet-p {
  position: relative;
  padding-left: 26px;
  margin-bottom: 14px;
  line-height: 1.7;
  font-size: 16px;
}

.bullet-p::before {
  content: "";
  position: absolute;
  left: 0;
  top: 9px;
  width: 10px;
  height: 10px;
  background: linear-gradient(45deg, #007bff, #00c6ff);
  border-radius: 50%;
  animation: pulseDot 1.6s infinite ease-in-out;
}

@keyframes pulseDot {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.6);
    opacity: 0.4;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
        @media (max-width: 768px) {
          .terms-container {
            margin: 140px auto 60px;
            padding: 15px 20px;
          }

          .terms-title {
            font-size: 32px;
            padding-left: 15px;
          }

          .section-heading {
            font-size: 22px;
            padding-left: 15px;
          }

          .terms-container ul li {
            padding-left: 35px;
          }

          .submission-section {
            padding: 25px 20px;
          }
        }

        /* Scroll animation trigger */
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="terms-container">
        <h2 className="terms-title">Terms & Conditions</h2>
        <p className="terms-subtitle"> </p>

         
 

        

      

        <div className="content-section">
           <p>Please read and review these Terms of Use Agreement carefully before accessing or using this website. If you proceed to access or use this website, you are agreeing to abide by these terms of use, without any limitations. You may not access or use this website if you do not agree to these terms of use. Synergy Superspeciality Hospital reserve the right to add, remove or modify this information at any time without any prior notification.</p>
           <ul>
	<li>The information provided in this website is for general and/or educational purpose only. For information on a specific medicine or for answers to your own particular health concerns, you should always consult with your doctor or health care professional for their professional advice.</li>
	<li>Information on this website concerning products approved for marketing is subject to the full prescribing information for such products. Synergy Superspeciality Hospital does not recommend use of its products in a manner inconsistent with product labeling. Please check with your doctor or health care professional prior to taking any medications discussed within this website.</li>
	<li>While Synergy Superspeciality Hospital makes reasonable efforts to make sure that the information contained in this website is accurate, Synergy Superspeciality Hospital cannot guarantee the accuracy or completeness of such information. Synergy Superspeciality Hospital provides, and you agree to use, this information on an “AS IS” basis and on an “AS AVAILABLE” basis. Synergy Superspeciality Hospital makes no representations or warranties of any kind or nature with respect to this website or its contents and disclaims all representations and warranties, whether express or implied, created by law, contract or otherwise, including, without limitation, any warranties of merchantability, fitness for a particular purpose, title or non-infringement. In no event shall Synergy Superspeciality Hospital be liable for any damages of any kind or nature, including, without limitation, direct, indirect, special (including loss of profit), consequential or incidental damages arising from, or in connection with; the existence, access to, use of or inability to use this website; or from any materials, information, qualification or recommendations appearing in this website, regardless of whether Synergy Superspeciality Hospital has been advised as to the possibility of such damages. This limitation includes damage to, or for any viruses that infect, you computer equipment.</li>
	<li>You agree to indemnify and hold harmless Synergy Superspeciality Hospital and its employees, including without limitation, its directors, officers, agents and/or suppliers from damages, losses, costs, expenses including legal fees, resulting from you using this website and/or the information contained herein.</li>
	<li>The website and/or information contained herein is intended for use only by the patients, customers and health care professionals who are residents of India. Other countries may have laws, regulatory requirements and medical practices that differ from those in India. Synergy Superspeciality Hospital, therefore, advises the user that the information contained herein may not be appropriate for the users who are not residents of India.</li>
	<li>Any information received from user of this website including but not limited to, comments, questions, feedback, data, suggestions, ideas and alike is and will be deemed non-confidential. Synergy Superspeciality Hospital shall have no obligation of any kind with respect to such information and shall be free to use, reproduce, disclose and/or redistribute to others without limitation or use such information, including but not limited to ideas, concepts, know-how for the purpose of, including but not limited to, manufacturing, developing, marketing and/or advertising any products incorporating such information, either partly or wholly.</li>
	<li>The website and information herein is subject to copyright protection. Synergy Superspeciality Hospital gives you permission to copy documents published by Synergy Superspeciality Hospital on this website exclusively for non-commercial use only, provided any copy of these documents that you make shall retain all copyright and other proprietary notices contained herein. Except as expressly provided above, you may not otherwise copy, display, download, distribute, modify, reproduce, republish or retransmit any information, text or documents contained in this web site or any portion thereof in any electronic medium or in hard copy, or create any derivative work based on such images, text or documents, without the express written consent of Synergy Superspeciality Hospital. Nothing contained herein shall be construed as conferring by implication, estoppels or otherwise any license or right under any patent or trademark of Synergy Superspeciality Hospital, or any third party.</li>
	<li>All product names appearing herein are trademarks of Synergy Superspeciality Hospital unless noted otherwise. The use or misuse of any trademarks, not reasonably allowed by law, should be entirely avoided. Synergy Superspeciality Hospital would take every step to ensure enforcement of its intellectual property to the fullest possible extent of the law.</li>
	<li>Synergy Superspeciality Hospital website may contain links to other websites, as a useful resource to our visitors. Synergy Superspeciality Hospital advises users of the Synergy Superspeciality Hospital website that certain links on this website may lead to resources located on servers maintained by third parties over whom Synergy Superspeciality Hospital has no control. Synergy Superspeciality Hospital cannot guarantee, and make no representations as to, the accuracy of any website to which we provide a link or reference. Furthermore, it is your responsibility to take necessary precautions to prevent any damage to your computer equipment including but not limited to any “virus” infection.</li>
	<li>This Terms of Use Agreement and your use of the website and/or any information herein, shall be governed by the laws of the India without regard to its conflicts of laws principles. Any legal action or proceeding related to this website and/or information herein shall be brought exclusively in Supreme Court or High court of competent jurisdiction in India.</li>
	<li>Synergy Superspeciality Hospital reserves the right to add, remove, modify this website and/or information herein without prior notice.</li>
</ul>

<h3>Submission of Personal Information</h3>

<ul>
	<li>You agree that the personal information such as name, address, contact number etc. ("Personal Information") you provide to Synergy Superspeciality Hospital Hospitals upon registration and at the time of availing the Synergy Superspeciality Hospital Hospitals Services and at all other times will be true, accurate, current and complete. You agree to maintain and update the Personal Information and to keep the Personal Information true, accurate and complete.&nbsp;&nbsp; &nbsp;</li>
	<li>If you provide any Personal Information that is untrue, inaccurate, not current or complete, Synergy Superspeciality Hospital Hospitals has the right to suspend or terminate your Synergy Superspeciality Hospital Hospitals Account created on the Synergy Superspeciality Hospital Hospitals website and refuse any and/or all use, either present or future, of the services of Synergy Superspeciality Hospital Hospitals, including Synergy Superspeciality Hospital Hospitals Services, or any portion thereof. It is hereby clarified that Synergy Superspeciality Hospital Hospitals shall not be liable in any manner whatsoever for any loss or damage incurred by a Synergy Superspeciality Hospital Hospitals User or any dispute initiated by or against a Synergy Superspeciality Hospital Hospitals User, due any untrue, inaccurate, not current or incomplete Personal Information provided by such Synergy Superspeciality Hospital Hospitals User.</li>
	<li>You hereby agree that the Personal Information provided by you to Synergy Superspeciality Hospital Hospitals at the time of registration/admission on the Synergy Superspeciality Hospital Hospitals website or app or at the Hospital Units shall be collected, stored and used by Synergy Superspeciality Hospital Hospitals for the purpose of providing you efficient access to the Synergy Superspeciality Hospital Hospitals website and Synergy Superspeciality Hospital Hospitals Services. You hereby agree, acknowledge and grant your consent to Synergy Superspeciality Hospital Hospitals to share the contact information and other personal details, as may have been disclosed by the Synergy Superspeciality Hospital Hospitals User to the Partner Vendors and third party service providers engaged by Synergy Superspeciality Hospital Hospitals and you hereby confirm that you have no objection to receive promotional offers, deals, marketing material, promotional material and any other form of communications from Synergy Superspeciality Hospital Hospitals in such form as may be determined by Synergy Superspeciality Hospital Hospitals in its sole discretion, including electronic communications.</li>
	<li>You agree that the Review/Feedback provided by you on any of the business listing of Synergy Superspeciality Hospital group on search engines, social media etc. shall be used on our website.</li>
</ul>

<p><strong>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; OPD Medicine Return Policy</strong></p>

<p><strong>&nbsp;General Rule </strong></p>

<p><strong>&nbsp;Eligible for Return</strong></p>

<p>Return is allowed only if:</p>

<ul>
	<li>Wrong medicine dispensed</li>
	<li>Damaged or defective medicine</li>
	<li>Expired medicine given</li>
	<li>Doctor immediately changes/cancels prescription</li>
</ul>

<p><strong>Time Limit </strong></p>

<p>Medication returns are accepted within three months (90 days) of purchase.</p>

<p><strong>Conditions:</strong></p>

<ul>
	<li>Original bill is mandatory</li>
	<li>Medicines must be unopened and unused</li>
	<li>Must be in original packaging</li>
</ul>

<p><strong>Non-Returnable Items </strong></p>

<ul>
	<li>Opened or used medicines</li>
	<li>Temperature-sensitive items (insulin, vaccines)</li>
	<li>Special order medicines</li>
	<li>Personal care items</li>
</ul>

<p>&nbsp;<strong>Do’s &amp; Don’ts</strong></p>

<p>&nbsp;<strong>Do’s:</strong></p>

<ul>
	<li>Check medicines before leaving the pharmacy</li>
	<li>Keep the bill safe</li>
	<li>Store medicines properly</li>
	<li>Request return accepted within three months (90 days) of purchase.</li>
</ul>

<p><strong>Don’ts:</strong></p>

<ul>
	<li>Do not open medicine if you plan to return</li>
	<li>Do not return medicines without bill</li>
	<li>Do not return used or damaged medicines&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</li>
</ul>

<p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p>

<p><strong>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;ઓપીડી </strong><strong>દવા </strong><strong>પરત </strong><strong>કરવાની </strong><strong>નીતિ</strong></p>

<p><strong>&nbsp;</strong><strong>સામાન્ય </strong><strong>નિયમ</strong></p>

<p><strong>&nbsp;</strong><strong>પરત </strong><strong>લેવા </strong><strong>યોગ્ય </strong><strong>પરિસ્થિતિઓ</strong></p>

<p><strong>ફક્ત </strong><strong>નીચેની </strong><strong>પરિસ્થિતિઓમાં </strong><strong>પરત </strong><strong>સ્વીકારવામાં </strong><strong>આવશે:</strong></p>

<p><strong>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; • </strong> ખોટી દવા આપવામાં આવી હોય</p>

<p><strong>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; • </strong> દવા નુકસાનગ્રસ્ત અથવા ખરાબ હોય</p>

<p><strong>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; • </strong> સમાપ્ત તારીખ (Expiry) વાળી દવા આપવામાં આવી હોય</p>

<p><strong>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; • </strong> ડોક્ટરે તરત જ પ્રિસ્ક્રિપ્શન બદલ્યું અથવા રદ કર્યું હો</p>

<p><strong>સમય </strong><strong>મર્યાદા</strong></p>

<p><strong>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </strong><strong>દવા</strong><strong> </strong><strong>પરત</strong><strong> </strong><strong>ખરીદીના</strong><strong> </strong><strong>ત્રણ</strong><strong> </strong><strong>મહિના</strong><strong> (90 </strong><strong>દિવસ</strong><strong>) </strong><strong>ની</strong><strong> </strong><strong>અંદર</strong><strong> </strong><strong>સ્વીકારવામાં</strong><strong> </strong><strong>આવે</strong><strong> </strong><strong>છે</strong><strong>.</strong></p>

<p><strong>&nbsp;</strong><strong>જરૂરી </strong><strong>શરતો</strong></p>

<ul>
	<li>મૂળ બિલ ફરજિયાત છે</li>
	<li>દવા અનખોલેલી અને ન વપરાયેલી હોવી જોઈએ</li>
	<li>દવા મૂળ પેકિંગમાં હોવી જોઈએ</li>
</ul>

<p><strong>પરત </strong><strong>ન </strong><strong>લેવાતી </strong><strong>વસ્તુઓ</strong></p>

<ul>
	<li>ખોલેલી અથવા વપરાયેલી દવાઓ</li>
	<li>તાપમાન સંવેદનશીલ દવાઓ (ઇન્સુલિન, વેક્સિન)</li>
	<li>ખાસ ઓર્ડર પર મંગાવેલી દવાઓ</li>
	<li>પર્સનલ કેર વસ્તુઓ</li>
</ul>

<p><strong>શું</strong><strong> </strong><strong>કરવાનું અને </strong><strong>શું</strong><strong> </strong><strong>ન </strong><strong>કરવું</strong></p>

<p><strong>શું કરવું</strong></p>

<ul>
	<li>ફાર્મસી છોડતા પહેલા દવા ચકાસો</li>
 
	<li>બિલ સાચવી રાખો</li>
	<li>દવાઓ યોગ્ય રીતે સંગ્રહ કરો</li>
	<li>દવા પરત ખરીદીના ત્રણ મહિના (90 દિવસ) ની અંદર સ્વીકારવામાં આવે છે</li>
</ul>

<p><strong>&nbsp;</strong><strong>શું </strong><strong>ન</strong><strong> </strong><strong>કરવું</strong><strong> </strong></p>

<ul>
	<li>પરત કરવી હોય તો દવા ખોલશો નહીં</li>
 
	<li>બિલ વગર દવા પરત આપશો નહીં</li>
	<li>વપરાયેલી અથવા નુકસાનગ્રસ્ત દવા પરત આપશો નહીં</li>
</ul>
        </div>

       
       
      </div>

      <Footer />
    </>
  );
};

export default TermsConditions;