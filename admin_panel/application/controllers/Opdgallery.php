<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Opdgallery extends CI_Controller 
{
    public function __construct() 
    {
        parent::__construct();   
        $this->load->library('session');
        $allowed_methods = ['api_opd_images', 'api_opd_categories'];
        if (!in_array($this->router->fetch_method(), $allowed_methods) && $this->session->userdata('validated') != true)
        {
            redirect('login');
        }     
        $this->load->helper('url');
        $this->load->model('Opd_Image_Gallery_Model');
    }

    public function index() 
    {
        $data["extra_js"] = array("opdgallery");
        $data['controller'] = base_url('opdgallery');
        $data['page_title'] = "Manage OPD Gallery | CMS";
        $data['page_heading'] = "Manage OPD Gallery";
        $data['main_content'] = 'opdgallery';
        $this->load->view('main_content', $data); 
    }

    public function submit()
    {
        date_default_timezone_set('Asia/Calcutta'); 
        $get_id = $this->input->post('id'); 
        
        $this->load->library('upload');
        $photo = "";      
         
        if(!empty($_FILES['file']['name']))
        {
            $this->upload->initialize($this->set_upload_options()); 
            if($this->upload->do_upload('file'))
            { 
                $photo_Data = $this->upload->data(); 
                $photo = $photo_Data['file_name'];
            }
            else
            { 
                $error = $this->upload->display_errors();
                $response = array("status" => "error", "heading" => "Upload Error", "message" => $error);
                echo json_encode($response);
                die;
            }
        }
        
        $get_old_doc = $this->input->post('get_old_doc'); 
     
        if(!empty($photo) && empty($get_id)) {
            $doc_path = $photo;
        } 
        else if(empty($photo) && $get_id > 0) { 
            $doc_path = $get_old_doc;
        }
        else if(!empty($photo) && $get_id > 0) {
            if(!empty($get_old_doc) && file_exists(OPD_GALLERY_PATH."/".$get_old_doc)) {
                unlink(OPD_GALLERY_PATH."/".$get_old_doc);
            }
            $doc_path = $photo;
        } else {
            $doc_path = $photo;
        }

        if($get_id > 0) { 
            $data = array(
                'name'        => ucwords(strtolower($this->input->post('name'))),  
                'sequence_no' => $this->input->post('sequence_no')
            );
            if(!empty($doc_path)) {
                $data['image'] = $doc_path;
            }
            $this->Opd_Image_Gallery_Model->update(array('id' => $get_id), $data); 
            $response = array("status" => "ok", "heading" => "Updated", "message" => "Data Updated Successfully.");
        }
        else {
            $data = array(
                'name'        => ucwords(strtolower($this->input->post('name'))),
                'sequence_no' => $this->input->post('sequence_no'),
                'image'       => $doc_path,
                'status'      => '1',
                'publish'     => '1',
                'add_date'    => date("Y-m-d H:i:s"),
                'date'        => date("Y-m-d"),
                'time'        => date("H:i:s"),
            );
            $this->Opd_Image_Gallery_Model->save($data);
            $response = array("status" => "ok", "heading" => "Added", "message" => "Data Added Successfully.");
        }
         
        echo json_encode($response);
        die;        
    }

    private function set_upload_options()
    {   
        $config = array();
        $config['upload_path']   = OPD_GALLERY_PATH; 
        $config['allowed_types'] = 'jpeg|jpg|png';
        $config['max_size']      = '1024';  
        $config['encrypt_name']  = TRUE; 
        return $config;
    }

    public function list()
    { 
        $list = $this->Opd_Image_Gallery_Model->get_datatables();
        $data = array();
        $no = $_POST['start'] + 1;
        foreach ($list as $gallery) {
            $row = array();
            $row[] = $no++; 
            $row[] = $gallery->name;
            $row[] = $gallery->sequence_no; 

            if(!empty($gallery->image) && file_exists(OPD_GALLERY_PATH . "/" . $gallery->image)) {
                $img_url = base_url('../assets/images/opdgallery/' . $gallery->image);
                $row[] = "<img src='".$img_url."' style='width:auto; height:50px;' />";
            } else {
                $row[] = "<span class='text-muted'>No Image</span>";
            }

            $row[] = date("d-m-Y g:i A", strtotime($gallery->add_date));
            
            $row[] = $gallery->status == '1' 
                ? '<a class="label orange-bg active-btn" href="javascript:void(0)" onclick="deactive('."'".$gallery->id."'".')"><span class="badge badge-success">Active</span></a>'
                : '<a class="label red-bg deactive-btn" href="javascript:void(0)" onclick="active('."'".$gallery->id."'".')"><span class="badge badge-danger">Deactive</span></a>';

            $row[] = '<a href="javascript:void(0);" onclick="edit_data('."'".$gallery->id."'".')" class="edit_btn btn btn-sm btn-icon" title="Edit"><svg>...</svg></a>
                      <a class="delete_btn btn btn-sm btn-icon" href="javascript:" data-id="'.$gallery->id.'" title="Delete"><svg>...</svg></a>';
            
            $data[] = $row;
        }
        echo json_encode([
            "draw" => $_POST['draw'],
            "recordsTotal" => $this->Opd_Image_Gallery_Model->count_all(),
            "recordsFiltered" => $this->Opd_Image_Gallery_Model->count_filtered(),
            "data" => $data,
        ]);
    }

    public function edit($id)
    {
        $row = $this->Opd_Image_Gallery_Model->get_by_id($id);
        $data = array(
            'id'          => $row->id,
            'name'        => $row->name,
            'image'       => $row->image,
            'sequence_no' => $row->sequence_no
        );
        echo json_encode($data);
    }

    public function active($id)
    {
        $this->Opd_Image_Gallery_Model->update(['id' => $id], ['status' => '1']);
        echo json_encode(["success"]);
    }

    public function deactive($id)
    {
        $this->Opd_Image_Gallery_Model->update(['id' => $id], ['status' => '0']);
        echo json_encode(["success"]);
    }

    public function delete($id)
    {
        $row = $this->Opd_Image_Gallery_Model->get_by_id($id); 
        if($row && !empty($row->image) && file_exists(OPD_GALLERY_PATH . "/" . $row->image)) {
            unlink(OPD_GALLERY_PATH . "/" . $row->image);
        }
        $this->Opd_Image_Gallery_Model->delete_by_id($id);
        echo json_encode(["status" => "ok", "heading" => "Deleted", "message" => "Record Deleted Successfully."]);
    }

    // API endpoint for OPD gallery images
    public function api_opd_images()
    {
        header("Access-Control-Allow-Origin: *");
        header("Content-Type: application/json");

        $query = $this->db
            ->select('*')
            ->from(TBL_OPD_IMG_GALLERY)
            ->where('status', '1')
            ->where('publish', '1')
            ->order_by('sequence_no', 'ASC')
            ->get();

        $data = [];
        foreach($query->result() as $row) {
            $data[] = [
                "id"          => $row->id,
                "name"        => $row->name,
                "image_url"   => base_url("../assets/images/opdgallery/" . $row->image),
                "sequence_no" => $row->sequence_no
            ];
        }

        echo json_encode(["status" => "success", "data" => $data]);
        exit;
    }

    // API endpoint for OPD gallery categories (only returning unique category names if any)
    public function api_opd_categories()
    {
        header("Access-Control-Allow-Origin: *");
        header("Content-Type: application/json");

        $query = $this->db
            ->select('DISTINCT(name)')
            ->from(TBL_OPD_IMG_GALLERY)
            ->where('status', '1')
            ->where('publish', '1')
            ->get();

        $data = [];
        foreach($query->result() as $row) {
            $data[] = ["name" => $row->name];
        }

        echo json_encode(["status" => "success", "data" => $data]);
        exit;
    }
}
