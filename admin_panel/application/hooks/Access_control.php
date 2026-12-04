<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * post_controller_constructor hook
 *  1. makes sure the database is up to date (Schema_updater)
 *  2. enforces "user wise rights": a logged-in staff user may only open the modules assigned to him.
 *
 * Public website endpoints (api_*, Save_*, ...) are never blocked.
 */
class Access_control
{
    public function check()
    {
        $CI =& get_instance();

        $CI->load->library('schema_updater');
        $CI->schema_updater->ensure();

        $CI->load->helper('permission');

        // Not logged in -> every controller already redirects to the login page by itself
        if (!$CI->session->userdata('validated')) {
            return;
        }

        $class  = strtolower($CI->router->fetch_class());
        $method = strtolower($CI->router->fetch_method());

        if (strpos($method, 'api_') === 0 || in_array($method, permission_public_methods(), TRUE)) {
            return;
        }

        // Users + Roles management is for admins only
        if ($class === 'users' || $class === 'roles') {
            if (!user_is_admin()) {
                $this->deny($CI);
            }
            return;
        }

        $module = permission_module_for_controller($class);
        if ($module === NULL) {
            return; // login, save_appointment, save_health_checkup ...
        }

        $action = permission_action_for_request($method, $CI->input->post('id'));
        if (!user_can($module, $action)) {
            $this->deny($CI, $action);
        }
    }

    protected function deny($CI, $action = 'view')
    {
        $is_ajax = (strtolower($CI->input->server('HTTP_X_REQUESTED_WITH')) === 'xmlhttprequest')
            || $CI->input->method(TRUE) === 'POST';

        if ($is_ajax) {
            set_status_header(403);
            header('Content-Type: application/json');
            echo json_encode(array(
                'status'  => 'error',
                'heading' => 'Access denied',
                'message' => ($action === 'view')
                    ? 'You do not have the right to use this module. Please contact the administrator.'
                    : 'You do not have the right to ' . ($action === 'add' ? 'create' : $action) . ' records in this module. Please contact the administrator.',
            ));
            exit;
        }

        set_status_header(403);
        $home = base_url(user_first_allowed_url());
        echo '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Access denied</title>'
           . '<meta name="viewport" content="width=device-width, initial-scale=1">'
           . '<style>body{font-family:Arial,sans-serif;background:#f4f6fb;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0}'
           . '.box{background:#fff;border-radius:10px;padding:40px 50px;box-shadow:0 8px 30px rgba(0,0,0,.08);text-align:center;max-width:460px}'
           . 'h1{color:#c0392b;margin:0 0 10px;font-size:26px}p{color:#555;line-height:1.6}a{display:inline-block;margin-top:18px;background:#0016A3;color:#fff;padding:10px 22px;border-radius:6px;text-decoration:none}</style>'
           . '</head><body><div class="box"><h1>Access denied</h1>'
           . '<p>You do not have the right to ' . ($action === 'view' ? 'open this section' : ($action === 'add' ? 'create records here' : $action . ' records here')) . '.<br>Please contact the administrator if you need access.</p>'
           . '<a href="' . htmlspecialchars($home) . '">Back to my dashboard</a> '
           . '<a href="' . htmlspecialchars(base_url('logout')) . '" style="background:#777">Sign out</a>'
           . '</div></body></html>';
        exit;
    }
}
