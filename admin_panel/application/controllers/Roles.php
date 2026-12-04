<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * Admin > Roles : create / edit / delete roles and choose the default rights (List/View, Create, Edit,
 * Delete per module) of every role. A role is a ready-made set of rights that can be given to users in
 * Admin > Users. Only Admin users can open this controller (hooks/Access_control.php enforces it too).
 */
class Roles extends CI_Controller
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
            show_error('You do not have the right to manage roles.', 403, 'Access denied');
        }
    }

    private function render($mode, $extra = array())
    {
        $data = array_merge(array(
            'extra_js'     => array(),
            'controller'   => base_url('roles'),
            'page_title'   => 'Roles | CMS - Vinayak Webtech +91 90336 22526',
            'page_heading' => 'Roles',
            'main_content' => 'roles',
            'mode'         => $mode,
            'modules'      => permission_modules(),
            'actions'      => permission_actions(),
        ), $extra);
        $this->load->view('main_content', $data);
    }

    public function index()
    {
        $roles = $this->db->query(
            "SELECT r.id, r.role_key, r.label, r.description, r.is_system,
                    (SELECT COUNT(*) FROM `users` u WHERE u.role = r.role_key) AS user_count,
                    (SELECT COUNT(*) FROM role_permissions p WHERE p.role_key = r.role_key AND p.can_view = 1) AS module_count
             FROM `roles` r ORDER BY r.is_system DESC, r.id ASC"
        )->result();
        $this->render('list', array('roles' => $roles));
    }

    public function add()
    {
        $this->render('form', array('role' => NULL, 'allowed' => array(), 'user_count' => 0));
    }

    public function edit($id = 0)
    {
        $role = $this->db->query("SELECT * FROM `roles` WHERE id = ?", array((int) $id))->row();
        if (!$role) {
            show_404();
        }
        $allowed = permission_role_matrix($role->role_key);
        $cnt = $this->db->query("SELECT COUNT(*) c FROM `users` WHERE role = ?", array($role->role_key))->row();
        $this->render('form', array('role' => $role, 'allowed' => $allowed, 'user_count' => (int) $cnt->c));
    }

    public function save()
    {
        if ($this->input->method(TRUE) !== 'POST') {
            redirect('roles');
        }
        $id    = (int) $this->input->post('id');
        $label = trim((string) $this->input->post('label'));
        $desc  = trim((string) $this->input->post('description'));
        $apply = (int) $this->input->post('apply_users') === 1;

        $role = NULL;
        if ($id > 0) {
            $role = $this->db->query("SELECT * FROM `roles` WHERE id = ?", array($id))->row();
            if (!$role) { show_404(); }
        }
        $locked = $role && (int) $role->is_system === 1; // Admin / Custom: only name + description can change

        // rights matrix: perm[module_key][view|add|edit|delete] = 1
        $posted = $this->input->post('perm');
        $posted = is_array($posted) ? $posted : array();
        $modules = array();
        foreach (array_keys(permission_modules()) as $mk) {
            if (!isset($posted[$mk]) || !is_array($posted[$mk])) { continue; }
            $rr = array();
            foreach (array_keys(permission_actions()) as $a) {
                $rr[$a] = !empty($posted[$mk][$a]) ? 1 : 0;
            }
            if ($rr['add'] || $rr['edit'] || $rr['delete']) { $rr['view'] = 1; }
            if (array_sum($rr) > 0) { $modules[$mk] = $rr; }
        }

        $errors = array();
        if ($label === '') {
            $errors[] = 'Role name is required.';
        } elseif (strlen($label) > 100) {
            $errors[] = 'Role name is too long.';
        }
        $dup = $this->db->query("SELECT id FROM `roles` WHERE LOWER(label) = LOWER(?) AND id <> ?", array($label, $id))->row();
        if ($dup) {
            $errors[] = 'A role with this name already exists.';
        }
        if (!$locked && count($modules) === 0) {
            $errors[] = 'Give this role the right to at least one module.';
        }
        if ($errors) {
            $this->session->set_flashdata('roles_error', implode('<br>', array_map('htmlspecialchars', $errors)));
            redirect($id > 0 ? 'roles/edit/' . $id : 'roles/add');
        }

        if ($role) {
            $key = $role->role_key;
            $this->db->update('roles', array('label' => $label, 'description' => $desc), array('id' => $id));
        } else {
            $key = $this->make_key($label);
            $this->db->insert('roles', array('role_key' => $key, 'label' => $label, 'description' => $desc, 'is_system' => 0));
            $id = (int) $this->db->insert_id();
        }

        if (!$locked) {
            $this->db->delete('role_permissions', array('role_key' => $key));
            foreach ($modules as $mk => $r) {
                $this->db->query(
                    "INSERT INTO role_permissions (role_key, module_key, can_view, can_add, can_edit, can_delete) VALUES (?, ?, ?, ?, ?, ?)",
                    array($key, $mk, $r['view'], $r['add'], $r['edit'], $r['delete'])
                );
            }
            if ($apply && $role) {
                // push the new rights to every user that already has this role
                $uids = $this->db->query("SELECT id FROM `users` WHERE role = ?", array($key))->result();
                foreach ($uids as $u) {
                    $this->db->delete('user_permissions', array('user_id' => (int) $u->id));
                    foreach ($modules as $mk => $r) {
                        $this->db->query(
                            "INSERT INTO user_permissions (user_id, module_key, can_view, can_add, can_edit, can_delete) VALUES (?, ?, ?, ?, ?, ?)",
                            array((int) $u->id, $mk, $r['view'], $r['add'], $r['edit'], $r['delete'])
                        );
                    }
                }
            }
        }

        $this->session->set_flashdata('roles_success', 'Role saved successfully.');
        redirect('roles');
    }

    public function delete($id = 0)
    {
        $role = $this->db->query("SELECT * FROM `roles` WHERE id = ?", array((int) $id))->row();
        if (!$role) {
            redirect('roles');
        }
        if ((int) $role->is_system === 1) {
            $this->session->set_flashdata('roles_error', 'This is a built-in role and cannot be deleted.');
            redirect('roles');
        }
        $cnt = $this->db->query("SELECT COUNT(*) c FROM `users` WHERE role = ?", array($role->role_key))->row();
        if ((int) $cnt->c > 0) {
            $this->session->set_flashdata('roles_error', 'Cannot delete "' . htmlspecialchars($role->label) . '": ' . (int) $cnt->c . ' user(s) still have this role. Change their role first.');
            redirect('roles');
        }
        $this->db->delete('role_permissions', array('role_key' => $role->role_key));
        $this->db->delete('roles', array('id' => (int) $role->id));
        $this->session->set_flashdata('roles_success', 'Role deleted.');
        redirect('roles');
    }

    /** unique machine key for a new role, e.g. "Night Shift Nurse" => night_shift_nurse */
    private function make_key($label)
    {
        $base = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '_', $label), '_'));
        if ($base === '' || $base === 'admin' || $base === 'staff') { $base = 'role'; }
        $base = substr($base, 0, 40);
        $key = $base;
        $i = 2;
        while ($this->db->query("SELECT id FROM `roles` WHERE role_key = ?", array($key))->row()) {
            $key = $base . '_' . $i++;
        }
        return $key;
    }
}
