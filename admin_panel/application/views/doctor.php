<div class="row">
    <div class="col-12">
        <div class="card">
            <div class="card-body"> 
                <style type="text/css">     
                    #datatable-fixedheader thead tr th:nth-child(1), #datatable-fixedheader tbody tr td:nth-child(1) {width: 5% !important; text-align: center;}
                    #datatable-fixedheader tbody tr td:nth-child(2) {
                        max-width: 250px;
                        width: 250px;
                        white-space: normal;
                        overflow: visible;
                        text-overflow: clip;
                    }                 
                    #datatable-fixedheader tbody tr td:nth-child(3) {
                        max-width: 200px;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }                 
                    #datatable-fixedheader tbody tr td:nth-child(4) {
                        max-width: 200px;
                        width: 200px;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        text-align: left;
                    }   
                    #datatable-fixedheader thead tr th:nth-child(4) {
                        text-align: left !important;
                        padding-right: 25px !important;
                        position: relative;
                    }

                    #datatable-fixedheader tbody tr td:nth-child(5) {
                        max-width: 200px;
                        width: 200px;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    #datatable-fixedheader thead tr th:nth-child(6), #datatable-fixedheader tbody tr td:nth-child(6) {width: 8% !important; text-align: left;}
                    #datatable-fixedheader thead tr th:nth-child(7), #datatable-fixedheader tbody tr td:nth-child(7) {width: 8% !important; text-align: center;}
                    #datatable-fixedheader thead tr th:nth-child(8), #datatable-fixedheader tbody tr td:nth-child(8) {width: 10% !important; text-align: center;}
                    #datatable-fixedheader thead tr th:nth-child(9), #datatable-fixedheader tbody tr td:nth-child(9) {width: 8% !important; text-align: center;}
                    #datatable-fixedheader thead tr th:last-child, #datatable-fixedheader tbody tr td:last-child {width: 10% !important; text-align: center;}
                    
                    .specialty-badge {
                        display: inline-block;
                       
                        font-weight: 500;
                    }
                </style>
                <table id="datatable-fixedheader" class="table table-hover table-bordered dt-responsive nowrap">
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Specialities</th>
                            <th>Doctor Name</th> 
                            <th>Sequence</th>
                            <th>Image</th>  
                            <th>Date & Time</th> 
                            <th>Status</th>
                            <th>Appointment Availability</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody> 
                    </tbody>
                </table>
                <div class="modal fade modal1" id="#modal1" tabindex="-1">
                    <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title">Add Doctors</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <form class="custom-validation" action="#" id="form" enctype="multipart/form-data" accept-charset='utf-8' autocomplete="off">
                                    <input type="hidden" name="id" id="id">
                                    <input type="hidden" name="get_old_doc" id="get_old_doc">
                                    
                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label" for="doc_cat_id">
                                                    Specialities <span class="text-danger">*</span>
                                                </label>
                                                <select name="doc_cat_id[]" id="doc_cat_id" class="form-control" multiple required>
                                                </select>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label" for="doc_cat_sub">
                                                     Title <span class="text-danger"></span>
                                                </label>
                                                <input type="text" name="doc_cat_sub" id="doc_cat_sub" class="form-control" required>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label" for="doc_name">
                                                   Doctor Name <span class="text-danger"></span>
                                                </label>
                                                <input type="text" name="doc_name" id="doc_name" class="form-control" required>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label" for="qualification">
                                                    Qualification <span class="text-danger"></span>
                                                </label>
                                                <input type="text" name="qualification" id="qualification" class="form-control" required>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label" for="contact_no">
                                                    Contact Number
                                                </label>
                                                <input type="text" name="contact_no" id="contact_no" class="form-control">
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label" for="email">
                                                   Email
                                                </label>
                                                <input type="email" name="email" id="email" class="form-control">
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label" for="sequence_no">
                                                    Sequence No. <span class="text-danger"></span>
                                                </label>
                                                <input type="number" name="sequence_no" id="sequence_no" class="form-control" required>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label" for="description">
                                            Description
                                        </label>
                                        <textarea name="description" id="description" class="form-control ckeditor-textarea"></textarea>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label" for="special_interest">
                                           Special Interest
                                        </label>
                                        <textarea name="special_interest" id="special_interest" class="form-control ckeditor-textarea"></textarea>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label" for="consulting_days1">
                                                     OPD Schedule 1
                                                </label>
                                                <input type="text" name="consulting_days1" id="consulting_days1" class="form-control">
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label" for="consulting_days2">
                                                    OPD Schedule 2
                                                </label>
                                                <input type="text" name="consulting_days2" id="consulting_days2" class="form-control">
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label" for="is_available">Available for appointments?</label>
                                                <select name="is_available" id="is_available" class="form-control">
                                                    <option value="1">Available - show in appointment form</option>
                                                    <option value="0">Not available - hide from appointment form</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="row">
                                        <div class="col-md-6"><div class="mb-3"><label class="form-label" for="facebook_url">Facebook URL</label><input type="url" name="facebook_url" id="facebook_url" class="form-control" placeholder="https://www.facebook.com/..."></div></div>
                                        <div class="col-md-6"><div class="mb-3"><label class="form-label" for="instagram_url">Instagram URL</label><input type="url" name="instagram_url" id="instagram_url" class="form-control" placeholder="https://www.instagram.com/..."></div></div>
                                        <div class="col-md-6"><div class="mb-3"><label class="form-label" for="twitter_url">Twitter / X URL</label><input type="url" name="twitter_url" id="twitter_url" class="form-control" placeholder="https://x.com/..."></div></div>
                                        <div class="col-md-6"><div class="mb-3"><label class="form-label" for="linkedin_url">LinkedIn URL</label><input type="url" name="linkedin_url" id="linkedin_url" class="form-control" placeholder="https://www.linkedin.com/in/..."></div></div>
                                    </div>

                                    <div class="mb-3">  
                                        <label class="form-label">Doctor Image</label>
                                        <div class="dropzone mt-5">
                                            <div class="fallback">
                                                <input name="photo[]" id="photo" type="file" data-parsley-filemaxsize="2048">
                                            </div>
                                            <div class="dz-message needsclick">
                                                <div class="mb-3">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" class="eva eva-cloud-upload"><g data-name="Layer 2"><g data-name="cloud-upload"><path d="M21.9 12c0-.11-.06-.22-.09-.33a4.17 4.17 0 0 0-.18-.57c-.05-.12-.12-.24-.18-.37s-.15-.3-.24-.44S21 10.08 21 10s-.2-.25-.31-.37-.21-.2-.32-.3L20 9l-.36-.24a3.68 3.68 0 0 0-.44-.23l-.39-.18a4.13 4.13 0 0 0-.5-.15 3 3 0 0 0-.41-.09L17.67 8A6 6 0 0 0 6.33 8l-.18.05a3 3 0 0 0-.41.09 4.13 4.13 0 0 0-.5.15l-.39.18a3.68 3.68 0 0 0-.44.23l-.36.3-.37.31c-.11.1-.22.19-.32.3s-.21.25-.31.37-.18.23-.26.36-.16.29-.24.44-.13.25-.18.37a4.17 4.17 0 0 0-.18.57c0 .11-.07.22-.09.33A5.23 5.23 0 0 0 2 13a5.5 5.5 0 0 0 .09.91c0 .1.05.19.07.29a5.58 5.58 0 0 0 .18.58l.12.29a5 5 0 0 0 .3.56l.14.22a.56.56 0 0 0 .05.08L3 16a5 5 0 0 0 4 2h3v-1.37a2 2 0 0 1-1 .27 2.05 2.05 0 0 1-1.44-.61 2 2 0 0 1 .05-2.83l3-2.9A2 2 0 0 1 12 10a2 2 0 0 1 1.41.59l3 3a2 2 0 0 1 0 2.82A2 2 0 0 1 15 17a1.92 1.92 0 0 1-1-.27V18h3a5 5 0 0 0 4-2l.05-.05a.56.56 0 0 0 .05-.08l.14-.22a5 5 0 0 0 .3-.56l.12-.29a5.58 5.58 0 0 0 .18-.58c0-.1.05-.19.07-.29A5.5 5.5 0 0 0 22 13a5.23 5.23 0 0 0-.1-1z"></path><path d="M12.71 11.29a1 1 0 0 0-1.4 0l-3 2.9a1 1 0 1 0 1.38 1.44L11 14.36V20a1 1 0 0 0 2 0v-5.59l1.29 1.3a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42z"></path></g></g></svg>
                                                </div>
                                                <h5>Drag & Drop Your Image or Browse.</h5>
                                                <h5>.jpg, .jpeg, .png only (Width : 420px, Height : 550px, Max: 2MB)</h5>
                                                   
                                            </div>
                                        </div>
                                        <ul class="list-unstyled mb-0" id="dropzone-preview">
                                            <li class="mt-2" id="dropzone-preview-list">
                                                <div class="border rounded">
                                                    <div class="d-flex p-2">
                                                        <div class="flex-shrink-0 me-3">
                                                            <div class="avatar-sm bg-light rounded">
                                                                <img data-dz-thumbnail class="img-fluid rounded d-block dropzone-dy-image" src="" />
                                                            </div>
                                                        </div>
                                                        <div class="flex-grow-1">
                                                            <div class="pt-1">
                                                                <h5 class="fs-14 mb-1" data-dz-name>&nbsp;</h5>
                                                                <p class="fs-13 text-muted mb-0" data-dz-size></p>
                                                                <strong class="error text-danger" data-dz-errormessage></strong>
                                                            </div>
                                                        </div>
                                                        <div class="flex-shrink-0 ms-3">
                                                            <button data-dz-remove class="btn btn-sm btn-danger">Delete</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>  
                                        <ul class="list-unstyled mb-0" id="img_preview">
                                            <li class="mt-2">
                                                <div class="border rounded">
                                                    <div class="d-flex p-2">
                                                        <div class="flex-shrink-0 me-3">
                                                            <div class="avatar-sm bg-light rounded">
                                                                <img data-dz-thumbnail id="preview_img_tag" class="img-fluid rounded d-block dropzone-dy-image" src="" />
                                                            </div>
                                                        </div>
                                                        <div class="flex-grow-1">
                                                            <div class="pt-1">
                                                                <h5 class="fs-14 mb-1 img_name_get"></h5>
                                                            </div>
                                                        </div> 
                                                    </div>
                                                </div>
                                            </li>
                                        </ul> 
                                    </div>

                                    <hr>
                                    
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-danger waves-effect" data-bs-dismiss="modal">
                                             Cancel
                                        </button>
                                        <button type="submit" id="submit" class="btn btn-primary waves-effect waves-light">
                                            <i class="mdi mdi-check me-1"></i>Submit
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>  
</div>

<!-- Add Select2 CSS and JS -->
<link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />
<script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
<script src="https://cdn.ckeditor.com/4.22.1/standard/ckeditor.js"></script>

<?php $this->load->view('includes/footer'); ?>
</body>
</html>