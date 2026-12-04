$(".alert-dismissible").fadeOut(0);
var table;
var descriptionEditor; // CKEditor instance

$(document).ready(function () 
{
    table = $('#datatable-fixedheader').DataTable({
        retrieve: true,
        columnDefs: [],
        "processing": true,
        "serverSide": true,
        "lengthChange": true,
        "ordering": true,
        'autoWidth': false,
        "pagingType": "full_numbers",
        "iDisplayLength": 10,
        "lengthMenu": [
            [10, 25, 50, -1],
            [10, 25, 50, "All"]
        ],
        "order": [],  
        "ajax": {
            "url": BASEURL + 'helthpackage-list',
            "type": "POST"
        },
        
        "columnDefs": [{
            "targets": [0, 3, 6], 
            "orderable": false,        
        },  
        ],

        "fnInitComplete": function () 
        { 
            $(".dt-container .dt-search").append('<button type="button" id="cb-add" class="btn btn-secondary waves-effect waves-light" data-bs-toggle="modal" data-bs-target=".modal1" onclick="add_data()">+ Add New</button>');
        },

    });
});

// Initialize CKEditor
function initializeCKEditor() {
    if (descriptionEditor) {
        descriptionEditor.destroy();
    }
    
    descriptionEditor = CKEDITOR.replace('description', {
        height: 200,
        versionCheck: false,
        toolbar: [
            { name: 'basicstyles', items: ['Bold', 'Italic', 'Underline', 'Strike'] },
            { name: 'paragraph', items: ['NumberedList', 'BulletedList', '-', 'Outdent', 'Indent'] },
            { name: 'links', items: ['Link', 'Unlink'] },
            { name: 'styles', items: ['Format', 'Font', 'FontSize'] },
            { name: 'colors', items: ['TextColor', 'BGColor'] },
            { name: 'tools', items: ['Maximize'] },
            { name: 'editing', items: ['Source'] }
        ],
        removePlugins: 'elementspath',
        resize_enabled: false
    });
}

function reload_table() 
{
    table.ajax.reload(null,false);  
}

$('.modal1').on('shown.bs.modal', function () {
    $('[name="title"]').focus();
    // Initialize CKEditor when modal is shown
    setTimeout(function() {
        initializeCKEditor();
    }, 100);
});

$('.modal1').on('hidden.bs.modal', function () {
    // Destroy CKEditor when modal is hidden
    if (descriptionEditor) {
        descriptionEditor.destroy();
        descriptionEditor = null;
    }
});

var save_method;
function add_data() 
{
    save_method = 'add';
    $('#id').val(''); 
    $('#get_old_doc').val('');     
    $("#img_preview").hide();
    $("#preview_img_tag").hide();
    $("#dropzone-preview li").remove();
    $(".dropzone").removeClass("dropzone_required"); 
    $('#form').parsley().reset();
    $('#form')[0].reset();
    
    // Clear CKEditor content
    if (descriptionEditor) {
        descriptionEditor.setData('');
    }
    
    $(".modal-title").html('Add health package');
    $('#submit').attr('disabled', false);    
    $("#submit").html('Save');
    
    // Reinitialize CKEditor
    setTimeout(function() {
        initializeCKEditor();
    }, 100);
}

function edit_data(id) 
{
    save_method = 'update';
    $("#dropzone-preview li").remove();
    $(".dropzone").removeClass("dropzone_required");
    $('#form').parsley().reset();
    $('#form')[0].reset();
    $(".modal-title").html('Edit health package');
    $("#submit").html('Update');
    $('#submit').attr('disabled', false);
    $('.modal1').modal('show');    

    $.ajax({
        url: BASEURL + 'helthpackage/edit/' + id,
        type: "GET",
        dataType: "JSON",
        success: function (data) {
            $('[name="id"]').val(data.id);
            $('[name="title"]').val(data.title); 
            $('[name="get_old_doc"]').val(data.image); 
            $('.img_name_get').html(data.image); 
            $('[name="price"]').val(data.price);
            
            // Set CKEditor data
            setTimeout(function() {
                if (descriptionEditor) {
                    descriptionEditor.setData(data.description || '');
                }
            }, 500);

            if (data.image != "") 
            {
                $("#img_preview").show();
                $("#preview_img_tag").attr("src", BASEURL + '../assets/images/package/' + data.image).show();
            }
            else 
            {
                $("#img_preview").hide();
                $("#preview_img_tag").hide();
            }

            $("#btnSave").html('Update');
            $('#modal').modal('show');
        },
        error: function (jqXHR, textStatus, errorThrown) {
            alert('Error! Get data from database.');
        }
    });
} 

function deactive(id) 
{
    $.ajax({
        type: "POST",
        url: BASEURL + 'helthpackage/deactive/' + id,
        data: "id=" + id,
        dataType: "json",
        success: function (data) {
            if (data == 'sucess') {
                reload_table();
            } else {
                alert('Status Update Fail');
            }
        }
    });
}

function active(id) 
{
    $.ajax({
        type: "POST",
        url: BASEURL + 'helthpackage/active/' + id,
        data: "id=" + id,
        dataType: "json",
        success: function (data) {
            if (data == 'sucess') {
                reload_table();
            } else {
                alert('Status Update Fail');
            }
        }
    });
}
 

$(document).on("click", ".delete_btn", function (event) {
var id = $(this).attr('data-id');  
var t = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success mx-1",
            denyButton: "btn btn-secondary mx-1",
            cancelButton: "btn btn-danger mx-1"
        },
        buttonsStyling: !1
    }),
    e = Swal.mixin({
        toast: !0,
        position: "top-end",
        showConfirmButton: !1,
        timer: 3e3,
        timerProgressBar: !0,
        didOpen: function(t) {
            t.addEventListener("mouseenter", Swal.stopTimer), t.addEventListener("mouseleave", Swal.resumeTimer)
        }
    });
     t.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: !0,
        confirmButtonColor: "#34c38f",
        cancelButtonColor: "#f03b3b",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!"
    }).then(
    function (t) {
        if (t.value) {
            var $url = BASEURL + 'helthpackage/delete/' + id;
            $.ajax({
                type: 'POST',
                url: $url,
                async: false,
                data: {
                    id: id
                },
                dataType: 'json',
                beforeSend: function () {
                    $('.dataTables_processing').css('visibility', 'visible');
                },
                success: function (returnData) {
                    if (returnData.status == 'ok') {
                        Swal.fire({
                            title: "Deleted!",
                            text: "Record has been deleted.",
                            icon: "success"
                        })
                        reload_table();
                    } else if (returnData.status == 'not') {
                        var tbc_name = returnData.tbc_name;
                        Swal.fire({
                            title: "Cancelled",
                            text: "Record can't delete, Because they are used in " + tbc_name + ".",
                            icon: "error"
                        })
                        reload_table();
                    }
                },
                complete: function () {
                    $('.dataTables_processing').css('visibility', 'hidden');
                }
            });
        } else {
            t.dismiss === Swal.DismissReason.cancel && Swal.fire({
                title: "Cancelled",
                text: "Congrates! Your data is safe.",
                icon: "error"
            })
        }
    })
}); 

$('#form').submit(function (e) 
{
    // Update CKEditor data before validation
    if (descriptionEditor) {
        descriptionEditor.updateElement();
    }
    
    if ($('#form').parsley().isValid()) 
    { 
        var get_id = $('#id').val();
        var get_old_doc = $('#get_old_doc').val();

        if ($("ul#dropzone-preview").has("li").length == 0 && get_id > 0 && get_old_doc != "") 
        {
            $(".dropzone").removeClass("dropzone_required");
            $('#submit').attr('disabled', true);
            e.preventDefault();
            $.ajax({
                url: BASEURL + 'helthpackage/submit',
                type: "POST",
                data: new FormData(this),
                processData: false,
                contentType: false,
                cache: false,
                async: false,
                dataType: "JSON",
                success: function (result) 
                {
                    if (result.status == 'ok') 
                    {
                        reload_table(); 
                        $('.modal1').modal('hide');
                        $('#id').val(''); 
                        $('#get_old_doc').val('');     
                        $('#form').parsley().reset();
                        $('#form')[0].reset();
                        
                        // Clear CKEditor
                        if (descriptionEditor) {
                            descriptionEditor.setData('');
                        }
                        
                        $('#submit').text('Save');
                        $('#submit').attr('disabled', false);
                        $(".alert-danger").hide();
                        $(".alert-success").show();
                        $(".alert-success-msg").html(result.message);                        
                        setTimeout(function () {
                            $(".alert-success").fadeOut(500);
                        }, 10000);
                    } 
                    else 
                    {
                        $('.modal1').modal('hide');
                        $('#id').val(''); 
                        $('#get_old_doc').val('');     
                        $('#form').parsley().reset();
                        $('#form')[0].reset();
                        
                        // Clear CKEditor
                        if (descriptionEditor) {
                            descriptionEditor.setData('');
                        }
                        
                        $('#submit').text('Save');
                        $('#submit').attr('disabled', false);
                        $(".alert-success").hide();
                        $(".alert-danger").show();
                        $(".alert-danger-msg").html(result.message);
                        setTimeout(function () {
                            $(".alert-danger").fadeOut(500);
                        }, 10000);
                    }
                }
            });
        } 
    }
});

Dropzone.autoDiscover = false; 

var previewTemplate, dropzone, dropzonePreviewNode = document.querySelector("#dropzone-preview-list"),    inputMultipleElements = (dropzonePreviewNode.id = "", dropzonePreviewNode && (previewTemplate = dropzonePreviewNode.parentNode.innerHTML, dropzonePreviewNode.parentNode.removeChild(dropzonePreviewNode), 
    dropzone = new Dropzone(".dropzone", {
    url: BASEURL + 'helthpackage/submit',
    method: "post",
    previewTemplate: previewTemplate,
    previewsContainer: "#dropzone-preview", 
    autoProcessQueue: false,
    acceptedFiles: ".jpeg,.jpg,.png",
    maxFilesize: 2, // MB
    paramName: "file",

    init: function () 
    {        
        var myDropzone = this;
        $('#form').submit(function (e) 
        {
            // Update CKEditor data before validation
            if (descriptionEditor) {
                descriptionEditor.updateElement();
            }
            
            $(".dropzone").addClass("dropzone_required");
            if ($('#form').parsley().isValid()) 
            {    
                e.preventDefault();
                var get_id = $('#id').val();
                if (($("ul#dropzone-preview").has("li").length > 0 && get_id == 0) || ($("ul#dropzone-preview").has("li").length == 0 && get_id > 0) || ($("ul#dropzone-preview").has("li").length > 0 && get_id > 0) )
                {
                    $(".dropzone").removeClass("dropzone_required");
                    $('#submit').attr('disabled', true);  
                    myDropzone.processQueue();           
                } 
                else 
                {
                    $('#submit').attr('disabled', false);  
                    $(".dropzone").addClass("dropzone_required");
                }
            }
        }); 
        this.on('sending', function(file, xhr, formData) 
        {
            var data = $('#form').serializeArray();
            $.each(data, function(key, el) {
                formData.append(el.name, el.value);
            });
        });
        this.on("success", function (file, response) 
        {
            let result = JSON.parse(response);
            if (result.status == 'ok') 
            {
                reload_table(); 
                $('.modal1').modal('hide');
                $('#id').val(''); 
                $('#get_old_doc').val('');     
                $('#form').parsley().reset();
                $('#form')[0].reset();
                
                // Clear CKEditor
                if (descriptionEditor) {
                    descriptionEditor.setData('');
                }
                
                $('#submit').text('Save');
                $('#submit').attr('disabled', false);
                $(".alert-danger").hide();
                $(".alert-success").show();
                $(".alert-success-msg").html(result.message);                
                setTimeout(function () {
                    $(".alert-success").fadeOut(500);
                }, 10000);
            }
            else 
            {
                $('.modal1').modal('hide');
                $('#id').val(''); 
                $('#get_old_doc').val('');     
                $('#form').parsley().reset();
                $('#form')[0].reset();
                
                // Clear CKEditor
                if (descriptionEditor) {
                    descriptionEditor.setData('');
                }
                
                $('#submit').text('Save');
                $('#submit').attr('disabled', false);
                $(".alert-success").hide();
                $(".alert-danger").show();
                $(".alert-danger-msg").html(result.message);
                setTimeout(function () {
                    $(".alert-danger").fadeOut(500);
                }, 10000);
            }
      });
    }
})) );