<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Career extends CI_Controller 
{
    public function __construct() 
    {
        parent::__construct();   
        $this->load->library('session'); 
        $allowed_methods = ['api_career_positions'];
        if (!in_array($this->router->fetch_method(), $allowed_methods) && $this->session->userdata('validated') != true)
        {
            redirect('login');
        } 
        $this->load->helper('url');
        $this->load->model('Career_Model');
        $this->load->model('Career_Model', 'category');
    }

public function api_career_positions()
{
    header("Access-Control-Allow-Origin: *");
    header("Content-Type: application/json");

    $query = $this->db
        ->where('status', '1')
        ->where('publish', '1')
        ->order_by('id', 'DESC')
        ->get(TBL_CAREER);

    $data = [];
    foreach ($query->result() as $row) {
        $data[] = [
            "id" => $row->id,
            "title" => $row->title,
            "department" => $row->department,
            "location" => $row->location,
            "experience" => $row->work_exp,
            "qualification" => $row->qualification,
            "description" => $row->description,
            "posted_date" => date("d-m-Y", strtotime($row->posted_date))
        ];
    }

    echo json_encode([
        "status" => "success",
        "data" => $data
    ]);
    exit;
}
    public function index() 
    {
        $this->load->helper('url');        
        $data["extra_js"] = array("career");
        $data['controller'] = base_url('career');
        $data['page_title'] = "Manage Career | CMS";
        $data['page_heading'] = "Manage Career";
        $data['main_content'] = 'career/list_view';
        $this->load->view('main_content', $data);
    }

     
    public function api_career_list()
    {
        header("Access-Control-Allow-Origin: *");
        header("Content-Type: application/json");

        $query = $this->db
            ->where('status', '1')
            ->where('publish', '1')
            ->order_by('id', 'DESC')
            ->get(TBL_CAREER);

        $data = [];
        foreach ($query->result() as $row) {
            $data[] = [
                "id" => $row->id,
                "title" => $row->title,
                "department" => $row->department,
                "location" => $row->location,
                "experience" => $row->work_exp,
                "qualification" => $row->qualification,
                "description" => $row->description
            ];
        }

        echo json_encode([
            "status" => "success",
            "data" => $data
        ]);
        exit;
    }

    public function submit()
    {
        date_default_timezone_set('Asia/Calcutta'); 
        $get_id = $this->input->post('id'); 

        if($get_id > 0)
        { 
            $data = array(
                'title' => $this->input->post('title'),  
                'department' => $this->input->post('department'),
                'location' => $this->input->post('location'),
                'work_exp' => $this->input->post('experience'),
                'qualification' => $this->input->post('qualification'),
                'description' => $this->input->post('description'),
                'posted_date' => date("Y-m-d", strtotime($this->input->post('posted_date'))),
                'update_uid' => $this->session->userdata('user_id'),
                'update_date' => date("Y-m-d H:i:s")
            );
            
            $this->category->update(array('id' => $get_id), $data); 
            $response = array("status" => "ok", "heading" => "Updated", "message" => "Data Updated Successfully.");
        }
        else
        {
            $data = array(
                'title' => $this->input->post('title'),  
                'department' => $this->input->post('department'),
                'location' => $this->input->post('location'),
                'work_exp' => $this->input->post('experience'),
                'qualification' => $this->input->post('qualification'),
                'description' => $this->input->post('description'),
                'posted_date' => date("Y-m-d", strtotime($this->input->post('posted_date'))),
                'add_uid' => $this->session->userdata('user_id'),
                'add_date' => date("Y-m-d H:i:s"),
                'date' => date("Y-m-d"),
                'time' => date("H:i:s")
            );
            $this->category->save($data);  
            $response = array("status" => "ok", "heading" => "Added", "message" => "Data Added Successfully.");
        }
         
        echo json_encode($response);
        die;        
    }

    public function ajax_list()
    {
        $list = $this->category->get_datatables();
        $data = array();
        $no = $_POST['start'] + 1;
        foreach ($list as $category) {
            $row = array();
            $row[] = $no++; 
            $row[] = $category->title;
            $row[] = $category->work_exp;  
            $row[] = date("d-m-Y g:i A", strtotime($category->add_date));
            
            if($category->status == '1')
                $row[] = '<a class="label orange-bg active-btn" href="javascript:void(0)" title="Active" onclick="deactive('."'".$category->id."'".')"><span class="badge badge-success">Active</span></a>';   
            else
                $row[] = '<a class="label red-bg deactive-btn" href="javascript:void(0)" title="Deactive" onclick="active('."'".$category->id."'".')"><span class="badge badge-danger">Deactive</span></a>';

$row[] = '<a type="button" href="javascript:void(0);" onclick="edit_data('."'".$category->id."'".')" class="edit_btn btn btn-sm btn-icon" title="Edit Record"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="eva eva-edit-2-outline"><g data-name="Layer 2"><g data-name="edit-2"><rect width="24" height="24" opacity="0"></rect><path d="M19 20H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2z"></path><path d="M5 18h.09l4.17-.38a2 2 0 0 0 1.21-.57l9-9a1.92 1.92 0 0 0-.07-2.71L16.66 2.6A2 2 0 0 0 14 2.53l-9 9a2 2 0 0 0-.57 1.21L4 16.91a1 1 0 0 0 .29.8A1 1 0 0 0 5 18zM15.27 4L18 6.73l-2 1.95L13.32 6zm-8.9 8.91L12 7.32l2.7 2.7-5.6 5.6-3 .28z"></path></g></g></svg></a>
                <a type="button" class="delete_btn btn btn-sm btn-icon" href="javascript:" title="Delete Record" data-id="'.$category->id.'"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="eva eva-trash-2-outline"><g data-name="Layer 2"><g data-name="trash-2"><rect width="24" height="24" opacity="0"></rect><path d="M21 6h-5V4.33A2.42 2.42 0 0 0 13.5 2h-3A2.42 2.42 0 0 0 8 4.33V6H3a1 1 0 0 0 0 2h1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8h1a1 1 0 0 0 0-2zM10 4.33c0-.16.21-.33.5-.33h3c.29 0 .5.17.5.33V6h-4zM18 19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V8h12z"></path><path d="M9 17a1 1 0 0 0 1-1v-4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1z"></path><path d="M15 17a1 1 0 0 0 1-1v-4a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1z"></path></g></g></svg></a>';
           
            $data[] = $row;
        }
        $output = array(
            "draw" => $_POST['draw'],
            "recordsTotal" => $this->category->count_all(),
            "recordsFiltered" => $this->category->count_filtered(),
            "data" => $data,
        ); 
        echo json_encode($output);
    }

    public function edit($id)
    {
        $row = $this->category->get_by_id($id);
        $data = array(
            'id' => $row->id,
            'title' => $row->title,
            'department' => $row->department,
            'location' => $row->location,
            'experience' => $row->work_exp,
            'qualification' => $row->qualification,
            'description' => $row->description,
            'posted_date' => date("d-m-Y", strtotime($row->posted_date))
        );
        echo json_encode($data);
    }

    public function active($id)
    {
        $sql = "UPDATE " . TBL_CAREER . " SET status='1' WHERE id ='".$id."'";       
        $this->db->query($sql);
        echo json_encode(["success"]);
    }

    public function deactive($id)
    {
        $sql = "UPDATE " . TBL_CAREER . " SET status='0' WHERE id ='".$id."'";       
        $this->db->query($sql);
        echo json_encode(["success"]);
    }

    public function delete($id)
    {
        $response = array("status" => "ok", "heading" => "Deleted", "message" => "Record Deleted Successfully.");
        $this->category->delete_by_id($id);  
        echo json_encode($response);  
    }
}
