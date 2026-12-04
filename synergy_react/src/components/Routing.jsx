import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import App from "../App";
import Login from "./Login";
import Header from "./Header";

import About from "./About";
import ContactUs from "./ContactUs";
import Synergyhome from "./Synergyhome";
import AboutUs from "./AboutUs";
import Cardiology from "./Cardiology";
import Gallery from "./Gallery";
import PageHeader from "./PageHeader";
import EventGallery from "./EventGallery";
import VideoGallery from "./VideoGallery";
import Blogs from "./Blogs";
import BlogsDetails from "./BlogsDetails";
import NewsEvents from "./NewsEvents";
import Certificates from "./Certificates";
import Awards from "./Awards";
import PressRelease from "./PressRelease";
import PatientTestimonial from "./PatientTestimonial";
import BMWReport from "./BMWReport";
import QualityIndicators from "./QualityIndicators";
import HealthPackages from "./HealthPackages";
 
import Cardiologys from "./Cardiologys";
import ClinicalExcellent from "./ClinicalExcellent";
import HomeCare from "./HomeCare";
import HomeCareSample from "./HomeCareSample";
import PhysiotherapyCare from "./PhysiotherapyCare";

import Doctor from "./Doctor";
import OurTeam from "./OurTeam";
import TeamDetails from "./TeamDetails";
import DrDetails from "./DrDetails";
import SynergyFirst from "./SynergyFirst";
import InternationalPatients from "./InternationalPatients";
import Appointment from "./Appointment";
import TermsConditions from "./TermsConditions";
import PrivacyPolicy from "./PrivacyPolicy ";
import Career from "./Career";
import DoctorDetails from "./DoctorDetails";
 
import StarSynergy from "./StarSynergy";

import DoctorDetailsk from "./DoctorDetailsk";
import PackageDetail from "./PackageDetail";
import SpecialityDetail from "./SpecialityDetail";
import BookHealthCheckup from "./BookHealthCheckup";
import PeripheralOPDs from "./PeripheralOPDs";

import RoomFacilitiesSection from "./RoomFacilitiesSection ";
import AdmissionProcess from "./AdmissionProcess";
import EmergencyServices from "./EmergencyServices";
import PatientRights from "./PatientRights";
import VisitingHours from "./VisitingHours";
import HospitalRules from "./HospitalRules";
import Billing from "./Billing";
import Insurance from "./Insurance";
import OPDServices from "./OPDServices";
import Academics from "./Academics";
import Equipments from "./Equipments";
import ScrollToTop from "./ScrollToTop";

 


const Routing = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>

       
        <Route path="/" element={<Navigate to="/Synergyhome" replace />} />

       
        <Route path="/login" element={<Login />} />

       
        <Route path="/" element={<App />}>
          <Route path="Synergyhome" element={<Synergyhome />} />
          <Route path="header" element={<Header />} />
          <Route path="about" element={<About />} />
          <Route path="about-us" element={<AboutUs />} />
          <Route path="cardiology" element={<Cardiology />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="event-gallery" element={<EventGallery />} />
          <Route path="video-gallery" element={<VideoGallery />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="blogsdetails" element={<BlogsDetails />} />
          <Route path="contact-us" element={<ContactUs />} />
          <Route path="news-events" element={<NewsEvents />} />
          <Route path="certifications" element={<Certificates />} />
          <Route path="awards" element={<Awards />} />
          <Route path="press-release" element={<PressRelease />} />
          <Route path="patient-testimonials" element={<PatientTestimonial />} />
          <Route path="bmw-reports" element={<BMWReport />} />
          <Route path="quality-indicators" element={<QualityIndicators />} />
          <Route path="health-checkup" element={<HealthPackages />} />
      
          <Route path="cardiologys" element={<Cardiologys />} />
      
        
          <Route path="clinical-excellence" element={<ClinicalExcellent />} />
          {/* old spelling kept as a redirect so existing links / Google results still work */}
          <Route path="clinical-excellent" element={<Navigate to="/clinical-excellence" replace />} />
          <Route path="homecare" element={<HomeCare />} />
          <Route path="homecaresample" element={<HomeCareSample />} />
          <Route path="physiotherapy" element={<PhysiotherapyCare />} />
          <Route path="doctor" element={<Doctor />} />
          <Route path="doctors" element={<OurTeam />} />
          <Route path="teamdetails" element={<TeamDetails />} />
          <Route path="drdetails" element={<DrDetails />} />
          <Route path="synergy-first-app" element={<SynergyFirst />} />
          <Route path="international-patients" element={<InternationalPatients />} />
          <Route path="appointment" element={<Appointment />} />
          <Route path="terms-conditions" element={<TermsConditions />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="doctordetails" element={<DoctorDetails />} />
          <Route path="/doctor/:id" element={<DoctorDetailsk />} />
          <Route path="star-synergy" element={<StarSynergy />} />
          <Route path="career" element={<Career />} />
          <Route path="/peripheral-opds" element={<PeripheralOPDs />} />
          <Route path="pageheader" element={<PageHeader />} />
          <Route path="/specialities/:name" element={<SpecialityDetail />} />
          <Route path="/health-package/:id" element={<PackageDetail />} />
          <Route path="/book-health-checkup/:packageName" element={<BookHealthCheckup/>} />
         
          <Route path="room-facilities" element={<RoomFacilitiesSection />} />
          <Route path="admission-process" element={<AdmissionProcess />} />
          <Route path="emergency-services" element={<EmergencyServices />} />
          <Route path="patient-rights" element={<PatientRights />} />
          <Route path="visiting-hours" element={<VisitingHours />} />
          <Route path="hospital-rules" element={<HospitalRules />} />
          <Route path="billing-procedure" element={<Billing />} />
          <Route path="insurance-providers" element={<Insurance />} />
          <Route path="opd-service" element={<OPDServices />} />
          <Route path="academics" element={<Academics />} />
          <Route path="equipments" element={<Equipments/>} />
          
   

        </Route>

      </Routes>
    </Router>
  );
};

export default Routing;
