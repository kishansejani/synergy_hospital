<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/*
| -------------------------------------------------------------------------
| URI ROUTING
| -------------------------------------------------------------------------
| This file lets you re-map URI requests to specific controller functions.
|
| Typically there is a one-to-one relationship between a URL string
| and its corresponding controller class/method. The segments in a
| URL normally follow this pattern:
|
|	example.com/class/method/id/
|
| In some instances, however, you may want to remap this relationship
| so that a different class/function is called than the one
| corresponding to the URL.
|
| Please see the user guide for complete details:
|
|	https://codeigniter.com/userguide3/general/routing.html
|
| -------------------------------------------------------------------------
| RESERVED ROUTES
| -------------------------------------------------------------------------
|
| There are three reserved routes:
|
|	$route['default_controller'] = 'welcome';
|
| This route indicates which controller class should be loaded if the
| URI contains no data. In the above example, the "welcome" class
| would be loaded.
|
|	$route['404_override'] = 'errors/page_missing';
|
| This route will tell the Router which controller/method to use if those
| provided in the URL cannot be matched to a valid route.
|
|	$route['translate_uri_dashes'] = FALSE;
|
| This is not exactly a route, but allows you to automatically route
| controller and method names that contain dashes. '-' isn't a valid
| class or method name character, so it requires translation.
| When you set this option to TRUE, it will replace ALL dashes in the
| controller and method URI segments.
|
| Examples:	my-controller/index	-> my_controller/index
|		my-controller/my-method	-> my_controller/my_method
*/
$route['default_controller'] = 'Login';
$route['404_override'] = '';
$route['translate_uri_dashes'] = TRUE; 

$route['login'] = 'Login';  
$route['sign-up'] = 'Login/sign_up';   
$route['register'] = 'Login/register';   
$route['check_auth'] = 'Login/check_auth';   
$route['logout'] = 'Login/logout'; 

// ---- Public API Form Submission Routes ----
$route['Save_Appointment'] = 'Save_Appointment/index';
$route['save_appointment'] = 'Save_Appointment/index';
$route['Save_health_checkup'] = 'Save_health_checkup/index';
$route['save_health_checkup'] = 'Save_health_checkup/index';
$route['Save_Estimate'] = 'Save_Estimate/index';
$route['save_estimate'] = 'Save_Estimate/index';
$route['Apply_Job/submit_application'] = 'Apply_Job/submit_application';
$route['apply_job/submit_application'] = 'Apply_Job/submit_application';

// ---- Email Notification Settings Module ----
$route['email-notification-settings'] = 'Email_Notification_Settings/index';
$route['email-notification-settings/update'] = 'Email_Notification_Settings/update';

$route['slider'] = 'Slider';
$route['slider-list'] = 'Slider/list';
$route['slider/submit'] = 'Slider/submit'; 
$route['slider/edit/(:any)'] = 'Slider/edit/$1'; 
$route['slider/deactive/(:any)'] = 'Slider/deactive/$1';
$route['slider/active/(:any)'] = 'Slider/active/$1';
$route['slider/delete/(:any)'] = 'Slider/delete/$1';

$route['peripheral-opds'] = 'Peripheral_OPDs';
$route['peripheral-opds-list'] = 'Peripheral_OPDs/list';
$route['peripheral-opds/submit'] = 'Peripheral_OPDs/submit'; 
$route['peripheral-opds/edit/(:any)'] = 'Peripheral_OPDs/edit/$1'; 
$route['peripheral-opds/deactive/(:any)'] = 'Peripheral_OPDs/deactive/$1';
$route['peripheral-opds/active/(:any)'] = 'Peripheral_OPDs/active/$1';
$route['peripheral-opds/delete/(:any)'] = 'Peripheral_OPDs/delete/$1';

$route['facilities'] = 'Facility';
$route['facility-list'] = 'Facility/list';
$route['facility/submit'] = 'Facility/submit'; 
$route['facility/edit/(:any)'] = 'Facility/edit/$1'; 
$route['facility/deactive/(:any)'] = 'Facility/deactive/$1';
$route['facility/active/(:any)'] = 'Facility/active/$1';
$route['facility/delete/(:any)'] = 'Facility/delete/$1';

$route['star-synergy-specialities'] = 'SS_Speciality';
$route['star-synergy-speciality-list'] = 'SS_Speciality/list';
$route['star-synergy-specialities/submit'] = 'SS_Speciality/submit'; 
$route['star-synergy-specialities/edit/(:any)'] = 'SS_Speciality/edit/$1'; 
$route['star-synergy-specialities/deactive/(:any)'] = 'SS_Speciality/deactive/$1';
$route['star-synergy-specialities/active/(:any)'] = 'SS_Speciality/active/$1';
$route['star-synergy-specialities/delete/(:any)'] = 'SS_Speciality/delete/$1';

$route['specialities'] = 'Specialities';
$route['speciality-list'] = 'Specialities/list';
$route['specialities/submit'] = 'Specialities/submit'; 
$route['specialities/edit/(:any)'] = 'Specialities/edit/$1'; 
$route['specialities/deactive/(:any)'] = 'Specialities/deactive/$1';
$route['specialities/active/(:any)'] = 'Specialities/active/$1';
$route['specialities/delete/(:any)'] = 'Specialities/delete/$1';
$route['specialities/api_specialities'] = 'Speciality/api_specialities';

$route['opdgallery'] = 'Opdgallery';
$route['opdgallery-list'] = 'Opdgallery/list';
$route['opdgallery/submit'] = 'Opdgallery/submit'; 
$route['opdgallery/edit/(:any)'] = 'Opdgallery/edit/$1'; 
$route['opdgallery/deactive/(:any)'] = 'Opdgallery/deactive/$1';
$route['opdgallery/active/(:any)'] = 'Opdgallery/active/$1';
$route['opdgallery/delete/(:any)'] = 'Opdgallery/delete/$1';
$route['opdgallery/api_opd_images'] = 'Opdgallery/api_opd_images';
$route['opdgallery/api_opd_categories'] = 'Opdgallery/api_opd_categories';

$route['management'] = 'Management';
$route['management-list'] = 'Management/list';
$route['management/submit'] = 'Management/submit'; 
$route['management/edit/(:any)'] = 'Management/edit/$1'; 
$route['management/deactive/(:any)'] = 'Management/deactive/$1';
$route['management/active/(:any)'] = 'Management/active/$1';
$route['management/delete/(:any)'] = 'Management/delete/$1';

$route['bmwreport'] = 'BMWreport';
$route['bmwreport-list'] = 'BMWreport/list';
$route['bmwreport/submit'] = 'BMWreport/submit'; 
$route['bmwreport/edit/(:any)'] = 'BMWreport/edit/$1'; 
$route['bmwreport/deactive/(:any)'] = 'BMWreport/deactive/$1';
$route['bmwreport/active/(:any)'] = 'BMWreport/active/$1';
$route['bmwreport/delete/(:any)'] = 'BMWreport/delete/$1';

$route['quality-indicators'] = 'Quality_Indicators';
$route['quality-indicators/list'] = 'Quality_Indicators/list';
$route['quality-indicators/submit'] = 'Quality_Indicators/submit'; 
$route['quality-indicators/edit/(:any)'] = 'Quality_Indicators/edit/$1'; 
$route['quality-indicators/deactive/(:any)'] = 'Quality_Indicators/deactive/$1';
$route['quality-indicators/active/(:any)'] = 'Quality_Indicators/active/$1';
$route['quality-indicators/delete/(:any)'] = 'Quality_Indicators/delete/$1';
$route['quality-indicators/api_quality_indicatorts'] = 'Quality_Indicators/api_quality_indicatorts';
$route['quality-indicators/api_quality_indicatorts_2'] = 'Quality_Indicators/api_quality_indicatorts_2';
$route['quality-indicators/sync_legacy_pdf'] = 'Quality_Indicators/sync_legacy_pdf';

$route['opdgallery'] = 'Opdgallery';
$route['opdgallery-list'] = 'Opdgallery/list';
$route['opdgallery/submit'] = 'Opdgallery/submit'; 
$route['opdgallery/edit/(:any)'] = 'Opdgallery/edit/$1'; 
$route['opdgallery/deactive/(:any)'] = 'Opdgallery/deactive/$1';
$route['opdgallery/active/(:any)'] = 'Opdgallery/active/$1';
$route['opdgallery/delete/(:any)'] = 'Opdgallery/delete/$1';
$route['opdgallery/api_opd_images'] = 'Opdgallery/api_opd_images';
$route['opdgallery/api_opd_categories'] = 'Opdgallery/api_opd_categories';



$route['text-testimonials'] = 'Texttestimonial';
$route['texttestimonial-list'] = 'Texttestimonial/list';
$route['texttestimonial/submit'] = 'Texttestimonial/submit'; 
$route['texttestimonial/edit/(:any)'] = 'Texttestimonial/edit/$1'; 
$route['texttestimonial/deactive/(:any)'] = 'Texttestimonial/deactive/$1';
$route['texttestimonial/active/(:any)'] = 'Texttestimonial/active/$1';
$route['texttestimonial/delete/(:any)'] = 'Texttestimonial/delete/$1';

$route['blogs'] = 'Blog';
$route['blog-list'] = 'Blog/list';
$route['blog/submit'] = 'Blog/submit'; 
$route['blog/edit/(:any)'] = 'Blog/edit/$1'; 
$route['blog/deactive/(:any)'] = 'Blog/deactive/$1';
$route['blog/active/(:any)'] = 'Blog/active/$1';
$route['blog/delete/(:any)'] = 'Blog/delete/$1';

$route['awards'] = 'Awards';
$route['awards-list'] = 'Awards/list';
$route['awards/submit'] = 'Awards/submit'; 
$route['awards/edit/(:any)'] = 'Awards/edit/$1'; 
$route['awards/deactive/(:any)'] = 'Awards/deactive/$1';
$route['awards/active/(:any)'] = 'Awards/active/$1';
$route['awards/delete/(:any)'] = 'Awards/delete/$1';

$route['doctors'] = 'Doctor';
$route['doctor-list'] = 'Doctor/list';
$route['doctor/submit'] = 'Doctor/submit'; 
$route['doctor/edit/(:any)'] = 'Doctor/edit/$1'; 
$route['doctor/deactive/(:any)'] = 'Doctor/deactive/$1';
$route['doctor/active/(:any)'] = 'Doctor/active/$1';
$route['doctor/delete/(:any)'] = 'Doctor/delete/$1';
$route['doctor/availability/(:num)/(:num)'] = 'Doctor/availability/$1/$2';

$route['video-testimonials'] = 'Videotestimonial';
$route['videotestimonial-list'] = 'Videotestimonial/list';
$route['videotestimonial/submit'] = 'Videotestimonial/submit'; 
$route['videotestimonial/edit/(:any)'] = 'Videotestimonial/edit/$1'; 
$route['videotestimonial/deactive/(:any)'] = 'Videotestimonial/deactive/$1';
$route['videotestimonial/active/(:any)'] = 'Videotestimonial/active/$1';
$route['videotestimonial/delete/(:any)'] = 'Videotestimonial/delete/$1';

 

$route['bmw-reports'] = 'BMWreport/index';

 
$route['bmwreport/list'] = 'BMWreport/list';

 
$route['bmwreport/submit'] = 'BMWreport/submit';
$route['bmwreport/edit/(:num)'] = 'BMWreport/edit/$1';
$route['bmwreport/delete/(:num)'] = 'BMWreport/delete/$1';
$route['bmwreport/active/(:num)'] = 'BMWreport/active/$1';
$route['bmwreport/deactive/(:num)'] = 'BMWreport/deactive/$1';

 
$route['bmwreport/api'] = 'BMWreport/api_bmw_reports';


$route['helth-package'] = 'Helthpackage';
$route['helthpackage-list'] = 'Helthpackage/list';
$route['helthpackage/submit'] = 'Helthpackage/submit'; 
$route['helthpackage/edit/(:any)'] = 'Helthpackage/edit/$1'; 
$route['helthpackage/deactive/(:any)'] = 'Helthpackage/deactive/$1';
$route['helthpackage/active/(:any)'] = 'Helthpackage/active/$1';
$route['helthpackage/delete/(:any)'] = 'Helthpackage/delete/$1';

$route['career'] = 'Career';
$route['career/ajax_list'] = 'Career/ajax_list';
$route['career/submit'] = 'Career/submit';
$route['career/edit/(:any)'] = 'Career/edit/$1';
$route['career/active/(:any)'] = 'Career/active/$1';
$route['career/deactive/(:any)'] = 'Career/deactive/$1';
$route['career/delete/(:any)'] = 'Career/delete/$1';

 
$route['api/career/positions'] = 'Career/api_career_list';
$route['api/career/apply'] = 'Apply_Job/submit_application';

 
$route['apply-job'] = 'Apply_Job';
$route['apply-job/ajax_list'] = 'Apply_Job/ajax_list';
$route['apply-job/view/(:any)'] = 'Apply_Job/view/$1';
$route['apply-job/category_active/(:any)'] = 'Apply_Job/category_active/$1';
$route['apply-job/category_deactive/(:any)'] = 'Apply_Job/category_deactive/$1';
$route['apply-job/ajax_delete/(:any)'] = 'Apply_Job/ajax_delete/$1';

$route['tpa-insurance'] = 'TPA';
$route['tpa-list'] = 'TPA/list';
$route['tpa/submit'] = 'TPA/submit'; 
$route['tpa/edit/(:any)'] = 'TPA/edit/$1'; 
$route['tpa/deactive/(:any)'] = 'TPA/deactive/$1';
$route['tpa/active/(:any)'] = 'TPA/active/$1';
$route['tpa/delete/(:any)'] = 'TPA/delete/$1';

$route['press-release'] = 'Pressrelease';
$route['pressrelease-list'] = 'Pressrelease/list';
$route['pressrelease/submit'] = 'Pressrelease/submit'; 
$route['pressrelease/edit/(:any)'] = 'Pressrelease/edit/$1'; 
$route['pressrelease/deactive/(:any)'] = 'Pressrelease/deactive/$1';
$route['pressrelease/active/(:any)'] = 'Pressrelease/active/$1';
$route['pressrelease/delete/(:any)'] = 'Pressrelease/delete/$1';

$route['image-category'] = 'Imagecategory';
$route['imagecategory-list'] = 'Imagecategory/list';
$route['imagecategory/submit'] = 'Imagecategory/submit'; 
$route['imagecategory/edit/(:any)'] = 'Imagecategory/edit/$1'; 
$route['imagecategory/deactive/(:any)'] = 'Imagecategory/deactive/$1';
$route['imagecategory/active/(:any)'] = 'Imagecategory/active/$1';
$route['imagecategory/delete/(:any)'] = 'Imagecategory/delete/$1';

$route['event-category'] = 'Eventcategory';
$route['eventcategory-list'] = 'Eventcategory/list';
$route['eventcategory/submit'] = 'Eventcategory/submit'; 
$route['eventcategory/edit/(:any)'] = 'Eventcategory/edit/$1'; 
$route['eventcategory/deactive/(:any)'] = 'Eventcategory/deactive/$1';
$route['eventcategory/active/(:any)'] = 'Eventcategory/active/$1';
$route['eventcategory/delete/(:any)'] = 'Eventcategory/delete/$1';

$route['video-category'] = 'Videocategory';
$route['videocategory-list'] = 'Videocategory/list';
$route['videocategory/submit'] = 'Videocategory/submit'; 
$route['videocategory/edit/(:any)'] = 'Videocategory/edit/$1'; 
$route['videocategory/deactive/(:any)'] = 'Videocategory/deactive/$1';
$route['videocategory/active/(:any)'] = 'Videocategory/active/$1';
$route['videocategory/delete/(:any)'] = 'Videocategory/delete/$1';

$route['image-gallery'] = 'Imagegallery';
$route['imagegallery-list'] = 'Imagegallery/list';
$route['imagegallery/submit'] = 'Imagegallery/submit'; 
$route['imagegallery/edit/(:any)'] = 'Imagegallery/edit/$1'; 
$route['imagegallery/deactive/(:any)'] = 'Imagegallery/deactive/$1';
$route['imagegallery/active/(:any)'] = 'Imagegallery/active/$1';
$route['imagegallery/delete/(:any)'] = 'Imagegallery/delete/$1';

$route['event-gallery'] = 'Eventgallery';
$route['eventgallery/get_categories'] = 'Eventgallery/get_categories';
$route['eventgallery-list'] = 'Eventgallery/list';
$route['eventgallery/submit'] = 'Eventgallery/submit'; 
$route['eventgallery/edit/(:any)'] = 'Eventgallery/edit/$1'; 
$route['eventgallery/deactive/(:any)'] = 'Eventgallery/deactive/$1';
$route['eventgallery/active/(:any)'] = 'Eventgallery/active/$1';
$route['eventgallery/delete/(:any)'] = 'Eventgallery/delete/$1';

$route['video-gallery'] = 'Videogallery';
$route['video-gallery/gallery-list'] = 'Videogallery/gallery-list';
$route['video-gallery/get_categories'] = 'Videogallery/get_categories'; 
$route['video-gallery/get_doctors'] = 'Videogallery/get_doctors'; 
$route['video-gallery/submit'] = 'Videogallery/submit'; 
$route['video-gallery/edit/(:any)'] = 'Videogallery/edit/$1'; 
$route['video-gallery/deactive/(:any)'] = 'Videogallery/deactive/$1';
$route['video-gallery/active/(:any)'] = 'Videogallery/active/$1';
$route['video-gallery/delete/(:any)'] = 'Videogallery/delete/$1';


// Equipment Routes
$route['equipment'] = 'equipment/index';
$route['equipment/add'] = 'equipment/index';
$route['equipment-list'] = 'equipment/list';
$route['equipment/submit'] = 'equipment/submit';
$route['equipment/edit/(:any)'] = 'equipment/edit/$1';
$route['equipment/active/(:any)'] = 'equipment/active/$1';
$route['equipment/deactive/(:any)'] = 'equipment/deactive/$1';
$route['equipment/delete/(:any)'] = 'equipment/delete/$1';
$route['equipment/get_equipment_dropdown'] = 'equipment/get_equipment_dropdown';
$route['api/equipment-list'] = 'equipment/api_equipment_list';

// Equipment Image Routes
$route['equipment-image'] = 'equipment_image/index';
$route['equipment-image/add'] = 'equipment_image/index';
$route['equipment-image-list'] = 'equipment_image/list';
$route['equipment_image/submit'] = 'equipment_image/submit';
$route['equipment_image/edit/(:any)'] = 'equipment_image/edit/$1';
$route['equipment_image/active/(:any)'] = 'equipment_image/active/$1';
$route['equipment_image/deactive/(:any)'] = 'equipment_image/deactive/$1';
$route['equipment_image/delete/(:any)'] = 'equipment_image/delete/$1';
$route['api/equipment-image-list'] = 'equipment_image/api_equipment_image_list';


// $route['video-gallery'] = 'Video_Gallery';
// $route['video-gallery/gallery-list'] = 'Video_Gallery/gallery-list';
// $route['video-gallery/get_categories'] = 'Video_Gallery/get_categories'; 
// $route['video-gallery/get_doctors'] = 'Video_Gallery/get_doctors'; 
// $route['video-gallery/submit'] = 'Video_Gallery/submit'; 
// $route['Video-gallery/edit/(:any)'] = 'Video_Gallery/edit/$1'; 
// $route['video-gallery/deactive/(:any)'] = 'Video_Gallery/deactive/$1';
// $route['video-gallery/active/(:any)'] = 'Video_Gallery/active/$1';
// $route['video-gallery/delete/(:any)'] = 'Video_Gallery/delete/$1';

$route['certificates'] = 'Certification';
$route['certification-list'] = 'Certification/list';
$route['certification/submit'] = 'Certification/submit'; 
$route['certification/edit/(:any)'] = 'Certification/edit/$1'; 
$route['certification/deactive/(:any)'] = 'Certification/deactive/$1';
$route['certification/active/(:any)'] = 'Certification/active/$1';
$route['certification/delete/(:any)'] = 'Certification/delete/$1';

$route['news-events'] = 'Newsevents';
$route['newsevents-list'] = 'Newsevents/list';
$route['newsevents/submit'] = 'Newsevents/submit'; 
$route['newsevents/edit/(:any)'] = 'Newsevents/edit/$1'; 
$route['newsevents/deactive/(:any)'] = 'Newsevents/deactive/$1';
$route['newsevents/active/(:any)'] = 'Newsevents/active/$1';
$route['newsevents/delete/(:any)'] = 'Newsevents/delete/$1';

$route['admin_email_format'] = 'Admin_Email_Format/index';
$route['admin_email_format/ajax_list'] = 'Admin_Email_Format/ajax_list';
$route['admin_email_format/edit/(:any)'] = 'Admin_Email_Format/edit/$1';
$route['admin_email_format/update_data'] = 'Admin_Email_Format/update_data';

$route['email_format'] = 'Email_Format/index';
$route['email_format/ajax_list'] = 'Email_Format/ajax_list';
$route['email_format/edit/(:any)'] = 'Email_Format/edit/$1';
$route['email_format/update_data'] = 'Email_Format/update_data';

$route['book_an_appointment'] = 'Book_An_Appointment';
$route['book_an_appointment/ajax_list'] = 'Book_An_Appointment/ajax_list'; 
$route['book_an_appointment/category_deactive/(:any)'] = 'Book_An_Appointment/category_deactive/$1';
$route['book_an_appointment/category_active/(:any)'] = 'Book_An_Appointment/category_active/$1';
$route['book_an_appointment/ajax_delete/(:any)'] = 'Book_An_Appointment/ajax_delete/$1';
$route['book_an_appointment/get_details/(:any)'] = 'Book_An_Appointment/get_details/$1';
 



$route['book_an_appointment/confirm_appointment/(:any)'] = 'Book_An_Appointment/confirm_appointment/$1';

$route['book_a_health_checkup'] = 'Book_A_Health_Checkup';
$route['book_a_health_checkup/ajax_list'] = 'Book_A_Health_Checkup/ajax_list'; 
$route['book_a_health_checkup/confirm_checkup/(:any)'] = 'Book_A_Health_Checkup/confirm_checkup/$1';
$route['book_a_health_checkup/reject_checkup'] = 'Book_A_Health_Checkup/reject_checkup';
$route['book_a_health_checkup/ajax_delete/(:any)'] = 'Book_A_Health_Checkup/ajax_delete/$1';

$route['get_an_estimate'] = 'Get_An_Estimate';
$route['get_an_estimate/ajax_list'] = 'Get_An_Estimate/ajax_list'; 
$route['get_an_estimate/category_deactive/(:any)'] = 'Get_An_Estimate/category_deactive/$1';
$route['get_an_estimate/category_active/(:any)'] = 'Get_An_Estimate/category_active/$1';
$route['get_an_estimate/ajax_delete/(:any)'] = 'Get_An_Estimate/ajax_delete/$1';
$route['api/save_estimate'] = 'Save_Estimate/index';

// $route['email_format'] = 'Email_Format'; 
// $route['email_format/update_data'] = 'Email_Format/update_data';
// $route['email_format/edit/(:any)'] = 'Email_Format/edit/$1'; 
// $route['email_format/ajax_list'] = 'Email_Format/ajax_list'; 
// $route['email_format/ajax_delete/(:any)'] = 'Email_Format/ajax_delete/$1';

// $route['specialities'] = 'Specialities';
// $route['specialities/add'] = 'Specialities/add';
// $route['specialities/submit_data'] = 'Specialities/submit_data';
// $route['specialities/update_data'] = 'Specialities/update_data';
// $route['specialities/edit/(:any)'] = 'Specialities/edit/$1'; 
// $route['specialities/ajax_list'] = 'Specialities/ajax_list';
// $route['specialities/category_deactive/(:any)'] = 'Specialities/category_deactive/$1';
// $route['specialities/category_active/(:any)'] = 'Specialities/category_active/$1';
// $route['specialities/ajax_delete/(:any)'] = 'Specialities/ajax_delete/$1';



$route['pages'] = 'Pages';
$route['pages/add'] = 'Pages/add';
$route['pages/edit/(:any)'] = 'Pages/edit/$1'; 
$route['pages/ajax_list'] = 'pages/ajax_list';


// $route['image-category'] = 'Image_Category';
// $route['image-category/ajax_list'] = 'Image_Category/ajax_list';
// $route['image-category/category_deactive/(:any)'] = 'Image_Category/category_deactive/$1';
// $route['image-category/category_active/(:any)'] = 'Image_Category/category_active/$1';
// $route['image-category/ajax_edit/(:any)'] = 'Image_Category/ajax_edit/$1';
// $route['image-category/ajax_add'] = 'Image_Category/ajax_add';
// $route['image-category/ajax_update'] = 'Image_Category/ajax_update';
// $route['image-category/ajax_delete/(:any)'] = 'Image_Category/ajax_delete/$1';

// $route['event-image-category'] = 'Event_Image_Category';
// $route['event-image-category/ajax_list'] = 'Event_Image_Category/ajax_list';
// $route['event-image-category/category_deactive/(:any)'] = 'Event_Image_Category/category_deactive/$1';
// $route['event-image-category/category_active/(:any)'] = 'Event_Image_Category/category_active/$1';
// $route['event-image-category/ajax_edit/(:any)'] = 'Event_Image_Category/ajax_edit/$1';
// $route['event-image-category/ajax_add'] = 'Event_Image_Category/ajax_add';
// $route['event-image-category/ajax_update'] = 'Event_Image_Category/ajax_update';
// $route['event-image-category/ajax_delete/(:any)'] = 'Event_Image_Category/ajax_delete/$1';

// $route['video-category'] = 'Video_Category';
// $route['video-category/ajax_list'] = 'Video_Category/ajax_list';
// $route['video-category/category_deactive/(:any)'] = 'Video_Category/category_deactive/$1';
// $route['video-category/category_active/(:any)'] = 'Video_Category/category_active/$1';
// $route['video-category/ajax_edit/(:any)'] = 'Video_Category/ajax_edit/$1';
// $route['video-category/ajax_add'] = 'Video_Category/ajax_add';
// $route['video-category/ajax_update'] = 'Video_Category/ajax_update';
// $route['video-category/ajax_delete/(:any)'] = 'Video_Category/ajax_delete/$1';

// $route['image-gallery'] = 'Image_Gallery';
// $route['image-gallery/add'] = 'Image_Gallery/add';
// $route['image-gallery/submit_data'] = 'Image_Gallery/submit_data';
// $route['image-gallery/update_data'] = 'Image_Gallery/update_data';
// $route['image-gallery/edit/(:any)'] = 'Image_Gallery/edit/$1'; 
// $route['image-gallery/ajax_list'] = 'Image_Gallery/ajax_list';
// $route['image-gallery/category_deactive/(:any)'] = 'Image_Gallery/category_deactive/$1';
// $route['image-gallery/category_active/(:any)'] = 'Image_Gallery/category_active/$1';
// $route['image-gallery/ajax_delete/(:any)'] = 'Image_Gallery/ajax_delete/$1';

$route['event-image-gallery'] = 'Event_Image_Gallery';
$route['event-image-gallery/add'] = 'Event_Image_Gallery/add';
$route['event-image-gallery/submit_data'] = 'Event_Image_Gallery/submit_data';
$route['event-image-gallery/update_data'] = 'Event_Image_Gallery/update_data';
$route['event-image-gallery/edit/(:any)'] = 'Event_Image_Gallery/edit/$1'; 
$route['event-image-gallery/ajax_list'] = 'Event_Image_Gallery/ajax_list';
$route['event-image-gallery/category_deactive/(:any)'] = 'Event_Image_Gallery/category_deactive/$1';
$route['event-image-gallery/category_active/(:any)'] = 'Event_Image_Gallery/category_active/$1';
$route['event-image-gallery/ajax_delete/(:any)'] = 'Event_Image_Gallery/ajax_delete/$1';

$route['video-gallery'] = 'Video_Gallery';
$route['video-gallery/add'] = 'Video_Gallery/add';
$route['video-gallery/submit_data'] = 'Video_Gallery/submit_data';
$route['video-gallery/update_data'] = 'Video_Gallery/update_data';
$route['video-gallery/edit/(:any)'] = 'Video_Gallery/edit/$1'; 
$route['video-gallery/ajax_list'] = 'Video_Gallery/ajax_list';
$route['video-gallery/category_deactive/(:any)'] = 'Video_Gallery/category_deactive/$1';
$route['video-gallery/category_active/(:any)'] = 'Video_Gallery/category_active/$1';
$route['video-gallery/ajax_delete/(:any)'] = 'Video_Gallery/ajax_delete/$1';

$route['team1'] = 'Team1';
$route['team1/add'] = 'Team1/add';
$route['team1/submit_data'] = 'Team1/submit_data';
$route['team1/update_data'] = 'Team1/update_data';
$route['team1/edit/(:any)'] = 'Team1/edit/$1'; 
$route['team1/ajax_list'] = 'Team1/ajax_list';
$route['team1/category_deactive/(:any)'] = 'Team1/category_deactive/$1';
$route['team1/category_active/(:any)'] = 'Team1/category_active/$1';
$route['team1/ajax_delete/(:any)'] = 'Team1/ajax_delete/$1';

$route['team2'] = 'Team2';
$route['team2/add'] = 'Team2/add';
$route['team2/submit_data'] = 'Team2/submit_data';
$route['team2/update_data'] = 'Team2/update_data';
$route['team2/edit/(:any)'] = 'Team2/edit/$1'; 
$route['team2/ajax_list'] = 'Team2/ajax_list';
$route['team2/category_deactive/(:any)'] = 'Team2/category_deactive/$1';
$route['team2/category_active/(:any)'] = 'Team2/category_active/$1';
$route['team2/ajax_delete/(:any)'] = 'Team2/ajax_delete/$1';

$route['team3'] = 'Team3';
$route['team3/add'] = 'Team3/add';
$route['team3/submit_data'] = 'Team3/submit_data';
$route['team3/update_data'] = 'Team3/update_data';
$route['team3/edit/(:any)'] = 'Team3/edit/$1'; 
$route['team3/ajax_list'] = 'Team3/ajax_list';
$route['team3/category_deactive/(:any)'] = 'Team3/category_deactive/$1';
$route['team3/category_active/(:any)'] = 'Team3/category_active/$1';
$route['team3/ajax_delete/(:any)'] = 'Team3/ajax_delete/$1';


$route['activity1'] = 'Activity1';
$route['activity1/add'] = 'Activity1/add';
$route['activity1/submit_data'] = 'Activity1/submit_data';
$route['activity1/update_data'] = 'Activity1/update_data';
$route['activity1/edit/(:any)'] = 'Activity1/edit/$1'; 
$route['activity1/ajax_list'] = 'Activity1/ajax_list';
$route['activity1/category_deactive/(:any)'] = 'Activity1/category_deactive/$1';
$route['activity1/category_active/(:any)'] = 'Activity1/category_active/$1';
$route['activity1/ajax_delete/(:any)'] = 'Activity1/ajax_delete/$1';

$route['activity2'] = 'Activity2';
$route['activity2/add'] = 'Activity2/add';
$route['activity2/submit_data'] = 'Activity2/submit_data';
$route['activity2/update_data'] = 'Activity2/update_data';
$route['activity2/edit/(:any)'] = 'Activity2/edit/$1'; 
$route['activity2/ajax_list'] = 'Activity2/ajax_list';
$route['activity2/category_deactive/(:any)'] = 'Activity2/category_deactive/$1';
$route['activity2/category_active/(:any)'] = 'Activity2/category_active/$1';
$route['activity2/ajax_delete/(:any)'] = 'Activity2/ajax_delete/$1';

$route['activity3'] = 'Activity3';
$route['activity3/add'] = 'Activity3/add';
$route['activity3/submit_data'] = 'Activity3/submit_data';
$route['activity3/update_data'] = 'Activity3/update_data';
$route['activity3/edit/(:any)'] = 'Activity3/edit/$1'; 
$route['activity3/ajax_list'] = 'Activity3/ajax_list';
$route['activity3/category_deactive/(:any)'] = 'Activity3/category_deactive/$1';
$route['activity3/category_active/(:any)'] = 'Activity3/category_active/$1';
$route['activity3/ajax_delete/(:any)'] = 'Activity3/ajax_delete/$1';



// $route['faicility'] = 'Facility';
// $route['faicility/add'] = 'Facility/add';
// $route['faicility/submit_data'] = 'Facility/submit_data';
// $route['faicility/update_data'] = 'Facility/update_data';
// $route['faicility/edit/(:any)'] = 'Facility/edit/$1'; 
// $route['faicility/ajax_list'] = 'Facility/ajax_list';
// $route['faicility/category_deactive/(:any)'] = 'Facility/category_deactive/$1';
// $route['faicility/category_active/(:any)'] = 'Facility/category_active/$1';
// $route['faicility/ajax_delete/(:any)'] = 'Facility/ajax_delete/$1';

$route['greetings'] = 'Greetings';
$route['greetings/add'] = 'Greetings/add';
$route['greetings/submit_data'] = 'Greetings/submit_data';
$route['greetings/update_data'] = 'Greetings/update_data';
$route['greetings/edit/(:any)'] = 'Greetings/edit/$1'; 
$route['greetings/ajax_list'] = 'Greetings/ajax_list';
$route['greetings/category_deactive/(:any)'] = 'Greetings/category_deactive/$1';
$route['greetings/category_active/(:any)'] = 'Greetings/category_active/$1';
$route['greetings/ajax_delete/(:any)'] = 'Greetings/ajax_delete/$1';

// $route['home-slider'] = 'Slider';
// $route['home-slider/add'] = 'Slider/add';
// $route['home-slider/submit_data'] = 'Slider/submit_data';
// $route['home-slider/update_data'] = 'Slider/update_data';
// $route['home-slider/edit/(:any)'] = 'Slider/edit/$1'; 
// $route['home-slider/ajax_list'] = 'Slider/ajax_list';
// $route['home-slider/category_deactive/(:any)'] = 'Slider/category_deactive/$1';
// $route['home-slider/category_active/(:any)'] = 'Slider/category_active/$1';
// $route['home-slider/ajax_delete/(:any)'] = 'Slider/ajax_delete/$1';








$route['advertisement'] = 'Advertisement';
$route['advertisement/add'] = 'Advertisement/add';
$route['advertisement/submit_data'] = 'Advertisement/submit_data';
$route['advertisement/update_data'] = 'Advertisement/update_data';
$route['advertisement/edit/(:any)'] = 'Advertisement/edit/$1'; 
$route['advertisement/ajax_list'] = 'Advertisement/ajax_list';
$route['advertisement/category_deactive/(:any)'] = 'Advertisement/category_deactive/$1';
$route['advertisement/category_active/(:any)'] = 'Advertisement/category_active/$1';
$route['advertisement/ajax_delete/(:any)'] = 'Advertisement/ajax_delete/$1';

$route['faq'] = 'FAQ';
$route['faq/add'] = 'FAQ/add';
$route['faq/submit_data'] = 'FAQ/submit_data';
$route['faq/update_data'] = 'FAQ/update_data';
$route['faq/edit/(:any)'] = 'FAQ/edit/$1'; 
$route['faq/ajax_list'] = 'FAQ/ajax_list';
$route['faq/category_deactive/(:any)'] = 'FAQ/category_deactive/$1';
$route['faq/category_active/(:any)'] = 'FAQ/category_active/$1';
$route['faq/ajax_delete/(:any)'] = 'FAQ/ajax_delete/$1';

$route['send-sms'] = 'Send_SMS';
$route['send-sms/add'] = 'Send_SMS/add';
$route['send-sms/submit_data'] = 'Send_SMS/submit_data'; 
$route['send-sms/ajax_list'] = 'Send_SMS/ajax_list'; 
$route['send-sms/ajax_delete/(:any)'] = 'Send_SMS/ajax_delete/$1';

$route['send-email'] = 'Send_Email';
$route['send-email/add'] = 'Send_Email/add';
$route['send-email/submit_data'] = 'Send_Email/submit_data'; 
$route['send-email/ajax_list'] = 'Send_Email/ajax_list'; 
$route['send-email/ajax_delete/(:any)'] = 'Send_Email/ajax_delete/$1';

$route['testimonials'] = 'Testimonials';
$route['testimonials/add'] = 'Testimonials/add';
$route['testimonials/submit_data'] = 'Testimonials/submit_data';
$route['testimonials/update_data'] = 'Testimonials/update_data';
$route['testimonials/edit/(:any)'] = 'Testimonials/edit/$1'; 
$route['testimonials/ajax_list'] = 'Testimonials/ajax_list';
$route['testimonials/category_deactive/(:any)'] = 'Testimonials/category_deactive/$1';
$route['testimonials/category_active/(:any)'] = 'Testimonials/category_active/$1';
$route['testimonials/ajax_delete/(:any)'] = 'Testimonials/ajax_delete/$1';

$route['subscribe'] = 'Subscribe'; 
$route['subscribe/ajax_list'] = 'Subscribe/ajax_list';
$route['subscribe/category_deactive/(:any)'] = 'Subscribe/category_deactive/$1';
$route['subscribe/category_active/(:any)'] = 'Subscribe/category_active/$1';
$route['subscribe/ajax_delete/(:any)'] = 'Subscribe/ajax_delete/$1';

$route['un-subscribe'] = 'Un_Subscribe';
$route['un-subscribe/ajax_list'] = 'Un_Subscribe/ajax_list';
$route['un-subscribe/category_deactive/(:any)'] = 'Un_Subscribe/category_deactive/$1';
$route['un-subscribe/category_active/(:any)'] = 'Un_Subscribe/category_active/$1';
$route['un-subscribe/ajax_delete/(:any)'] = 'Un_Subscribe/ajax_delete/$1';

$route['contact-us'] = 'Contact';

$route['email-format'] = 'Email_Format'; 
$route['email-format/update_data'] = 'Email_Format/update_data';
$route['email-format/edit/(:any)'] = 'Email_Format/edit/$1'; 
$route['email-format/ajax_list'] = 'Email_Format/ajax_list'; 
$route['email-format/ajax_delete/(:any)'] = 'Email_Format/ajax_delete/$1';

// $route['admin-email-format'] = 'Admin_Email_Format'; 
// $route['admin-email-format/update_data'] = 'Admin_Email_Format/update_data';
// $route['admin-email-format/edit/(:any)'] = 'Admin_Email_Format/edit/$1'; 
// $route['admin-email-format/ajax_list'] = 'Admin_Email_Format/ajax_list'; 
// $route['admin-email-format/ajax_delete/(:any)'] = 'Admin_Email_Format/ajax_delete/$1';



$route['domestic-donation'] = 'Domestic_Donation';
$route['domestic-donation/ajax_list'] = 'Domestic_Donation/ajax_list'; 
$route['domestic-donation/ajax_delete/(:any)'] = 'Domestic_Donation/ajax_delete/$1';
$route['domestic-donation/get_details'] = 'Domestic_Donation/get_details';

$route['international-donation'] = 'International_Donation';
$route['international-donation/ajax_list'] = 'International_Donation/ajax_list'; 
$route['international-donation/ajax_delete/(:any)'] = 'International_Donation/ajax_delete/$1';
$route['international-donation/get_details'] = 'International_Donation/get_details';

$route['ek-din-bhojan-data'] = 'Ek_Din_Bhojan_Data_Donation';
$route['ek-din-bhojan-data/ajax_list'] = 'Ek_Din_Bhojan_Data_Donation/ajax_list'; 
$route['ek-din-bhojan-data/ajax_delete/(:any)'] = 'Ek_Din_Bhojan_Data_Donation/ajax_delete/$1';
$route['ek-din-bhojan-data/get_details'] = 'Ek_Din_Bhojan_Data_Donation/get_details';

$route['tithi-dan'] = 'Tithi_Dan_Donation';
$route['tithi-dan/ajax_list'] = 'Tithi_Dan_Donation/ajax_list'; 
$route['tithi-dan/ajax_delete/(:any)'] = 'Tithi_Dan_Donation/ajax_delete/$1';
$route['tithi-dan/get_details'] = 'Tithi_Dan_Donation/get_details';

$route['vikas-lavajam'] = 'Vikas_Lavajam_Donation';
$route['vikas-lavajam/ajax_list'] = 'Vikas_Lavajam_Donation/ajax_list'; 
$route['vikas-lavajam/ajax_delete/(:any)'] = 'Vikas_Lavajam_Donation/ajax_delete/$1';
$route['vikas-lavajam/get_details'] = 'Vikas_Lavajam_Donation/get_details';

$route['notification'] = 'Notification';
$route['notification/add'] = 'Notification/add';
$route['notification/submit_data'] = 'Notification/submit_data';
$route['notification/update_data'] = 'Notification/update_data';
$route['notification/edit/(:any)'] = 'Notification/edit/$1'; 
$route['notification/ajax_list'] = 'Notification/ajax_list';
$route['notification/category_deactive/(:any)'] = 'Notification/category_deactive/$1';
$route['notification/category_active/(:any)'] = 'Notification/category_active/$1';
$route['notification/ajax_delete/(:any)'] = 'Notification/ajax_delete/$1';

$route['download'] = 'Download';
$route['download/add'] = 'Download/add';
$route['download/submit_data'] = 'Download/submit_data';
$route['download/update_data'] = 'Download/update_data';
$route['download/edit/(:any)'] = 'Download/edit/$1'; 
$route['download/ajax_list'] = 'Download/ajax_list';
$route['download/category_deactive/(:any)'] = 'Download/category_deactive/$1';
$route['download/category_active/(:any)'] = 'Download/category_active/$1';
$route['download/ajax_delete/(:any)'] = 'Download/ajax_delete/$1';


$route['member-directory'] = 'Member_Directory';
$route['member-directory/ajax_list'] = 'Member_Directory/ajax_list'; 
$route['member-directory/ajax_delete/(:any)'] = 'Member_Directory/ajax_delete/$1';
$route['member-directory/get_details'] = 'Member_Directory/get_details';


$route['magazine-details'] = 'Magazine_Details';
$route['magazine-details/add'] = 'Magazine_Details/add';
$route['magazine-details/submit_data'] = 'Magazine_Details/submit_data';
$route['magazine-details/update_data'] = 'Magazine_Details/update_data';
$route['magazine-details/edit/(:any)'] = 'Magazine_Details/edit/$1'; 
$route['magazine-details/ajax_list'] = 'Magazine_Details/ajax_list';
$route['magazine-details/category_deactive/(:any)'] = 'Magazine_Details/category_deactive/$1';
$route['magazine-details/category_active/(:any)'] = 'Magazine_Details/category_active/$1';
$route['magazine-details/ajax_delete/(:any)'] = 'Magazine_Details/ajax_delete/$1';


$route['magazine-download'] = 'Magazine_Download';
$route['magazine-download/add'] = 'Magazine_Download/add';
$route['magazine-download/submit_data'] = 'Magazine_Download/submit_data';
$route['magazine-download/update_data'] = 'Magazine_Download/update_data';
$route['magazine-download/edit/(:any)'] = 'Magazine_Download/edit/$1'; 
$route['magazine-download/ajax_list'] = 'Magazine_Download/ajax_list';
$route['magazine-download/category_deactive/(:any)'] = 'Magazine_Download/category_deactive/$1';
$route['magazine-download/category_active/(:any)'] = 'Magazine_Download/category_active/$1';
$route['magazine-download/ajax_delete/(:any)'] = 'Magazine_Download/ajax_delete/$1';


$route['list-of-student'] = 'Student_List';
$route['list-of-student/ajax_list'] = 'Student_List/ajax_list'; 
$route['list-of-student/ajax_delete/(:any)'] = 'Student_List/ajax_delete/$1';
$route['list-of-student/get_details'] = 'Student_List/get_details';




$route['tpas-insurances'] = 'Tpas_Insurances';
$route['tpas-insurances/add'] = 'Tpas_Insurances/add';
$route['tpas-insurances/submit_data'] = 'Tpas_Insurances/submit_data';
$route['tpas-insurances/update_data'] = 'Tpas_Insurances/update_data';
$route['tpas-insurances/edit/(:any)'] = 'Tpas_Insurances/edit/$1'; 
$route['tpas-insurances/ajax_list'] = 'Tpas_Insurances/ajax_list';
$route['tpas-insurances/category_deactive/(:any)'] = 'Tpas_Insurances/category_deactive/$1';
$route['tpas-insurances/category_active/(:any)'] = 'Tpas_Insurances/category_active/$1';
$route['tpas-insurances/ajax_delete/(:any)'] = 'Tpas_Insurances/ajax_delete/$1';


$route['social-groups'] = 'Social_Groups';
$route['social-groups/add'] = 'Social_Groups/add';
$route['social-groups/submit_data'] = 'Social_Groups/submit_data';
$route['social-groups/update_data'] = 'Social_Groups/update_data';
$route['social-groups/edit/(:any)'] = 'Social_Groups/edit/$1'; 
$route['social-groups/ajax_list'] = 'Social_Groups/ajax_list';
$route['social-groups/category_deactive/(:any)'] = 'Social_Groups/category_deactive/$1';
$route['social-groups/category_active/(:any)'] = 'Social_Groups/category_active/$1';
$route['social-groups/ajax_delete/(:any)'] = 'Social_Groups/ajax_delete/$1';


$route['corporates'] = 'Corporates';
$route['corporates/add'] = 'Corporates/add';
$route['corporates/submit_data'] = 'Corporates/submit_data';
$route['corporates/update_data'] = 'Corporates/update_data';
$route['corporates/edit/(:any)'] = 'Corporates/edit/$1'; 
$route['corporates/ajax_list'] = 'Corporates/ajax_list';
$route['corporates/category_deactive/(:any)'] = 'Corporates/category_deactive/$1';
$route['corporates/category_active/(:any)'] = 'Corporates/category_active/$1';
$route['corporates/ajax_delete/(:any)'] = 'Corporates/ajax_delete/$1';


// $route['video-testimonials'] = 'Video_Testimonials';
// $route['video-testimonials/add'] = 'Video_Testimonials/add';
// $route['video-testimonials/submit_data'] = 'Video_Testimonials/submit_data';
// $route['video-testimonials/update_data'] = 'Video_Testimonials/update_data';
// $route['video-testimonials/edit/(:any)'] = 'Video_Testimonials/edit/$1'; 
// $route['video-testimonials/ajax_list'] = 'Video_Testimonials/ajax_list';
// $route['video-testimonials/category_deactive/(:any)'] = 'Video_Testimonials/category_deactive/$1';
// $route['video-testimonials/category_active/(:any)'] = 'Video_Testimonials/category_active/$1';
// $route['video-testimonials/ajax_delete/(:any)'] = 'Video_Testimonials/ajax_delete/$1';

$route['director-message'] = 'Director_Message';
$route['director-message/add'] = 'Director_Message/add';
$route['director-message/submit_data'] = 'Director_Message/submit_data';
$route['director-message/update_data'] = 'Director_Message/update_data';
$route['director-message/edit/(:any)'] = 'Director_Message/edit/$1'; 
$route['director-message/ajax_list'] = 'Director_Message/ajax_list';
$route['director-message/category_deactive/(:any)'] = 'Director_Message/category_deactive/$1';
$route['director-message/category_active/(:any)'] = 'Director_Message/category_active/$1';
$route['director-message/ajax_delete/(:any)'] = 'Director_Message/ajax_delete/$1';

// $route['mgt-team'] = 'Management_Team';
// $route['mgt-team/add'] = 'Management_Team/add';
// $route['mgt-team/submit_data'] = 'Management_Team/submit_data';
// $route['mgt-team/update_data'] = 'Management_Team/update_data';
// $route['mgt-team/edit/(:any)'] = 'Management_Team/edit/$1'; 
// $route['mgt-team/ajax_list'] = 'Management_Team/ajax_list';
// $route['mgt-team/category_deactive/(:any)'] = 'Management_Team/category_deactive/$1';
// $route['mgt-team/category_active/(:any)'] = 'Management_Team/category_active/$1';
// $route['mgt-team/ajax_delete/(:any)'] = 'Management_Team/ajax_delete/$1';

$route['specialities'] = 'Specialities';
$route['specialities/add'] = 'Specialities/add';
$route['specialities/submit_data'] = 'Specialities/submit_data';
$route['specialities/update_data'] = 'Specialities/update_data';
$route['specialities/edit/(:any)'] = 'Specialities/edit/$1'; 
$route['specialities/ajax_list'] = 'Specialities/ajax_list';
$route['specialities/category_deactive/(:any)'] = 'Specialities/category_deactive/$1';
$route['specialities/category_active/(:any)'] = 'Specialities/category_active/$1';
$route['specialities/ajax_delete/(:any)'] = 'Specialities/ajax_delete/$1';

// $route['health-checkup-plan'] = 'Health_Checkup_Plan';
// $route['health-checkup-plan/add'] = 'Health_Checkup_Plan/add';
// $route['health-checkup-plan/submit_data'] = 'Health_Checkup_Plan/submit_data';
// $route['health-checkup-plan/update_data'] = 'Health_Checkup_Plan/update_data';
// $route['health-checkup-plan/edit/(:any)'] = 'Health_Checkup_Plan/edit/$1'; 
// $route['health-checkup-plan/ajax_list'] = 'Health_Checkup_Plan/ajax_list';
// $route['health-checkup-plan/category_deactive/(:any)'] = 'Health_Checkup_Plan/category_deactive/$1';
// $route['health-checkup-plan/category_active/(:any)'] = 'Health_Checkup_Plan/category_active/$1';
// $route['health-checkup-plan/ajax_delete/(:any)'] = 'Health_Checkup_Plan/ajax_delete/$1';


$route['awards-and-achievements'] = 'Awards_Achievements';
$route['awards-and-achievements/add'] = 'Awards_Achievements/add';
$route['awards-and-achievements/submit_data'] = 'Awards_Achievements/submit_data';
$route['awards-and-achievements/update_data'] = 'Awards_Achievements/update_data';
$route['awards-and-achievements/edit/(:any)'] = 'Awards_Achievements/edit/$1'; 
$route['awards-and-achievements/ajax_list'] = 'Awards_Achievements/ajax_list';
$route['awards-and-achievements/category_deactive/(:any)'] = 'Awards_Achievements/category_deactive/$1';
$route['awards-and-achievements/category_active/(:any)'] = 'Awards_Achievements/category_active/$1';
$route['awards-and-achievements/ajax_delete/(:any)'] = 'Awards_Achievements/ajax_delete/$1';

// $route['bmw-reports'] = 'BMW_Reports';
// $route['bmw-reports/add'] = 'BMW_Reports/add';
// $route['bmw-reports/submit_data'] = 'BMW_Reports/submit_data';
// $route['bmw-reports/update_data'] = 'BMW_Reports/update_data';
// $route['bmw-reports/edit/(:any)'] = 'BMW_Reports/edit/$1'; 
// $route['bmw-reports/ajax_list'] = 'BMW_Reports/ajax_list';
// $route['bmw-reports/category_deactive/(:any)'] = 'BMW_Reports/category_deactive/$1';
// $route['bmw-reports/category_active/(:any)'] = 'BMW_Reports/category_active/$1';
// $route['bmw-reports/ajax_delete/(:any)'] = 'BMW_Reports/ajax_delete/$1';


$route['certifications'] = 'Certifications';
$route['certifications/add'] = 'Certifications/add';
$route['certifications/submit_data'] = 'Certifications/submit_data';
$route['certifications/update_data'] = 'Certifications/update_data';
$route['certifications/edit/(:any)'] = 'Certifications/edit/$1'; 
$route['certifications/ajax_list'] = 'Certifications/ajax_list';
$route['certifications/category_deactive/(:any)'] = 'Certifications/category_deactive/$1';
$route['certifications/category_active/(:any)'] = 'Certifications/category_active/$1';
$route['certifications/ajax_delete/(:any)'] = 'Certifications/ajax_delete/$1';

// $route['news-event'] = 'News_Event';
// $route['news-event/add'] = 'News_Event/add';
// $route['news-event/submit_data'] = 'News_Event/submit_data';
// $route['news-event/update_data'] = 'News_Event/update_data';
// $route['news-event/edit/(:any)'] = 'News_Event/edit/$1'; 
// $route['news-event/ajax_list'] = 'News_Event/ajax_list';
// $route['news-event/category_deactive/(:any)'] = 'News_Event/category_deactive/$1';
// $route['news-event/category_active/(:any)'] = 'News_Event/category_active/$1';
// $route['news-event/ajax_delete/(:any)'] = 'News_Event/ajax_delete/$1';


// $route['press-release'] = 'Press_Release';
// $route['press-release/add'] = 'Press_Release/add';
// $route['press-release/submit_data'] = 'Press_Release/submit_data';
// $route['press-release/update_data'] = 'Press_Release/update_data';
// $route['press-release/edit/(:any)'] = 'Press_Release/edit/$1'; 
// $route['press-release/ajax_list'] = 'Press_Release/ajax_list';
// $route['press-release/category_deactive/(:any)'] = 'Press_Release/category_deactive/$1';
// $route['press-release/category_active/(:any)'] = 'Press_Release/category_active/$1';
// $route['press-release/ajax_delete/(:any)'] = 'Press_Release/ajax_delete/$1';



$route['news-event-image-gallery'] = 'News_Event_Image_Gallery';
$route['news-event-image-gallery/add'] = 'News_Event_Image_Gallery/add';
$route['news-event-image-gallery/submit_data'] = 'News_Event_Image_Gallery/submit_data';
$route['news-event-image-gallery/update_data'] = 'News_Event_Image_Gallery/update_data';
$route['news-event-image-gallery/edit/(:any)'] = 'News_Event_Image_Gallery/edit/$1'; 
$route['news-event-image-gallery/ajax_list'] = 'News_Event_Image_Gallery/ajax_list';
$route['news-event-image-gallery/category_deactive/(:any)'] = 'News_Event_Image_Gallery/category_deactive/$1';
$route['news-event-image-gallery/category_active/(:any)'] = 'News_Event_Image_Gallery/category_active/$1';
$route['news-event-image-gallery/ajax_delete/(:any)'] = 'News_Event_Image_Gallery/ajax_delete/$1';

$route['blog'] = 'Blog';
$route['blog/add'] = 'Blog/add';
$route['blog/submit_data'] = 'Blog/submit_data';
$route['blog/update_data'] = 'Blog/update_data';
$route['blog/edit/(:any)'] = 'Blog/edit/$1'; 
$route['blog/ajax_list'] = 'Blog/ajax_list';
$route['blog/category_deactive/(:any)'] = 'Blog/category_deactive/$1';
$route['blog/category_active/(:any)'] = 'Blog/category_active/$1';
$route['blog/ajax_delete/(:any)'] = 'Blog/ajax_delete/$1';

$route['home-page-promo'] = 'Home_Page_Promo';
$route['home-page-promo/add'] = 'Home_Page_Promo/add';
$route['home-page-promo/submit_data'] = 'Home_Page_Promo/submit_data';
$route['home-page-promo/update_data'] = 'Home_Page_Promo/update_data';
$route['home-page-promo/edit/(:any)'] = 'Home_Page_Promo/edit/$1'; 
$route['home-page-promo/ajax_list'] = 'Home_Page_Promo/ajax_list';
$route['home-page-promo/category_deactive/(:any)'] = 'Home_Page_Promo/category_deactive/$1';
$route['home-page-promo/category_active/(:any)'] = 'Home_Page_Promo/category_active/$1';
$route['home-page-promo/ajax_delete/(:any)'] = 'Home_Page_Promo/ajax_delete/$1';

$route['home-recent-post'] = 'Recent_Post';
$route['home-recent-post/add'] = 'Recent_Post/add';
$route['home-recent-post/submit_data'] = 'Recent_Post/submit_data';
$route['home-recent-post/update_data'] = 'Recent_Post/update_data';
$route['home-recent-post/edit/(:any)'] = 'Recent_Post/edit/$1'; 
$route['home-recent-post/ajax_list'] = 'Recent_Post/ajax_list';
$route['home-recent-post/category_deactive/(:any)'] = 'Recent_Post/category_deactive/$1';
$route['home-recent-post/category_active/(:any)'] = 'Recent_Post/category_active/$1';
$route['home-recent-post/ajax_delete/(:any)'] = 'Recent_Post/ajax_delete/$1';


$route['career'] = 'Career';
$route['career/add'] = 'Career/add';
$route['career/submit_data'] = 'Career/submit_data';
$route['career/update_data'] = 'Career/update_data';
$route['career/edit/(:any)'] = 'Career/edit/$1'; 
$route['career/ajax_list'] = 'Career/ajax_list';
$route['career/category_deactive/(:any)'] = 'Career/category_deactive/$1';
$route['career/category_active/(:any)'] = 'Career/category_active/$1';
$route['career/ajax_delete/(:any)'] = 'Career/ajax_delete/$1';

$route['doctor-profile'] = 'Doctor_Profile';
$route['doctor-profile/add'] = 'Doctor_Profile/add';
$route['doctor-profile/submit_data'] = 'Doctor_Profile/submit_data';
$route['doctor-profile/update_data'] = 'Doctor_Profile/update_data';
$route['doctor-profile/edit/(:any)'] = 'Doctor_Profile/edit/$1'; 
$route['doctor-profile/ajax_list'] = 'Doctor_Profile/ajax_list';
$route['doctor-profile/category_deactive/(:any)'] = 'Doctor_Profile/category_deactive/$1';
$route['doctor-profile/category_active/(:any)'] = 'Doctor_Profile/category_active/$1';
$route['doctor-profile/ajax_delete/(:any)'] = 'Doctor_Profile/ajax_delete/$1';

$route['scvrc'] = 'SCVRC';
$route['scvrc/add'] = 'SCVRC/add';
$route['scvrc/submit_data'] = 'SCVRC/submit_data';
$route['scvrc/update_data'] = 'SCVRC/update_data';
$route['scvrc/edit/(:any)'] = 'SCVRC/edit/$1'; 
$route['scvrc/ajax_list'] = 'SCVRC/ajax_list';
$route['scvrc/category_deactive/(:any)'] = 'SCVRC/category_deactive/$1';
$route['scvrc/category_active/(:any)'] = 'SCVRC/category_active/$1';
$route['scvrc/ajax_delete/(:any)'] = 'SCVRC/ajax_delete/$1';

$route['patient-review'] = 'Patient_Review';
$route['patient-review/add'] = 'Patient_Review/add';
$route['patient-review/submit_data'] = 'Patient_Review/submit_data';
$route['patient-review/update_data'] = 'Patient_Review/update_data';
$route['patient-review/edit/(:any)'] = 'Patient_Review/edit/$1'; 
$route['patient-review/ajax_list'] = 'Patient_Review/ajax_list';
$route['patient-review/category_deactive/(:any)'] = 'Patient_Review/category_deactive/$1';
$route['patient-review/category_active/(:any)'] = 'Patient_Review/category_active/$1';
$route['patient-review/ajax_delete/(:any)'] = 'Patient_Review/ajax_delete/$1';

$route['request-a-call-back'] = 'Request_A_Call_Back';
$route['request-a-call-back/ajax_list'] = 'Request_A_Call_Back/ajax_list'; 
$route['request-a-call-back/category_deactive/(:any)'] = 'Request_A_Call_Back/category_deactive/$1';
$route['request-a-call-back/category_active/(:any)'] = 'Request_A_Call_Back/category_active/$1';
$route['request-a-call-back/ajax_delete/(:any)'] = 'Request_A_Call_Back/ajax_delete/$1';

// $route['book-an-appointment'] = 'Book_An_Appointment';
// $route['book-an-appointment/ajax_list'] = 'Book_An_Appointment/ajax_list'; 
// $route['book-an-appointment/category_deactive/(:any)'] = 'Book_An_Appointment/category_deactive/$1';
// $route['book-an-appointment/category_active/(:any)'] = 'Book_An_Appointment/category_active/$1';
// $route['book-an-appointment/ajax_delete/(:any)'] = 'Book_An_Appointment/ajax_delete/$1';

// $route['book-a-health-checkup'] = 'Book_A_Health_Checkup';
// $route['book-a-health-checkup/ajax_list'] = 'Book_A_Health_Checkup/ajax_list'; 
// $route['book-a-health-checkup/category_deactive/(:any)'] = 'Book_A_Health_Checkup/category_deactive/$1';
// $route['book-a-health-checkup/category_active/(:any)'] = 'Book_A_Health_Checkup/category_active/$1';
// $route['book-a-health-checkup/ajax_delete/(:any)'] = 'Book_A_Health_Checkup/ajax_delete/$1';

// $route['apply-job'] = 'Apply_Job';
// $route['apply-job/ajax_list'] = 'Apply_Job/ajax_list'; 
// $route['apply-job/category_deactive/(:any)'] = 'Apply_Job/category_deactive/$1';
// $route['apply-job/category_active/(:any)'] = 'Apply_Job/category_active/$1';
// $route['apply-job/ajax_delete/(:any)'] = 'Apply_Job/ajax_delete/$1';

$route['feedback'] = 'Feedback';
$route['feedback/ajax_list'] = 'Feedback/ajax_list'; 
$route['feedback/category_deactive/(:any)'] = 'Feedback/category_deactive/$1';
$route['feedback/category_active/(:any)'] = 'Feedback/category_active/$1';
$route['feedback/ajax_delete/(:any)'] = 'Feedback/ajax_delete/$1';

// $route['get-an-estimate'] = 'Get_An_Estimate';
// $route['get-an-estimate/ajax_list'] = 'Get_An_Estimate/ajax_list'; 
// $route['get-an-estimate/category_deactive/(:any)'] = 'Get_An_Estimate/category_deactive/$1';
// $route['get-an-estimate/category_active/(:any)'] = 'Get_An_Estimate/category_active/$1';
// $route['get-an-estimate/ajax_delete/(:any)'] = 'Get_An_Estimate/ajax_delete/$1';

$route['home-care-services'] = 'Home_Care_Services';
$route['home-care-services/add'] = 'Home_Care_Services/add';
$route['home-care-services/submit_data'] = 'Home_Care_Services/submit_data';
$route['home-care-services/update_data'] = 'Home_Care_Services/update_data';
$route['home-care-services/edit/(:any)'] = 'Home_Care_Services/edit/$1'; 
$route['home-care-services/ajax_list'] = 'Home_Care_Services/ajax_list';
$route['home-care-services/category_deactive/(:any)'] = 'Home_Care_Services/category_deactive/$1';
$route['home-care-services/category_active/(:any)'] = 'Home_Care_Services/category_active/$1';
$route['home-care-services/ajax_delete/(:any)'] = 'Home_Care_Services/ajax_delete/$1';

// ---- User management + site settings (2026-10 Synergy updates) ----
$route['users'] = 'Users';
$route['users/add'] = 'Users/add';
$route['users/save'] = 'Users/save';
$route['users/edit/(:num)'] = 'Users/edit/$1';
$route['users/toggle/(:num)'] = 'Users/toggle/$1';
$route['users/delete/(:num)'] = 'Users/delete/$1';
$route['roles'] = 'Roles';
$route['roles/add'] = 'Roles/add';
$route['roles/save'] = 'Roles/save';
$route['roles/edit/(:num)'] = 'Roles/edit/$1';
$route['roles/delete/(:num)'] = 'Roles/delete/$1';
$route['site-settings'] = 'Site_Settings';
$route['site-settings/update'] = 'Site_Settings/update';
$route['site-settings/api_public'] = 'Site_Settings/api_public';
