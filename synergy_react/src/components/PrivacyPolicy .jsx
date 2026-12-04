import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const PrivacyPolicy = () => {
  return (
    <>
      <Header />

      <style>{`
        .privacy-container {
          max-width: 1200px;
          margin: 180px auto;
          background: #ffffff;
          padding: 35px 40px;
          border-radius: 14px;
          box-shadow: 0px 6px 30px rgba(0,0,0,0.08);
          font-family: 'Inter', sans-serif;
          line-height: 1.8;
          color: #333;
        }

        .privacy-container h2 {
          font-size: 32px;
          font-weight: 800;
          margin-bottom: 30px;
          background: linear-gradient(90deg, #14A2A3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-align: center;
        }

        .privacy-container p {
          font-size: 17px;
          margin-bottom: 20px;
        }

        .section-title {
          font-size: 26px;
          margin-top: 45px;
          margin-bottom: 15px;
          color: #14A2A3;
          font-weight: 700;
          border-left: 6px solid #14A2A3;
          padding-left: 12px;
        }

        .privacy-container strong {
          color: #0d7c7d;
        }
      `}</style>

      <div className="privacy-container">
        <h2>Privacy Policy</h2>

        <p>
          Synergy Superspeciality Hospital  are required by law to maintain the privacy of your medical information, to provide you with this written Notice of Privacy Rights and Practices, and to abide by the terms of the Notice currently in effect.  This policy shall be applicable to the information collected or displayed on our website. We assure to take the privacy seriously and to keep your privacy and confidentiality of the information provided to us.
        </p>

        <p>
          We shall not intentionally or unless required under laws share the contents of any person with any outside authorities or any third party. We do not guarantee or assure that the electronic communications received from you or contents or records may not be accessible to the third parties.
        </p>

         

        {/* Section 2 */}
        <h3 className="section-title">Changes in the Privacy Policy</h3>

        <p>
       We reserve the right to amend our privacy policy and make the new provisions effective for all information we maintain from time to time. The revised policy will be posted in our facilities and offices, and will be available while obtaining the treatment from our hospital directly.  Your use of our website shall comprise of acceptance of any changes of this Privacy and Security Policy.        </p>

      

        {/* Section 3 */}
        <h3 className="section-title">Other Websites</h3>

        <p>
          We do not extend the security and privacy policy to any other websites except for this website. We do not make any warranty or give any security to the personal information disclosed by you to the other websites, even if such websites are linked to our website or they are using our website link.
        </p>
 

        {/* Section 4 */}
        <h3 className="section-title">Law and Jurisdiction</h3>

        <p>
         The information provided under this website and the terms and conditions therein are governed by and to be interpreted in accordance with Laws of India. Any dispute arising out of the use of this website whether in contract or tort or otherwise, shall be submitted to the jurisdiction of the courts in Rajkot, Gujarat, India for its resolution.
        </p>

         
      </div>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
