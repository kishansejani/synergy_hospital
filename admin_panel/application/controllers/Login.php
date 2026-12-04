<?php defined('BASEPATH') OR exit('No direct script access allowed'); header('Access-Control-Allow-Origin: *');

class Login extends CI_Controller
{ 	 
	public function __construct() 
	{
		parent::__construct();        
		$this->load->helper('url');
		
		$this->load->model('Login_model', 'category');
		$this->load->model('Login_model');
	}
	
	public function index()
	{
        $this->load->helper('url');        
        $data["extra_js"] = array("login");
        $data['controller'] = base_url('login');
        $data['page_title'] = "CMS - Vinayak Webtech +91 90336 22526";
        $this->load->view('Login/Before/login', $data);
	}  
 
    public function check_auth() 
    {
        $this->load->library('session');
        $this->load->helper('permission');
        date_default_timezone_set('Asia/Calcutta');

        $result   = array();
        $username = trim((string) $this->input->post('username'));
        $password = (string) $this->input->post('password');

        // Prepared lookup (the old code concatenated POST values into the SQL string = SQL injection)
        $res = $this->db->query(
            "SELECT id, display_name, username, password, activated, banned FROM " . TBL_USERS . " WHERE username = ? LIMIT 1",
            array($username)
        )->row_array();

        $ok = FALSE;
        if ($res && (int) $res['activated'] === 1 && (int) $res['banned'] === 0 && $password !== '') {
            if (strpos($res['password'], '$2y$') === 0) {
                $ok = password_verify($password, $res['password']);          // users created in Admin > Users
            } else {
                $ok = hash_equals($res['password'], md5($password));          // existing (legacy) accounts
            }
        }

        if ($ok) 
        {    
            $data = array(
                'user_id' => $res['id'],  
                'username' => $res['username'], 
                'login_date_time' => date("Y-m-d H:i:s"), 
                'validated' => true,
            );
            $this->session->set_userdata($data);  

            $old = $this->db->db_debug; $this->db->db_debug = FALSE;
            $this->db->query("UPDATE " . TBL_USERS . " SET last_login = ?, last_ip = ? WHERE id = ?",
                array(date("Y-m-d H:i:s"), $this->input->ip_address(), (int) $res['id']));
            $this->db->db_debug = $old;

            permission_load(TRUE);
              
            $result['status']   = 'Success'; 
            $result['message']  = 'Login Successfully! Please wait...';
            $result['redirect'] = base_url(user_first_allowed_url());
        } 
        else 
        {   
            $result['status']  = 'Alert';  
            $result['message'] = "Enter correct details.";
        }
           
        header("Content-Type: application/json");
        echo json_encode($result);
        die; 
    }  
    
    public function logout() 
    { 
        $this->load->library('session'); 
        $this->session->sess_destroy(); 
        $data["extra_js"] = array("login");
        $data['controller'] = base_url('login');
        $data['page_title'] = "CMS - Synergy Superspeciality Hospital | Vinayak Webtech +91 90336 22526";
        $this->load->view('Login/Before/login', $data);
    }
 
}
