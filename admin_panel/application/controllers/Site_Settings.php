<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * Admin > Extra > Site Settings
 * Currently holds the "Appointment note" that is shown on the Book Appointment form of the website
 * and is added to the e-mails sent when a patient books a doctor's appointment.
 */
class Site_Settings extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->library('session');
        $public = array('api_public');
        if (!in_array($this->router->fetch_method(), $public, TRUE) && $this->session->userdata('validated') != true) {
            redirect('login');
        }
        $this->load->helper('url');
    }

    /** Public JSON used by the React website. */
    public function api_public()
    {
        header('Access-Control-Allow-Origin: *');
        header('Content-Type: application/json');
        echo json_encode(array(
            'status' => 'success',
            'data'   => array('appointment_note' => $this->get_setting('appointment_note')),
        ));
        exit;
    }

    private function get_setting($key)
    {
        $old = $this->db->db_debug; $this->db->db_debug = FALSE;
        $row = $this->db->query("SELECT setting_value FROM site_settings WHERE setting_key = ?", array($key))->row();
        $this->db->db_debug = $old;
        return $row ? (string) $row->setting_value : '';
    }

    public function index()
    {
        $data = array(
            'extra_js'         => array(),
            'controller'       => base_url('site-settings'),
            'page_title'       => 'Site Settings | CMS - Vinayak Webtech +91 90336 22526',
            'page_heading'     => 'Site Settings',
            'main_content'     => 'site_settings',
            'appointment_note' => $this->get_setting('appointment_note'),
        );
        $this->load->view('main_content', $data);
    }

    public function update()
    {
        if ($this->input->method(TRUE) !== 'POST') {
            redirect('site-settings');
        }
        $note = trim((string) $this->input->post('appointment_note'));
        // plain text only: keep line breaks, strip tags
        $note = strip_tags($note);
        $this->db->query(
            "INSERT INTO site_settings (setting_key, setting_value) VALUES ('appointment_note', ?)
             ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)",
            array($note)
        );
        $this->session->set_flashdata('ss_success', 'Settings saved.');
        redirect('site-settings');
    }
}
