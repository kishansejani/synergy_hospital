<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * User wise rights.
 *
 * Every admin menu entry belongs to a "module". For every module a user gets four separate rights:
 *   view (list), create, edit, delete.
 * Role "admin" can do everything and manage users. Every other role is a ready-made preset of
 * rights (see permission_roles()) that the administrator can fine-tune per user in Admin > Users.
 */

if (!function_exists('permission_modules')) {
    /**
     * module_key => array(label, group, menu url, controllers[])
     */
    function permission_modules()
    {
        return array(
            'slider'                 => array('Slider', 'Website', 'slider', array('slider')),
            'about_management'       => array('Management', 'About Us', 'management', array('management')),
            'about_facilities'       => array('Facility', 'About Us', 'facilities', array('facility')),
            'specialities'           => array('Specialities', 'Website', 'specialities', array('specialities', 'speciality')),
            'doctors'                => array('Doctors', 'Website', 'doctors', array('doctor')),
            'gallery_image_category' => array('Image Category', 'Gallery', 'image-category', array('imagecategory')),
            'gallery_image'          => array('Image Gallery', 'Gallery', 'image-gallery', array('imagegallery')),
            'gallery_event_category' => array('Event Category', 'Gallery', 'event-category', array('eventcategory')),
            'gallery_event'          => array('Event Gallery', 'Gallery', 'event-gallery', array('eventgallery')),
            'gallery_video_category' => array('Video Category', 'Gallery', 'video-category', array('videocategory')),
            'gallery_video'          => array('Video Gallery', 'Gallery', 'videogallery', array('videogallery')),
            'services_health_package'=> array('Health Package', 'Services', 'helth-package', array('helthpackage')),
            'services_equipment'     => array('Services', 'Services', 'equipment', array('equipment')),
            'services_equipment_image'=> array("Service's Images", 'Services', 'equipment_image', array('equipment_image')),
            'news_events'            => array('News & Events', 'News & Events', 'news-events', array('newsevents')),
            'certificates'           => array('Certificates', 'News & Events', 'certificates', array('certification')),
            'awards'                 => array('Awards & Achievements', 'News & Events', 'awards', array('awards')),
            'press_release'          => array('Press Release', 'News & Events', 'press-release', array('pressrelease')),
            'text_testimonials'      => array('Text Testimonial', 'News & Events', 'text-testimonials', array('texttestimonial')),
            'video_testimonials'     => array('Video Testimonial', 'News & Events', 'video-testimonials', array('videotestimonial')),
            'bmw_reports'            => array('BMW Report', 'News & Events', 'bmw-reports', array('bmwreport')),
            'quality_indicators'     => array('Quality Indicators', 'News & Events', 'quality-indicators', array('quality_indicators')),
            'blogs'                  => array('Blog', 'Website', 'blogs', array('blog')),
            'peripheral_opds'        => array('Peripheral OPDs', 'Website', 'peripheral-opds', array('peripheral_opds')),
            'career'                 => array('Career', 'Career', 'career', array('career')),
            'apply_job'              => array('Apply for Job', 'Career', 'apply-job', array('apply_job')),
            'tpa'                    => array('TPAs / Insurance', 'Extra', 'tpa-insurance', array('tpa')),
            'admin_email_format'     => array('Admin Email Format', 'Extra', 'admin_email_format', array('admin_email_format')),
            'email_format'           => array('Email Format', 'Extra', 'email_format', array('email_format')),
            'email_notification'     => array('Email Notification Settings', 'Extra', 'email-notification-settings', array('email_notification_settings')),
            'site_settings'          => array('Site Settings (Appointment note)', 'Extra', 'site-settings', array('site_settings')),
            'book_appointments'      => array('Book Appointments', 'Email', 'book_an_appointment', array('book_an_appointment')),
            'book_health_checkups'   => array('Book Health Checkups', 'Email', 'book_a_health_checkup', array('book_a_health_checkup')),
            'get_estimate'           => array('Get An Estimate', 'Email', 'get_an_estimate', array('get_an_estimate')),
            'star_synergy'           => array('Star Synergy Special', 'Website', 'star-synergy-specialities', array('ss_speciality')),
        );
    }
}

if (!function_exists('permission_module_for_controller')) {
    function permission_module_for_controller($controller)
    {
        $controller = strtolower($controller);
        foreach (permission_modules() as $key => $m) {
            if (in_array($controller, $m[3], TRUE)) {
                return $key;
            }
        }
        return NULL;
    }
}

if (!function_exists('permission_public_methods')) {
    /** Methods that serve the public website and must never be blocked by user rights. */
    function permission_public_methods()
    {
        return array('get_management_team', 'get_specialities', 'submit_application', 'sync_legacy_pdf');
    }
}

if (!function_exists('permission_actions')) {
    /** right key => label */
    function permission_actions()
    {
        return array('view' => 'List / View', 'add' => 'Create', 'edit' => 'Edit', 'delete' => 'Delete');
    }
}

if (!function_exists('permission_default_roles')) {
    /**
     * Factory presets. They are only used to SEED the `roles` / `role_permissions` tables the first time
     * (Schema_updater) and as a fallback while the tables do not exist yet. After that roles are fully
     * dynamic: Admin > User Management > Roles.
     * role key => array(label, description, preset)
     * preset = array of array(group-or-module-keys, rights) ; "*" = every module.
     * A group name (e.g. "Gallery") means every module of that group.
     */
    function permission_default_roles()
    {
        $all = array('view', 'add', 'edit', 'delete');
        $vae = array('view', 'add', 'edit');
        $ve  = array('view', 'edit');
        $v   = array('view');
        return array(
            'admin' => array('Admin', 'Full access to every module + user management', array(array('*', $all))),
            'content_manager' => array('Content Manager', 'View / create / edit all website content (no delete)', array(
                array(array('@Website', '@About Us', '@Gallery', '@Services', '@News & Events'), $vae),
            )),
            'doctor_manager' => array('Doctor & Appointment Manager', 'Doctors (full), specialities, appointments, health checkups, estimates', array(
                array(array('doctors'), $all),
                array(array('specialities', 'book_appointments', 'book_health_checkups', 'get_estimate'), $ve),
            )),
            'front_office' => array('Front Office / Receptionist', 'Handle appointments, health checkups and estimates; can view doctors', array(
                array(array('book_appointments', 'book_health_checkups', 'get_estimate'), $ve),
                array(array('doctors'), $v),
            )),
            'hr_manager' => array('HR / Career Manager', 'Career openings and job applications (full)', array(
                array(array('career', 'apply_job'), $all),
            )),
            'gallery_manager' => array('Gallery Manager', 'All gallery modules (full) + slider', array(
                array(array('@Gallery'), $all),
                array(array('slider'), $vae),
            )),
            'marketing_manager' => array('Marketing / PR Manager', 'News, press, awards, testimonials, blog (full)', array(
                array(array('@News & Events', 'blogs'), $all),
            )),
            'email_manager' => array('Email & Settings Manager', 'Email formats, notification settings, site settings, TPAs', array(
                array(array('@Extra'), $all),
            )),
            'viewer' => array('View Only (Auditor)', 'Can open and view every module but cannot change anything', array(
                array('*', $v),
            )),
            'staff' => array('Custom', 'No preset - choose the rights yourself', array()),
        );
    }
}

if (!function_exists('permission_expand_preset')) {
    /** Expand a factory preset (see permission_default_roles) to module_key => array(view,add,edit,delete => 1) */
    function permission_expand_preset($preset)
    {
        $mods = permission_modules();
        $out  = array();
        foreach ($preset as $rule) {
            list($targets, $rights) = $rule;
            $keys = array();
            if ($targets === '*') {
                $keys = array_keys($mods);
            } else {
                foreach ($targets as $tg) {
                    if ($tg[0] === '@') {
                        foreach ($mods as $k => $m) {
                            if ($m[1] === substr($tg, 1)) { $keys[] = $k; }
                        }
                    } elseif (isset($mods[$tg])) {
                        $keys[] = $tg;
                    }
                }
            }
            foreach ($keys as $k) {
                foreach ($rights as $r) { $out[$k][$r] = 1; }
            }
        }
        return $out;
    }
}

if (!function_exists('permission_roles_data')) {
    /**
     * Roles from the database (cached per request; $force = re-read).
     * Returns key => array(label, description, is_system, id). Falls back to the factory presets
     * while the tables are not there yet.
     */
    function permission_roles_data($force = FALSE)
    {
        static $cache = NULL;
        if ($cache !== NULL && !$force) {
            return $cache;
        }
        $CI =& get_instance();
        $cache = array();
        $old = $CI->db->db_debug;
        $CI->db->db_debug = FALSE;
        $q = $CI->db->query("SELECT `id`, `role_key`, `label`, `description`, `is_system` FROM `roles` ORDER BY `is_system` DESC, `id` ASC");
        if ($q) {
            foreach ($q->result() as $r) {
                $cache[$r->role_key] = array($r->label, (string) $r->description, (int) $r->is_system, (int) $r->id);
            }
        }
        $CI->db->db_debug = $old;
        if (!$cache) {
            foreach (permission_default_roles() as $k => $r) {
                $cache[$k] = array($r[0], $r[1], in_array($k, array('admin', 'staff'), TRUE) ? 1 : 0, 0);
            }
        }
        return $cache;
    }
}

if (!function_exists('permission_roles')) {
    /** role key => array(label, description, is_system, id) - dynamic, edited in Admin > Roles */
    function permission_roles()
    {
        return permission_roles_data();
    }
}

if (!function_exists('permission_role_matrix')) {
    /** Default rights of a role: module_key => array(view,add,edit,delete => 1). Admin = everything. */
    function permission_role_matrix($role)
    {
        $mods = permission_modules();
        if ($role === 'admin') {
            $out = array();
            foreach (array_keys($mods) as $k) {
                $out[$k] = array('view' => 1, 'add' => 1, 'edit' => 1, 'delete' => 1);
            }
            return $out;
        }
        $CI =& get_instance();
        $old = $CI->db->db_debug;
        $CI->db->db_debug = FALSE;
        $q = $CI->db->query("SELECT `module_key`, `can_view`, `can_add`, `can_edit`, `can_delete` FROM `role_permissions` WHERE `role_key` = " . $CI->db->escape($role));
        $CI->db->db_debug = $old;
        $out = array();
        if ($q && $q->num_rows() > 0) {
            foreach ($q->result() as $r) {
                if (!isset($mods[$r->module_key])) { continue; }
                $row = array();
                if ((int) $r->can_view)   { $row['view'] = 1; }
                if ((int) $r->can_add)    { $row['add'] = 1; }
                if ((int) $r->can_edit)   { $row['edit'] = 1; }
                if ((int) $r->can_delete) { $row['delete'] = 1; }
                if ($row) { $out[$r->module_key] = $row; }
            }
            return $out;
        }
        // no stored rows: factory preset (only for the very first request before the seed ran)
        $def = permission_default_roles();
        return isset($def[$role]) ? permission_expand_preset($def[$role][2]) : array();
    }
}

if (!function_exists('permission_action_for_request')) {
    /**
     * Which right does this controller method need?  view | add | edit | delete
     * (submit/save handle both "new" and "update": they are classified by the posted id).
     */
    function permission_action_for_request($method, $posted_id = 0)
    {
        $m = strtolower($method);
        if (strpos($m, 'delete') !== FALSE || strpos($m, 'remove') !== FALSE) {
            return 'delete';
        }
        if (in_array($m, array('submit', 'submit_data', 'save', 'store'), TRUE)) {
            return ((int) $posted_id > 0) ? 'edit' : 'add';
        }
        if ($m === 'add' || strpos($m, 'create') === 0 || strpos($m, 'insert') === 0) {
            return 'add';
        }
        if (strpos($m, 'edit') === 0 || strpos($m, 'update') === 0 || strpos($m, 'active') !== FALSE
            || strpos($m, 'status') !== FALSE || strpos($m, 'toggle') !== FALSE || strpos($m, 'confirm') === 0
            || strpos($m, 'reject') === 0 || strpos($m, 'availability') !== FALSE || strpos($m, 'sequence') !== FALSE) {
            return 'edit';
        }
        return 'view';
    }
}

if (!function_exists('permission_load')) {
    /** Load role + rights of the logged-in user from the DB (cached per request). */
    function permission_load($force = FALSE)
    {
        static $cache = NULL;
        if ($cache !== NULL && !$force) {
            return $cache;
        }
        $CI =& get_instance();
        $cache = array('role' => 'staff', 'modules' => array());
        $uid = (int) $CI->session->userdata('user_id');
        if ($uid <= 0) {
            return $cache;
        }

        $old = $CI->db->db_debug;
        $CI->db->db_debug = FALSE;
        $u = $CI->db->query("SELECT `role` FROM `users` WHERE `id`=" . $uid)->row();
        if ($u) {
            $cache['role'] = $u->role;
        }
        $q = $CI->db->query("SELECT `module_key`, `can_view`, `can_add`, `can_edit`, `can_delete` FROM `user_permissions` WHERE `user_id`=" . $uid);
        if ($q) {
            foreach ($q->result() as $r) {
                $cache['modules'][$r->module_key] = array(
                    'view'   => (int) $r->can_view === 1,
                    'add'    => (int) $r->can_add === 1,
                    'edit'   => (int) $r->can_edit === 1,
                    'delete' => (int) $r->can_delete === 1,
                );
            }
        }
        $CI->db->db_debug = $old;
        return $cache;
    }
}

if (!function_exists('user_is_admin')) {
    function user_is_admin()
    {
        $p = permission_load();
        return $p['role'] === 'admin';
    }
}

if (!function_exists('user_can')) {
    /** user_can('doctors') = may open the module; user_can('doctors', 'delete') = may delete there. */
    function user_can($module_key, $action = 'view')
    {
        $p = permission_load();
        if ($p['role'] === 'admin') {
            return TRUE;
        }
        return isset($p['modules'][$module_key][$action]) && $p['modules'][$module_key][$action] === TRUE;
    }
}

if (!function_exists('user_rights_for_module')) {
    function user_rights_for_module($module_key)
    {
        $r = array();
        foreach (array_keys(permission_actions()) as $a) {
            $r[$a] = ($module_key === NULL) ? TRUE : user_can($module_key, $a);
        }
        return $r;
    }
}

if (!function_exists('user_first_allowed_url')) {
    /** First page a user is allowed to open (used right after login). */
    function user_first_allowed_url()
    {
        if (user_is_admin()) {
            return 'slider';
        }
        foreach (permission_modules() as $key => $m) {
            if (user_can($key)) {
                return $m[2];
            }
        }
        return 'login';
    }
}
