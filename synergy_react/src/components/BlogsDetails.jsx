import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

import b1 from "../assets/images/blogs/489e63ca35089a99196828a0ea297ac8.png";
import b2 from "../assets/images/blogs/16aaa05617179696869af8ed0ca58a05.png";
import b3 from "../assets/images/blogs/9487c2b49479a3a3e01262beffa1411b.jpg";
import b4 from "../assets/images/blogs/f00350142bdc859650dd4f9f2dfa8eda.png";

const BlogsDetails = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get("blog");

    const blogs = {
       1: {
    title: "Early Signs of Heart Disease: When to Consult a Cardiologist",
    date: "October 7, 2025",
    image:b1,
    content: `
        <p>Heart disease remains one of the leading causes of morbidity and mortality worldwide, including in India. Despite advancements in cardiac care, the burden continues to rise, largely due to late diagnosis and lack of awareness about early symptoms.</p>

        <p>Recognizing the early signs of heart disease and seeking timely consultation with an experienced cardiologist in Rajkot can be life-saving.</p>

        <p>This article explores the initial symptoms of heart disease, when you should seek professional evaluation, and why Synergy Hospital is trusted for comprehensive heart disease treatment in Rajkot.</p>

        <h2>What are the Early Signs of Heart Disease?</h2>
        <p>Heart disease doesn’t always announce itself with dramatic symptoms. In many cases, the warning signs are subtle and gradual. Identifying them early allows for proactive management and significantly reduces the risk of serious complications.</p>

        <h3>Common Symptoms of Heart Problems Include:</h3>
        <ul>
            <li>Mild to moderate chest discomfort or tightness</li>
            <li>Shortness of breath during exertion or at rest</li>
            <li>Palpitations or irregular heartbeat</li>
            <li>Persistent fatigue or weakness</li>
            <li>Dizziness or lightheadedness</li>
            <li>Swelling in the legs, ankles, or feet</li>
            <li>Pain or discomfort in the jaw, shoulder, or arms</li>
        </ul>

        <p>If you or a family member is experiencing any of these symptoms of heart problems, it is essential to seek immediate evaluation by a qualified heart specialist in Rajkot.</p>

        <h2>When Should You See a Cardiologist?</h2>
        <p>Consulting a cardiologist in Rajkot is not limited to those already diagnosed with heart disease. There are multiple scenarios in which an expert consultation is highly recommended:</p>

        <h3>1. Presence of Risk Factors</h3>
        <p>Individuals with hypertension, diabetes, high cholesterol, or a history of smoking are at an elevated risk for cardiovascular conditions. Routine evaluations with a heart doctor in Rajkot are crucial for early detection and preventive care.</p>

        <h3>2. Family History of Cardiac Conditions</h3>
        <p>A family history of heart attacks or strokes—especially at a young age—warrants early screening and lifestyle counselling by a cardiologist to mitigate genetic risks.</p>

        <h3>3. Unexplained Physical Symptoms</h3>
        <p>Ongoing fatigue, breathlessness, or chest discomfort—even if mild—should never be ignored. These are among the most frequently overlooked early signs of heart disease.</p>

        <h3>4. Sedentary Lifestyle or Obesity</h3>
        <p>A lack of physical activity and poor dietary habits can silently contribute to the development of heart conditions. Early evaluation allows for timely intervention and guidance.</p>

        <h2>Synergy Hospital: Trusted for Heart Disease Treatment in Rajkot</h2>
        <p>Synergy Hospital is a leading multi-speciality institution offering advanced cardiac care delivered by some of the best cardiologists in Rajkot. The hospital is committed to clinical excellence, compassionate care, and the use of cutting-edge technology in cardiac diagnosis and treatment.</p>

        <h3>What Makes Synergy Hospital a Premier Choice?</h3>

        <h4>Experienced Cardiology Team</h4>
        <p>Our cardiac unit is led by highly qualified and board-certified heart specialists in Rajkot, known for their clinical expertise in diagnosing and treating complex cardiac conditions.</p>

        <h4>State-of-the-Art Diagnostics</h4>
        <p>We offer a full suite of advanced diagnostic services, including ECG, 2D-Echocardiography, TMT, and Holter Monitoring. These tests ensure precise and early diagnosis, forming the foundation for effective treatment.</p>

        <h4>Emergency & Interventional Cardiology</h4>
        <p>From acute chest pain management to angiography, angioplasty, and critical care, our hospital is equipped for 24x7 cardiac emergencies.</p>

        <h4>Holistic Cardiac Rehabilitation</h4>
        <p>Post-treatment care is integral to recovery. We offer personalized lifestyle modification programs, dietary counselling, and regular follow-ups for long-term heart health.</p>

        <p>Whether you're seeking a second opinion or advanced heart disease treatment in Rajkot, Synergy Hospital ensures high-quality, ethical, and result-oriented care.</p>

        <h2>The Role of a Cardiologist in Preventive Healthcare</h2>
        <p>A cardiologist in Rajkot does much more than treat heart attacks. Today’s cardiac care also emphasizes preventive cardiology, which includes:</p>

        <ul>
            <li>Regular screening of high-risk individuals</li>
            <li>Early intervention based on diagnostic trends</li>
            <li>Diet, exercise, and medication plans</li>
            <li>Ongoing monitoring to avoid disease progression</li>
        </ul>

        <p>By collaborating with a trusted heart doctor in Rajkot, you can take proactive steps toward protecting your cardiovascular health and improving your quality of life.</p>

        <h2>Preparing for Your Cardiology Appointment</h2>
        <ul>
            <li>Bring previous medical records, especially any ECG, lab results, or imaging reports.</li>
            <li>Prepare a list of symptoms you've experienced, no matter how minor.</li>
            <li>Inform the doctor about your current medications and lifestyle habits.</li>
            <li>Be open to undergoing basic diagnostic tests if advised.</li>
        </ul>

        <p>Early-stage heart conditions can often be managed with lifestyle changes and medication, especially when diagnosed by a qualified heart specialist in Rajkot.</p>

        <h2>Importance of Regular Heart Checkups</h2>
        <p>Routine cardiac evaluations are essential, particularly for individuals over 40 or those with risk factors. Periodic visits to a heart doctor in Rajkot can help detect silent conditions such as:</p>

        <ul>
            <li>Coronary artery disease</li>
            <li>Arrhythmias (irregular heartbeat)</li>
            <li>Heart valve disorders</li>
            <li>Hypertensive heart disease</li>
            <li>Early-stage heart failure</li>
        </ul>

        <p>Regular monitoring leads to timely treatment, reducing the risk of emergency hospitalizations.</p>

        <h2>Take Charge of Your Heart Health</h2>
        <p>Cardiovascular diseases are often preventable. With the right medical support and lifestyle habits, long-term heart health is achievable. Here’s what you can do:</p>

        <ul>
            <li>Adopt a balanced, heart-friendly diet low in saturated fats and sodium</li>
            <li>Exercise regularly, at least 30 minutes a day</li>
            <li>Avoid tobacco and limit alcohol consumption</li>
            <li>Manage stress through relaxation techniques or professional counselling</li>
            <li>Schedule regular consultations with a qualified cardiologist in Rajkot</li>
        </ul>

        <h2>Conclusion</h2>
        <p>Heart health should never be taken for granted. Many cardiovascular conditions can be managed—or even prevented—if addressed early. Whether you're experiencing warning signs or simply want to take a proactive approach to your health, consulting the best cardiologist in Rajkot is a wise step.</p>

        <p>At Synergy Hospital, we are committed to offering comprehensive and compassionate cardiac care backed by experience, technology, and trust. Our team of skilled heart doctors in Rajkot is here to support your journey toward a healthier heart.</p>

        <h2>Book an Appointment</h2>
        <p>If you're concerned about your heart health or are seeking expert heart disease treatment in Rajkot, Synergy Hospital is here to help.</p>
        <p>Visit: <strong>www.synergyhospital.co.in</strong> or schedule your consultation with cardiologist doctors.</p>

        <p><strong>Tags:</strong> Heart doctor in Rajkot, Early signs of heart disease, Cardiologist in Rajkot, Best cardiologist in Rajkot, Heart specialist in Rajkot</p>
    `
},
2: {
    title: "Best Multispecialty Hospital in Rajkot: What Makes Synergy Hospital Stand Out?",
    date: "October 7, 2025",
    image:b2,
    content: `
        <p>Choosing the right hospital is one of the most important decisions you can make for your health and the well-being of your family. Whether it’s a minor illness or a major emergency, everyone looks for a hospital that offers expert care, modern facilities, and doctors who understand their needs.</p>

        <p>That’s why more and more people in Rajkot and nearby areas are trusting <strong>Synergy Hospital</strong>, widely regarded as the <strong>best multispecialty hospital in Rajkot</strong>. With a strong team of doctors, advanced medical technology, and a patient-first approach, Synergy Hospital stands out in delivering quality healthcare.</p>

        <h3>A Hospital for All Your Health Needs</h3>
        <p>Synergy Hospital is a true multispecialty hospital in Rajkot, offering treatment for a wide range of health problems under one roof. Instead of visiting different clinics for various health concerns, patients can find all medical services and top specialists in one place.</p>

        <p>From general checkups to complex surgeries, the hospital covers every major department, including cardiology, orthopaedics, neurology, nephrology, critical care, and emergency medicine.</p>

        <h3>Why Synergy Hospital is the Best Multispecialty Hospital in Rajkot</h3>
        <ul>
            <li><strong>Experienced Doctors:</strong> A team of highly qualified doctors and surgeons ensures accurate diagnosis and treatment.</li>
            <li><strong>Modern Equipment:</strong> Equipped with the latest machines for scanning, testing, surgeries, and monitoring.</li>
            <li><strong>Patient Care:</strong> Nurses and technicians provide kind and efficient care round the clock.</li>
            <li><strong>Hygiene & Safety:</strong> Strict cleanliness and safety protocols are maintained.</li>
            <li><strong>Affordable Services:</strong> Quality healthcare that is reliable and budget-friendly.</li>
        </ul>

        <h3>24x7 Emergency Hospital in Rajkot</h3>
        <p>Emergencies can happen anytime, and Synergy Hospital is a trusted <strong>24x7 emergency hospital in Rajkot</strong>. Whether it’s a heart attack, accident, stroke, or any critical condition, the emergency team is always ready.</p>

        <ul>
            <li>Round-the-clock ambulance service</li>
            <li>Trained emergency response staff</li>
            <li>Fully equipped ICU and operation theatres</li>
            <li>Quick diagnosis and immediate action</li>
        </ul>

        <h3>Services Offered at Synergy Hospital</h3>
        <p>Synergy Hospital provides expert care across all major medical departments. Here are some of the key specialties:</p>

        <h4>Cardiology in Rajkot</h4>
        <p>From preventive care to angioplasty and cardiac surgery, the Cardiology department offers complete heart care.</p>

        <h4>Cardiothoracic & Vascular Surgery</h4>
        <p>Specialized care for complex heart, lung, and vascular conditions.</p>

        <h4>Neurology & Neurosurgery</h4>
        <p>Treatment for stroke, epilepsy, Parkinson’s, spine disorders, and advanced brain surgeries.</p>

        <h4>Orthopaedic & Sports Medicine</h4>
        <p>Fractures, joint replacements, arthroscopy, sports injuries, and pain management.</p>

        <h4>Nephrology in Rajkot</h4>
        <p>Dialysis, kidney disease management, and transplant evaluations.</p>

        <h4>Critical Care & Pulmonology</h4>
        <p>24x7 ICU support and advanced respiratory care for lung-related conditions.</p>

        <h4>Oncology (Cancer Care)</h4>
        <p>Comprehensive cancer treatments including chemotherapy and surgical oncology.</p>

        <h4>Gastroenterology & Gastrosurgery</h4>
        <p>Endoscopies, liver and pancreatic care, and advanced GI surgeries.</p>

        <h4>General Surgery</h4>
        <p>Hernia, gallbladder, appendix, and other routine surgeries.</p>

        <h4>Plastic & Reconstructive Surgery</h4>
        <p>Cosmetic, trauma, burn, and reconstructive procedures.</p>

        <h4>Radiology & Diagnostics</h4>
        <p>MRI, CT scan, ultrasound, X-rays, and fast reporting.</p>

        <h4>Pathology</h4>
        <p>Accurate blood, urine, and biopsy testing.</p>

        <h4>Anaesthesia</h4>
        <p>Safe and expert anesthesia support during surgeries.</p>

        <h4>Rheumatology & Clinical Immunology</h4>
        <p>Treatment for joint pain, autoimmune diseases, and rheumatoid arthritis.</p>

        <h3>Patient-Centric Approach with a Human Touch</h3>
        <p>At Synergy Hospital, patients are treated like family. From admission to discharge, every step is handled with care and transparency. Doctors explain every condition and treatment in simple language, building trust and comfort.</p>

        <h3>Conclusion</h3>
        <p><strong>Synergy Hospital</strong> has become a symbol of trust, expertise, and quality healthcare in Rajkot. Whether it’s a routine checkup, a serious illness, or an emergency, you can rely on the hospital’s wide range of services and medical excellence.</p>

        <p>If you’re searching for the best multispecialty hospital in Rajkot with 24x7 services, experienced doctors, and affordable care — Synergy Hospital is the name to trust.</p>

        <p><strong>Tags:</strong> Best multispecialty hospital in Rajkot, 24x7 Emergency Hospital in Rajkot, Cardiology in Rajkot, Nephrology in Rajkot</p>
    `
},

      3: {
    title: "Health Tips for Diabetics",
    date: "March 11, 2020",
    image:b3,
    // image: "assets/images/blogs/489e63ca35089a99196828a0ea297ac8.png",
    content: `
        <h1>Health Tips for Diabetics</h1>
        <p>Health Tips for Diabetics description. Managing diabetes requires awareness of diet, lifestyle, and organ health. One key organ to understand is the kidneys.</p>

        <h2>What are Kidneys?</h2>
        <p>The kidneys are two bean-shaped organs, each about the size of a fist, located on either side of the spine. They are mainly responsible for filtering waste products, excess water, and other impurities out of the blood. These toxins are stored in the bladder and then removed during urination.</p>

        <p>In addition to filtering blood, kidneys:</p>
        <ul>
            <li>Regulate pH, salt, and potassium levels in the body</li>
            <li>Produce hormones that regulate blood pressure</li>
            <li>Control the production of red blood cells</li>
            <li>Activate a form of vitamin D that helps the body absorb calcium</li>
        </ul>

        <p>Proper kidney function is essential for diabetics because high blood sugar can damage these organs over time. Maintaining a healthy diet, staying hydrated, monitoring blood sugar, and regular checkups help protect kidney health.</p>

        <p><strong>Tags:</strong> Diet For Diabetics</p>
    `
},

        4: {
    title: "World Kidney Day",
    date: "March 11, 2020",
    image:b4,
    // image: "assets/images/blogs/16aaa05617179696869af8ed0ca58a05.png",
    content: `
        <h1>World Kidney Day</h1>
        
        <h2>What are Kidneys?</h2>
        <p>The kidneys are two bean-shaped organs, each about the size of a fist, located on either side of the spine. They filter waste products, excess water, and other impurities from the blood. These toxins are stored in the bladder and removed during urination. Kidneys also regulate pH, salt, and potassium levels, produce hormones that regulate blood pressure, control red blood cell production, and activate vitamin D to help absorb calcium.</p>

        <h2>What is Kidney Disease?</h2>
        <p>Kidney disease occurs when your kidneys are damaged and cannot perform their function properly. Causes include diabetes, high blood pressure, and other chronic conditions. Untreated kidney disease can lead to weak bones, nerve damage, malnutrition, and eventually kidney failure.</p>

        <h2>Types of Kidney Disease</h2>
        <ul>
            <li><strong>Chronic Kidney Disease:</strong> Long-term kidney dysfunction, often caused by high blood pressure or diabetes. May lead to dialysis.</li>
            <li><strong>Kidney Stones:</strong> Crystallized minerals forming stones, sometimes requiring medical intervention.</li>
            <li><strong>Polycystic Kidney Disease:</strong> Genetic disorder causing cysts in kidneys, potentially causing kidney failure.</li>
            <li><strong>Urinary Tract Infections (UTIs):</strong> Can spread to kidneys if untreated, leading to kidney failure.</li>
        </ul>

        <h2>Kidney Failure & Dialysis</h2>
        <p>Kidney failure occurs when kidneys stop functioning properly. Dialysis is an artificial filtering method used when kidneys fail:</p>
        <ul>
            <li><strong>Hemodialysis:</strong> Blood is filtered through a machine at home, hospital, or dialysis center.</li>
            <li><strong>Peritoneal Dialysis:</strong> Uses the abdominal lining to filter blood with a fluid called dialysate.</li>
        </ul>

        <h2>Kidney Transplant</h2>
        <p>A kidney transplant replaces a failed kidney with a healthy one from a donor. End-stage renal disease occurs when kidneys lose ~90% of function. Transplant restores kidney function and improves quality of life.</p>

        <h2>Preventing Chronic Kidney Disease</h2>
        <p>Protect your kidneys with these healthy habits:</p>
        <ol>
            <li><strong>Healthy Food Choices:</strong> Reduce salt, sugar, processed foods; eat whole grains, fruits, and vegetables.</li>
            <li><strong>Physical Activity:</strong> Exercise 30+ minutes most days. Choose activities you enjoy.</li>
            <li><strong>Sleep:</strong> Aim for 7–8 hours per night.</li>
            <li><strong>Stop Smoking:</strong> Smoking increases kidney disease risk.</li>
            <li><strong>Limit Alcohol:</strong> Excess alcohol raises blood pressure and calorie intake.</li>
            <li><strong>Stress Management:</strong> Practice yoga, meditation, or hobbies.</li>
            <li><strong>Manage Chronic Conditions:</strong> Keep diabetes, high blood pressure, and heart disease under control.</li>
        </ol>

        <p>Are you experiencing kidney problems? Consult our experienced nephrologists at the Department of Nephrology for guidance and treatment.</p>

        <p><strong>Tags:</strong> Stay Healthy This Winter, Kidney Transplant, World Kidney Day</p>
    `
}

    };

  const blog = blogs[id];

  const wrapperRef = useRef();

  useEffect(() => {
    if (!wrapperRef.current) return;
    const elems = wrapperRef.current.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.1 }
    );
    elems.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  if (!blog) {
    return (
      <>
        <Header />
        <div style={{ maxWidth: "800px", margin: "50px auto", padding: "0 20px" }}>
          <h2>Blog not found.</h2>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap');

        body {
          font-family: 'Inter', sans-serif;
          background: #0d0d0d;
          color: #fff;
        }

        .blog-wrapper {
          max-width: 1300px;
          margin: 60px auto;
          padding: 0 20px;
        }

        .blog-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 18px;
          padding: 40px 50px;
          box-shadow: 0 0 40px rgba(20,162,163,0.1);
          opacity: 0;
          transform: translateY(50px);
          transition: 1s ease;
        }

        .blog-card.active {
          opacity: 1;
          transform: translateY(0px);
        }

        .blog-img {
          width: 100%;
          border-radius: 15px;
          margin-bottom: 25px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.5);
          transform: scale(0.95);
          opacity: 0;
          transition: 0.7s ease;
        }

        .blog-img.active {
          opacity: 1;
          transform: scale(1);
        }

        h1 {
          font-size: 40px;
          font-weight: 800;
          background: linear-gradient(to right, #14A2A3, #0df2f3);
          -webkit-text-fill-color: transparent;
          -webkit-background-clip: text;
          position: relative;
          display: inline-block;
          margin-bottom: 10px;
        }

        h1::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -10px;
          width: 0;
          height: 4px;
          background: #14A2A3;
          border-radius: 10px;
          transition: 0.7s ease;
        }
        h2 {
          font-size: 40px;
          font-weight: 600;
          background: linear-gradient(to right, #14A2A3, #0df2f3);
          -webkit-text-fill-color: transparent;
          -webkit-background-clip: text;
          position: relative;
          display: inline-block;
          margin-bottom: 10px;
        }

        h2::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -10px;
          width: 0;
          height: 4px;
          background: #14A2A3;
          border-radius: 10px;
          transition: 0.7s ease;
        }


        h1.animate-underline::after {
          width: 100%;
        }

        .date {
          font-size: 16px;
          margin-bottom: 25px;
          opacity: 0;
          transform: translateY(20px);
          transition: 0.7s ease;
        }

        .date.active {
          opacity: 1;
          transform: translateY(0px);
        }

        #blog-details p {
          font-size: 18px;
          color: #dcdcdc;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        #blog-details h2 {
          margin-top: 35px;
          font-size: 28px;
          color: #0df2f3;
        }

        #blog-details h3, 
        #blog-details h4 {
          margin-top: 20px;
          font-size: 22px;
          color: #14A2A3;
        }

        #blog-details ul {
          margin-left: 20px;
          margin-bottom: 20px;
        }

        #blog-details li {
          margin-bottom: 10px;
          font-size: 17px;
           color: #14A2A3;
        }

        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: 0.8s ease;
        }

        .reveal.active {
          opacity: 1;
          transform: translateY(0px);
        }
      `}</style>
      <style>{`
        .blog-wrapper { max-width: 1300px; margin: 60px auto; padding: 0 20px; }
        .blog-card { background: rgba(255,255,255,0.05); padding: 30px 40px; border-radius: 15px; opacity: 0; transform: translateY(30px); transition: all 0.6s ease-out; }
        .blog-card.show { opacity: 1; transform: translateY(0); }
        .blog-img { width: 100%; border-radius: 15px; margin-bottom: 25px; }
        h1 { font-size: 36px; font-weight: 800; background: linear-gradient(to right, #14A2A3, #0df2f3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 15px; }
        h2 { font-size: 36px; font-weight: 600; background: linear-gradient(to right, #14A2A3, #0df2f3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 15px; }
        
        h3 { font-size: 36px; font-weight: 600; background: linear-gradient(to right, #14A2A3, #0df2f3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 15px; }
        h4 { font-size: 36px; font-weight: 600; background: linear-gradient(to right, #14A2A3, #0df2f3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 15px; }
        .date { font-size: 16px; margin-bottom: 25px; color: #14A2A3; }
        .reveal { opacity: 0; transform: translateY(30px); transition: all 0.6s ease-out; }
        .reveal.show { opacity: 1; transform: translateY(0); }
      `}</style>

      <div className="blog-wrapper" ref={wrapperRef}>
        <div className="blog-card reveal show">
          <img src={blog.image} alt={blog.title} className="blog-img reveal" />
          <h1 className="reveal">{blog.title}</h1>
          <div className="date reveal">{blog.date}</div>
          <div className="reveal" dangerouslySetInnerHTML={{ __html: blog.content }} />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default BlogsDetails;
