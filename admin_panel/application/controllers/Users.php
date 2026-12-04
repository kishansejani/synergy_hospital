<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * Admin > Users : create staff logins and decide which modules each user may open
 * ("User wise right and login"). Only users with role "admin" can use this controller
 * (enforced in hooks/Access_control.php as well).
 */
class Users extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->library('session');
        if ($this->session->userdata('validated') != true) {
            redirect('login');
        }
        $this->load->helper(array('url', 'permission'));
        if (!user_is_admin()) {
            show_error('You do not have the right to manage users.', 403, 'Access denied');
        }
    }

    private function render($mode, $extra = array())
    {
        $data = array_merge(array(
            'extra_js'     => array(),
            'controller'   => base_url('users'),
            'page_title'   => 'User Management | CMS - Vinayak Webtech +91 90336 22526',
            'page_heading' => 'User Management',
            'main_content' => 'users',
            'mode'         => $mode,
            'modules'      => permission_modules(),
            'roles'        => permission_roles(),
            'actions'      => permission_actions(),
        ), $extra);
        $this->load->view('main_content', $data);
    }

    public function index()
    {
        $users = $this->db->query(
            "SELECT u.id, u.display_name, u.username, u.role, u.activated, u.banned, u.last_login,
                    (SELECT COUNT(*) FROM user_permissions p WHERE p.user_id = u.id AND p.can_view = 1) AS module_count
             FROM " . TBL_USERS . " u ORDER BY u.id ASC"
        )->result();
        $this->render('list', array('users' => $users));
    }

    public function add()
    {
        $this->render('form', array('user' => NULL, 'allowed' => array()));
    }

    public function edit($id = 0)
    {
        $id   = (int) $id;
        $user = $this->db->query("SELECT id, display_name, username, role, activated, banned FROM " . TBL_USERS . " WHERE id = ?", array($id))->row();
        if (!$user) {
            show_404();
        }
        $allowed = array(); // module_key => array(view, add, edit, delete)
        foreach ($this->db->query("SELECT module_key, can_view, can_add, can_edit, can_delete FROM user_permissions WHERE user_id = ?", array($id))->result() as $r) {
            $allowed[$r->module_key] = array(
                'view' => (int) $r->can_view, 'add' => (int) $r->can_add,
                'edit' => (int) $r->can_edit, 'delete' => (int) $r->can_delete,
            );
        }
        $this->render('form', array('user' => $user, 'allowed' => $allowed));
    }

    public function save()
    {
        if ($this->input->method(TRUE) !== 'POST') {
            redirect('users');
        }
        $id       = (int) $this->input->post('id');
        $name     = trim((string) $this->input->post('display_name'));
        $username = trim((string) $this->input->post('username'));
        $password = (string) $this->input->post('password');
        $roles    = permission_roles();
        $role     = (string) $this->input->post('role');
        if (!isset($roles[$role])) {
            $role = 'staff';
        }
        // rights matrix: perm[module_key][view|add|edit|delete] = 1
        $posted = $this->input->post('perm');
        $posted = is_array($posted) ? $posted : array();
        $modules = array(); // module_key => array(view, add, edit, delete)
        foreach (array_keys(permission_modules()) as $mk) {
            if (!isset($posted[$mk]) || !is_array($posted[$mk])) { continue; }
            $row_rights = array();
            foreach (array_keys(permission_actions()) as $a) {
                $row_rights[$a] = !empty($posted[$mk][$a]) ? 1 : 0;
            }
            if ($row_rights['add'] || $row_rights['edit'] || $row_rights['delete']) {
                $row_rights['view'] = 1; // cannot change what you cannot see
            }
            if (array_sum($row_rights) > 0) {
                $modules[$mk] = $row_rights;
            }
        }

        $errors = array();
        if ($name === '') {
            $errors[] = 'Name is required.';
        }
        if (!filter_var($username, FILTER_VALIDATE_EMAIL)) {
            $errors[] = 'Username must be a valid e-mail address.';
        }
        if ($id === 0 && strlen($password) < 8) {
            $errors[] = 'Password must be at least 8 characters.';
        }
        if ($id > 0 && $password !== '' && strlen($password) < 8) {
            $errors[] = 'New password must be at least 8 characters.';
        }
        if ($role !== 'admin' && count($modules) === 0) {
            $errors[] = 'Give this user the right to at least one module (or choose the Admin role).';
        }
        $dup = $this->db->query("SELECT id FROM " . TBL_USERS . " WHERE username = ? AND id <> ?", array($username, $id))->row();
        if ($dup) {
            $errors[] = 'This username already exists.';
        }
        // never lock everybody out: the last active admin must stay admin
        if ($id > 0 && $role !== 'admin') {
            $others = $this->db->query("SELECT COUNT(*) c FROM " . TBL_USERS . " WHERE role='admin' AND activated=1 AND id <> ?", array($id))->row();
            if ((int) $others->c === 0) {
                $errors[] = 'At least one active Admin user must remain.';
            }
        }

        if ($errors) {
            $this->session->set_flashdata('users_error', implode('<br>', array_map('htmlspecialchars', $errors)));
            redirect($id > 0 ? 'users/edit/' . $id : 'users/add');
        }

        $row = array('display_name' => $name, 'username' => $username, 'email' => $username, 'role' => $role);
        if ($password !== '') {
            $row['password'] = password_hash($password, PASSWORD_BCRYPT);
        }

        if ($id > 0) {
            $this->db->update(TBL_USERS, $row, array('id' => $id));
        } else {
            $row['activated'] = 1;
            $row['banned']    = 0;
            $row['last_ip']   = '';
            $row['created']   = date('Y-m-d H:i:s');
            $this->db->insert(TBL_USERS, $row);
            $id = (int) $this->db->insert_id();
        }

        $this->db->delete('user_permissions', array('user_id' => $id));
        if ($role !== 'admin') {
            foreach ($modules as $mk => $r) {
                $this->db->query(
                    "INSERT INTO user_permissions (user_id, module_key, can_view, can_add, can_edit, can_delete) VALUES (?, ?, ?, ?, ?, ?)",
                    array($id, $mk, $r['view'], $r['add'], $r['edit'], $r['delete'])
                );
            }
        }

        $this->session->set_flashdata('users_success', 'User saved successfully.');
        redirect('users');
    }

    public function toggle($id = 0)
    {
        $id = (int) $id;
        if ($id === (int) $this->session->userdata('user_id')) {
            $this->session->set_flashdata('users_error', 'You cannot deactivate your own account.');
            redirect('users');
        }
        $u = $this->db->query("SELECT id, activated, role FROM " . TBL_USERS . " WHERE id = ?", array($id))->row();
        if ($u) {
            $new = ((int) $u->activated === 1) ? 0 : 1;
            $this->db->update(TBL_USERS, array('activated' => $new), array('id' => $id));
            $this->session->set_flashdata('users_success', $new ? 'User activated.' : 'User deactivated. He can no longer log in.');
        }
        redirect('users');
    }

    public function delete($id = 0)
    {
        $id = (int) $id;
        if ($id === (int) $this->session->userdata('user_id')) {
            $this->session->set_flashdata('users_error', 'You cannot delete your own account.');
            redirect('users');
        }
        $u = $this->db->query("SELECT id, role FROM " . TBL_USERS . " WHERE id = ?", array($id))->row();
        if ($u && $u->role === 'admin') {
            $others = $this->db->query("SELECT COUNT(*) c FROM " . TBL_USERS . " WHERE role='admin' AND activated=1 AND id <> ?", array($id))->row();
            if ((int) $others->c === 0) {
                $this->session->set_flashdata('users_error', 'At least one active Admin user must remain.');
                redirect('users');
            }
        }
        if ($u) {
            $this->db->delete('user_permissions', array('user_id' => $id));
            $this->db->delete(TBL_USERS, array('id' => $id));
            $this->session->set_flashdata('users_success', 'User deleted.');
        }
        redirect('users');
    }
}
