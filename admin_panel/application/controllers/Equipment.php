<?php

defined('BASEPATH') OR exit('No direct script access allowed');

class Equipment extends CI_Controller 
{
    public function __construct() 
    {
        parent::__construct();   
        $this->load->library('session');
        $allowed_methods = ['api_equipment_list'];
        if (!in_array($this->router->fetch_method(), $allowed_methods) && $this->session->userdata('validated') != true)
        {
            redirect('login');
        }     
        $this->load->helper('url');
        $this->load->model('Equipment_Model');
        $this->load->model('Equipment_Model','equipment');  
    }

    public function index() 
    {
        $this->load->helper('url');        
        $data["extra_js"] = array("equipment");
        $data['controller'] = base_url('equipment/add');
        $data['page_title'] = "Manage Equipments | CMS - Vinayak Webtech +91 90336 22526";
        $data['page_heading'] = "Manage Equipments";
        $data['main_content'] = 'Equipment/List_View';
        $this->load->view('main_content', $data); 
    }  

    public function submit()
    {
        date_default_timezone_set('Asia/Calcutta'); 
        $get_id = $this->input->post('id'); 

        if($get_id > 0)
        { 
            $data = array(
                'tag_name' => ucwords(strtolower($this->input->post('tag_name'))),  
                'title' => ucwords(strtolower($this->input->post('title'))),  
                'description' => $this->input->post('description'), 
                'sequence_no' => $this->input->post('sequence_no'), 
                'update_uid' => $this->session->userdata('user_id'),
                'update_date' => date("Y-m-d H:i:s"),  
            );
            $this->equipment->update(array('id' => $get_id), $data); 
            $response = array("status" => "ok", "heading" => "Update", "message" => "Data Update Successfully.");
        }
        else
        {
            $data = array(
                'tag_name' => ucwords(strtolower($this->input->post('tag_name'))),  
                'title' => ucwords(strtolower($this->input->post('title'))),  
                'description' => $this->input->post('description'), 
                'sequence_no' => $this->input->post('sequence_no'), 
                'add_uid' => $this->session->userdata('user_id'),
                'add_date' => date("Y-m-d H:i:s"),
                'date' => date("Y-m-d"),
                'time' => date("H:i:s"), 
            );
            $insert = $this->equipment->save($data);  

            $response = array("status" => "ok", "heading" => "Add", "message" => "Data Add Successfully.");
        }
         
        echo json_encode($response);
        die;        
    }

    public function list()
    { 
        $list = $this->equipment->get_datatables();
        $data = array();
        $no = $_POST['start'] + 1;
        foreach ($list as $equipment) {
            $row = array();
            $row[] = $no++; 
            $row[] = $equipment->tag_name;
            $row[] = $equipment->title;
            $row[] = substr($equipment->description, 0, 100) . '...';
            $row[] = $equipment->sequence_no; 
            $row[] = date("d-m-Y g:i A", strtotime($equipment->add_date));
            $url = base_url();  
            if($equipment->status == '1')
                $row[] = '<a class="label orange-bg active-btn" href="javascript:void(0)" title="Active" onclick="deactive('."'".$equipment->id."'".')"><span class="badge badge-success">Active</span></a>';   
            else
                $row[] = '<a class="label red-bg deactive-btn" href="javascript:void(0)" title="Deactive" onclick="active('."'".$equipment->id."'".')"><span class="badge badge-danger">Deactive</span></a>';

            $row[] = '<a type="button" href="javascript:void(0);" onclick="edit_data('."'".$equipment->id."'".')" class="edit_btn btn btn-sm btn-icon" title="Edit Record"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="eva eva-edit-2-outline"><g data-name="Layer 2"><g data-name="edit-2"><rect width="24" height="24" opacity="0"></rect><path d="M19 20H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2z"></path><path d="M5 18h.09l4.17-.38a2 2 0 0 0 1.21-.57l9-9a1.92 1.92 0 0 0-.07-2.71L16.66 2.6A2 2 0 0 0 14 2.53l-9 9a2 2 0 0 0-.57 1.21L4 16.91a1 1 0 0 0 .29.8A1 1 0 0 0 5 18zM15.27 4L18 6.73l-2 1.95L13.32 6zm-8.9 8.91L12 7.32l2.7 2.7-5.6 5.6-3 .28z"></path></g></g></svg></a>
                <a type="button" class="delete_btn btn btn-sm btn-icon" href="javascript:" title="Delete Record" data-id="'.$equipment->id.'"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="eva eva-trash-2-outline"><g data-name="Layer 2"><g data-name="trash-2"><rect width="24" height="24" opacity="0"></rect><path d="M21 6h-5V4.33A2.42 2.42 0 0 0 13.5 2h-3A2.42 2.42 0 0 0 8 4.33V6H3a1 1 0 0 0 0 2h1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8h1a1 1 0 0 0 0-2zM10 4.33c0-.16.21-.33.5-.33h3c.29 0 .5.17.5.33V6h-4zM18 19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V8h12z"></path><path d="M9 17a1 1 0 0 0 1-1v-4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1z"></path><path d="M15 17a1 1 0 0 0 1-1v-4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1z"></path></g></g></svg></a>';
            $data[] = $row;
        }
        $output = array(
                        "draw" => $_POST['draw'],
                        "recordsTotal" => $this->equipment->count_all(),
                        "recordsFiltered" => $this->equipment->count_filtered(),
                        "data" => $data,
                ); 
        echo json_encode($output);
    }

    public function edit($id)
    {
        $data['s_data'] = $this->equipment->get_by_id($id);
        $data['id'] =  $data['s_data']->id;
        $data['tag_name'] =  $data['s_data']->tag_name;
        $data['title'] =  $data['s_data']->title;
        $data['description'] =  $data['s_data']->description;         
        $data['sequence_no'] =  $data['s_data']->sequence_no;         
        echo json_encode($data); 
    }

    public function active($id)
    {
        $data = array();
        $sql = "update ". TBL_EQUIPMENT ." set status='1' where id ='".$id."'";       
        $res = $this->db->query($sql);
        $data[] = "sucess";
        die(json_encode($data));
    }

    public function deactive($id)
    {
        $data = array();
        $sql = "update ". TBL_EQUIPMENT ." set status='0' where id ='".$id."'";       
        $res = $this->db->query($sql);
        $data[] = "sucess";
        die(json_encode($data));
    }

    public function delete($id)
    {
        $get_id = $id; 
        $sql_query = $this->db->query("select id, publish from ". TBL_EQUIPMENT ." where id='$get_id' and publish='1'")->row(); 
        if (isset($sql_query))
        {   
            $response = array("status" => "ok", "heading" => "Deleted", "message" => "Record Delete Successfully.", "tbc_name" => "");
            $this->equipment->delete_by_id($get_id);  
        }
        else
        {
            $response = array("status" => "not", "heading" => "Error", "message" => "Record not found.", "tbc_name" => "");
        }
        echo json_encode($response);  
        die;
    }
 
    public function api_equipment_list()
    {
        header("Access-Control-Allow-Origin: *");
        header("Content-Type: application/json");

        $query = $this->db
            ->where('status', '1')
            ->order_by('sequence_no', 'ASC')
            ->get(TBL_EQUIPMENT);

        $data = [];
        foreach ($query->result() as $row) {
            $data[] = [
                "id" => $row->id,
                "tag_name" => $row->tag_name,
                "title" => $row->title,
                "description" => $row->description,
            ];
        }

        echo json_encode([
            "status" => "success",
            "data" => $data
        ]);
        exit;
    }

    public function get_equipment_dropdown()
    {
        $query = $this->db
            ->select('id, tag_name')
            ->where('status', '1')
            ->where('publish', '1')
            ->order_by('tag_name', 'ASC')
            ->get(TBL_EQUIPMENT);

        $data = [];
        foreach ($query->result() as $row) {
            $data[] = [
                "id" => $row->id,
                "tag_name" => $row->tag_name,
            ];
        }

        echo json_encode($data);
        exit;
    }

}