import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
 
import drSagarPithiya from '../assets/Synergy Doctors/Dr Sagar Pithiya - R.jpg';
import drUdhavNayak from '../assets/Synergy Doctors/Dr Udhav Nayak - R.jpg';
import drRomilKotecha from '../assets/Synergy Doctors/Dr Romil kotecha - R.jpg';
import drKinjalBhatt from '../assets/Synergy Doctors/Dr Kinjal Bhatt - R.jpg';
import drNileshMakadia from '../assets/Synergy Doctors/Dr Nilesh Makadia - R.jpg';
import drShrenikDoshi from '../assets/Synergy Doctors/Dr Shrenik Doshi  -R.jpg';
import drTejasPandya from '../assets/Synergy Doctors/Dr Tejas Pandya - R.jpg';
import drVishalPoptani from '../assets/Synergy Doctors/Dr Vishal poptani - R.jpg';
import drDivyeshRathod from '../assets/Synergy Doctors/Dr Divyesh Rathod - R.jpg';
import drMadhavUpadhyay from '../assets/Synergy Doctors/Dr Madhav Upadhyay - R.jpg';
import drJayeshDobariya from '../assets/Synergy Doctors/Dr Jayesh Dobariya - R.jpg';
import drMilapMashru from '../assets/Synergy Doctors/Dr Milap Mashru - R.jpg';
import drKaranVachhani from '../assets/Synergy Doctors/Dr. Karan Vachhani - R 1.jpg';
import drRajanJagad from '../assets/Synergy Doctors/Dr Rajan Jagad - R.jpg';
import drJaydeepMangrolia from '../assets/Synergy Doctors/Dr. Jaydeep Mangrolia - R 1.jpg';
import drNiyatiBhalani from '../assets/Synergy Doctors/Dr Niyati bhalani - R.jpg';
import drDineshGajera from '../assets/Synergy Doctors/Dr Dinesh Gajera - R.jpg';
import drHarshShah from '../assets/Synergy Doctors/Dr Harsh Shah - R.jpg';
import drSanjayTeelara from '../assets/Synergy Doctors/Dr Sanjay Teelala - R.jpg';
import drHiralHalani from '../assets/Synergy Doctors/Dr HIral Halani - R.jpg';
import drKalpeshSanariya from '../assets/Synergy Doctors/Dr. Kalpesh Sanariya New - R.jpg';
import drShwetaTilara from '../assets/Synergy Doctors/Dr Shweta Tilara - R.jpg';
import drNarsiVekariya from '../assets/Synergy Doctors/Dr Narsi Vekariya - R.jpg';
import drPareshPandya from '../assets/Synergy Doctors/Dr. Paresh Pandya - R.jpg';
import drDharmilDoshi from '../assets/Synergy Doctors/Dr Dharmil Doshi - R.jpg';
import drBansiParejiya from '../assets/Synergy Doctors/Dr Bansi Parejiya - R.jpg';
import drKrunalKundadia from '../assets/Synergy Doctors/Dr Krunal Kundadia - R.jpg';

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

 
  const doctorsData = {
    'dr-sagar-pithiya': {
      name: 'Dr. Sagar Pithiya',
      specialty: 'Anaesthesia',
      image: drSagarPithiya,
      patients: '15',
      experience: '10',
      certifications: '5',
      degrees: 'MBBS, MD (Anaesthesia)',
      workingDays: 'Mon–Fri : 09:00 AM to 05:00 PM',
      biography: 'Dr. Sagar Pithiya is an experienced Anaesthesiologist providing comprehensive anaesthesia care for surgical procedures. He specializes in pain management and critical care anaesthesia.'
    },
    'dr-udhav-nayak': {
      name: 'Dr. Udhav Nayak',
      specialty: 'Anaesthesia',
      image: drUdhavNayak,
      patients: '12',
      experience: '8',
      certifications: '4',
      degrees: 'MBBS, MD (Anaesthesia)',
      workingDays: 'Mon–Fri : 09:00 AM to 05:00 PM',
      biography: 'Dr. Udhav Nayak is a skilled anaesthesiologist with expertise in regional anaesthesia and perioperative care.'
    },
    'dr-romil-kotecha': {
      name: 'Dr. Romil Kotecha',
      specialty: 'Anaesthesia',
      image: drRomilKotecha,
      patients: '10',
      experience: '7',
      certifications: '3',
      degrees: 'MBBS, MD (Anaesthesia)',
      workingDays: 'Mon–Fri : 09:00 AM to 05:00 PM',
      biography: 'Dr. Romil Kotecha specializes in cardiac anaesthesia and intensive care management.'
    },
    'dr-kinjal-bhatt': {
      name: 'Dr. Kinjal Bhatt',
      specialty: 'Interventional Cardiologist',
      image: drKinjalBhatt,
      patients: '20',
      experience: '15',
      certifications: '8',
      degrees: 'MD, DM Cardiology (AIIMS), FACC, FESC, FSCAI',
      workingDays: 'Mon–Fri : 10:00 AM to 02:00 PM, 05:00 PM to 07:00 PM\nSat : 10:00 AM to 02:00 PM',
      biography: 'Synergy Superspeciality Hospital has the best Cardiology infrastructure in the region of Saurashtra & Kutch and is supported by Advance Flat Panel Cath Lab, two Echocardiography machines (with 4D Trans Esophageal Echocardiography probe), TMT, Holter monitoring, 24 hour Ambulatory Blood pressure monitoring and fully equipped CCU. This hospital provides an all inclusive program for the management of heart disease ranging from newborn to adults including prevention, diagnosis, treatment and rehabilitation. Our team of Cardiologists are trained at the best institutes in India and abroad and believe in holistic Cardiology care. First team in entire Gujarat region to perform more than 10 TEVAR/EVAR (Endovascular Aortic Repair). Performed second TAVI (Percutaneous aortic valve implantation) of Gujarat.'
    },
    'dr-nilesh-makadia': {
      name: 'Dr. Nilesh Makadia',
      specialty: 'Cardiology',
      image: drNileshMakadia,
      patients: '18',
      experience: '12',
      certifications: '6',
      degrees: 'MD, DM (Cardiology)',
      workingDays: 'Mon–Fri : 10:00 AM to 06:00 PM',
      biography: 'Dr. Nilesh Makadia is an experienced cardiologist specializing in interventional cardiology and heart disease management.'
    },
    'dr-shrenik-doshi': {
      name: 'Dr. Shrenik Doshi',
      specialty: 'Cardiology',
      image: drShrenikDoshi,
      patients: '16',
      experience: '11',
      certifications: '5',
      degrees: 'MD, DM (Cardiology)',
      workingDays: 'Mon–Sat : 10:00 AM to 05:00 PM',
      biography: 'Dr. Shrenik Doshi provides comprehensive cardiac care including diagnostic and therapeutic procedures.'
    },
    'dr-tejas-pandya': {
      name: 'Dr. Tejas Pandya',
      specialty: 'Cardiology',
      image: drTejasPandya,
      patients: '14',
      experience: '9',
      certifications: '4',
      degrees: 'MD, DM (Cardiology)',
      workingDays: 'Mon–Fri : 09:00 AM to 04:00 PM',
      biography: 'Dr. Tejas Pandya specializes in non-invasive cardiology and preventive cardiac care.'
    },
    'dr-vishal-poptani': {
      name: 'Dr. Vishal Poptani',
      specialty: 'Cardiology',
      image: drVishalPoptani,
      patients: '15',
      experience: '10',
      certifications: '5',
      degrees: 'MD, DM (Cardiology)',
      workingDays: 'Mon–Fri : 10:00 AM to 06:00 PM',
      biography: 'Dr. Vishal Poptani is an expert in cardiac imaging and heart failure management.'
    },
    'dr-divyesh-rathod': {
      name: 'Dr. Divyesh Rathod',
      specialty: 'Cardiothoracic & Vascular Surgery',
      image: drDivyeshRathod,
      patients: '12',
      experience: '14',
      certifications: '7',
      degrees: 'MS, MCh (Cardiothoracic Surgery)',
      workingDays: 'Mon–Sat : 10:00 AM to 05:00 PM',
      biography: 'Dr. Divyesh Rathod is a skilled cardiothoracic surgeon with expertise in complex cardiac and vascular procedures.'
    },
    'dr-madhav-upadhyay': {
      name: 'Dr. Madhav Upadhyay',
      specialty: 'Cardiothoracic & Vascular Surgery',
      image: drMadhavUpadhyay,
      patients: '10',
      experience: '12',
      certifications: '6',
      degrees: 'MS, MCh (Cardiothoracic Surgery)',
      workingDays: 'Mon–Fri : 09:00 AM to 04:00 PM',
      biography: 'Dr. Madhav Upadhyay specializes in minimally invasive cardiac surgery and vascular interventions.'
    },
    'dr-jayesh-dobariya': {
      name: 'Dr. Jayesh Dobariya',
      specialty: 'Critical Care & Pulmonology',
      image: drJayeshDobariya,
      patients: '15',
      experience: '11',
      certifications: '5',
      degrees: 'MD, DNB (Pulmonology)',
      workingDays: 'Mon–Fri : 10:00 AM to 06:00 PM',
      biography: 'Dr. Jayesh Dobariya is an expert in pulmonary medicine and intensive care management.'
    },
    'dr-milan-mashru': {
      name: 'Dr. Milan Mashru',
      specialty: 'Critical Care & Pulmonology',
      image: drMilapMashru,
      patients: '13',
      experience: '9',
      certifications: '4',
      degrees: 'MD, DNB (Pulmonology)',
      workingDays: 'Mon–Sat : 09:00 AM to 05:00 PM',
      biography: 'Dr. Milan Mashru specializes in respiratory diseases and critical care medicine.'
    },
    'dr-karan-vachhani': {
      name: 'Dr. Karan Vachhani',
      specialty: 'Gastroenterology',
      image: drKaranVachhani,
      patients: '14',
      experience: '10',
      certifications: '5',
      degrees: 'MD, DM (Gastroenterology)',
      workingDays: 'Mon–Fri : 10:00 AM to 06:00 PM',
      biography: 'Dr. Karan Vachhani is a skilled gastroenterologist with expertise in therapeutic endoscopy.'
    },
    'dr-rajan-jagad': {
      name: 'Dr. Rajan Jagad',
      specialty: 'Gastrosurgery',
      image: drRajanJagad,
      patients: '12',
      experience: '13',
      certifications: '6',
      degrees: 'MS, MCh (GI Surgery)',
      workingDays: 'Mon–Sat : 10:00 AM to 05:00 PM',
      biography: 'Dr. Rajan Jagad specializes in advanced laparoscopic and gastrointestinal surgery.'
    },
    'dr-jaydeep-mangrolia': {
      name: 'Dr. Jaydeep Mangrolia',
      specialty: 'General Surgery',
      image: drJaydeepMangrolia,
      patients: '16',
      experience: '12',
      certifications: '5',
      degrees: 'MBBS, MS (General Surgery)',
      workingDays: 'Mon–Fri : 09:00 AM to 05:00 PM',
      biography: 'Dr. Jaydeep Mangrolia is an experienced general surgeon performing a wide range of surgical procedures.'
    },
    'dr-niyati-bhalani': {
      name: 'Dr. Niyati Bhalani',
      specialty: 'Nephrology',
      image: drNiyatiBhalani,
      patients: '15',
      experience: '10',
      certifications: '5',
      degrees: 'MD, DM (Nephrology)',
      workingDays: 'Mon–Fri : 10:00 AM to 06:00 PM',
      biography: 'Dr. Niyati Bhalani specializes in kidney diseases and dialysis management.'
    },
    'dr-dinesh-gajera': {
      name: 'Dr. Dinesh Gajera',
      specialty: 'Neuro Surgeons',
      image: drDineshGajera,
      patients: '14',
      experience: '15',
      certifications: '7',
      degrees: 'MS, MCh (Neurosurgery)',
      workingDays: 'Mon–Sat : 10:00 AM to 05:00 PM',
      biography: 'Dr. Dinesh Gajera is an expert neurosurgeon specializing in brain and spine surgery.'
    },
    'dr-harsh-shah': {
      name: 'Dr. Harsh Shah',
      specialty: 'Neuro Surgeons',
      image: drHarshShah,
      patients: '12',
      experience: '13',
      certifications: '6',
      degrees: 'MS, MCh (Neurosurgery)',
      workingDays: 'Mon–Fri : 09:00 AM to 04:00 PM',
      biography: 'Dr. Harsh Shah specializes in minimally invasive neurosurgery and spine procedures.'
    },
    'dr-sanjay-teelara': {
      name: 'Dr. Sanjay Teelara',
      specialty: 'Neuro Surgeons',
      image: drSanjayTeelara,
      patients: '11',
      experience: '12',
      certifications: '5',
      degrees: 'MS, MCh (Neurosurgery)',
      workingDays: 'Mon–Sat : 10:00 AM to 05:00 PM',
      biography: 'Dr. Sanjay Teelara is an experienced neurosurgeon with expertise in complex brain surgeries.'
    },
    'dr-hiral-halani': {
      name: 'Dr. Hiral Halani',
      specialty: 'Neurology',
      image: drHiralHalani,
      patients: '16',
      experience: '11',
      certifications: '5',
      degrees: 'MD, DM (Neurology)',
      workingDays: 'Mon–Fri : 10:00 AM to 06:00 PM',
      biography: 'Dr. Hiral Halani specializes in neurological disorders and stroke management.'
    },
    'dr-kalpesh-sanariya': {
      name: 'Dr. Kalpesh Sanariya',
      specialty: 'Neurology',
      image: drKalpeshSanariya,
      patients: '14',
      experience: '10',
      certifications: '4',
      degrees: 'MD, DM (Neurology)',
      workingDays: 'Mon–Sat : 09:00 AM to 05:00 PM',
      biography: 'Dr. Kalpesh Sanariya is an expert in epilepsy and movement disorders.'
    },
    'dr-shweta-tilara': {
      name: 'Dr. Shweta Tilara',
      specialty: 'Oncology',
      image: drShwetaTilara,
      patients: '13',
      experience: '12',
      certifications: '6',
      degrees: 'MD, DM (Medical Oncology)',
      workingDays: 'Mon–Fri : 10:00 AM to 05:00 PM',
      biography: 'Dr. Shweta Tilara specializes in cancer treatment and chemotherapy management.'
    },
    'dr-narsi-vekariya': {
      name: 'Dr. Narsi Vekariya',
      specialty: 'Orthopaedic Surgeons',
      image: drNarsiVekariya,
      patients: '15',
      experience: '13',
      certifications: '6',
      degrees: 'MS (Orthopaedics)',
      workingDays: 'Mon–Sat : 10:00 AM to 06:00 PM',
      biography: 'Dr. Narsi Vekariya is an experienced orthopaedic surgeon specializing in joint replacement.'
    },
    'dr-paresh-pandya': {
      name: 'Dr. Paresh Pandya',
      specialty: 'Orthopaedic Surgeons',
      image: drPareshPandya,
      patients: '14',
      experience: '12',
      certifications: '5',
      degrees: 'MS (Orthopaedics)',
      workingDays: 'Mon–Fri : 09:00 AM to 05:00 PM',
      biography: 'Dr. Paresh Pandya specializes in sports injuries and trauma surgery.'
    },
    'dr-dharmil-doshi': {
      name: 'Dr. Dharmil Doshi',
      specialty: 'Plastic Surgery',
      image: drDharmilDoshi,
      patients: '12',
      experience: '10',
      certifications: '5',
      degrees: 'MS, MCh (Plastic Surgery)',
      workingDays: 'Mon–Sat : 10:00 AM to 05:00 PM',
      biography: 'Dr. Dharmil Doshi is a skilled plastic surgeon specializing in reconstructive and cosmetic surgery.'
    },
    'dr-bansi-parejiya': {
      name: 'Dr. Bansi Parejiya',
      specialty: 'Rheumatologist and Clinical Immunology',
      image: drBansiParejiya,
      patients: '13',
      experience: '11',
      certifications: '5',
      degrees: 'MD, DM (Rheumatology)',
      workingDays: 'Mon–Fri : 10:00 AM to 06:00 PM',
      biography: 'Dr. Bansi Parejiya specializes in autoimmune diseases and arthritis management.'
    },
    'dr-krunal-kundadia': {
      name: 'Dr. Krunal Kundadia',
      specialty: 'Urology and Andrology',
      image: drKrunalKundadia,
      patients: '14',
      experience: '12',
      certifications: '6',
      degrees: 'MS, MCh (Urology)',
      workingDays: 'Mon–Sat : 09:00 AM to 05:00 PM',
      biography: 'Dr. Krunal Kundadia is an expert in urological disorders and minimally invasive urological surgery.'
    }
  };

  const doctor = doctorsData[id];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  
  useEffect(() => {
    console.log('URL ID:', id);
    console.log('Doctor found:', doctor ? 'Yes' : 'No');
    console.log('Available IDs:', Object.keys(doctorsData));
  }, [id, doctor]);

  if (!doctor) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Doctor Not Found</h2>
            <p className="text-gray-600 mb-2">The doctor profile you're looking for doesn't exist.</p>
            <p className="text-sm text-gray-500 mb-6">URL ID: {id}</p>
            <button
              onClick={() => navigate('/team')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Team
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        
        <div className="container mx-auto px-4 py-12">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
           
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
               
              <div className="relative">
                <div className="aspect-square rounded-xl overflow-hidden shadow-md">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
               
                <div className="flex gap-4 mt-6 justify-center">
                  <a href="#" className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center text-white hover:bg-pink-700 transition-colors">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition-colors">
                    <i className="fab fa-pinterest"></i>
                  </a>
                </div>
              </div>

            
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
                <p className="text-xl text-blue-600 mb-8">{doctor.specialty}</p>

                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center">
                    <div className="text-4xl mb-2">👥</div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <h3 className="text-3xl font-bold text-blue-600">{doctor.patients}</h3>
                      <span className="text-xl font-semibold text-blue-600">K</span>
                    </div>
                    <p className="text-gray-600 font-medium">Patients</p>
                  </div>

                  
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center">
                    <div className="text-4xl mb-2">🏆</div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <h3 className="text-3xl font-bold text-green-600">{doctor.experience}</h3>
                      <span className="text-xl font-semibold text-green-600">+</span>
                    </div>
                    <p className="text-gray-600 font-medium">Years Experience</p>
                  </div>

                  
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 text-center">
                    <div className="text-4xl mb-2">📜</div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <h3 className="text-3xl font-bold text-purple-600">{doctor.certifications}</h3>
                      <span className="text-xl font-semibold text-purple-600">+</span>
                    </div>
                    <p className="text-gray-600 font-medium">Certifications</p>
                  </div>
                </div>

                 
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Biography</h3>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {doctor.biography}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Section - Additional Info */}
            <div className="border-t border-gray-200 bg-gray-50 p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Specialty */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-sm font-semibold text-gray-500 mb-2">SPECIALTY:</p>
                  <span className="text-lg font-bold text-gray-900">{doctor.specialty}</span>
                </div>

                {/* Degrees */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-sm font-semibold text-gray-500 mb-2">DEGREES:</p>
                  <span className="text-lg font-bold text-gray-900">{doctor.degrees}</span>
                </div>

                {/* Working Days */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-sm font-semibold text-gray-500 mb-2">WORKING DAYS:</p>
                  <span className="text-lg font-bold text-gray-900 whitespace-pre-line">
                    {doctor.workingDays}
                  </span>
                </div>
              </div>
            </div>

            {/* Back Button */}
            <div className="p-8 bg-white border-t border-gray-200">
              <button
                onClick={() => navigate('/team')}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md hover:shadow-lg"
              >
                ← Back to Team
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DoctorDetails;