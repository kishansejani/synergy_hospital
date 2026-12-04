$(".alert-dismissible").fadeOut(0);
var table;

$(document).ready(function () {
    table = $('#datatable-fixedheader').DataTable({
        processing: true,
        serverSide: true,
        ordering: true,
        autoWidth: false,
        pageLength: 10,
        order: [],
        ajax: {
            url: BASEURL + 'get_an_estimate/ajax_list',
            type: 'POST'
        },
        columnDefs: [
            { targets: [0, 4, 5, 6, 7, 8, 9, 10], orderable: false }
        ]
    });
});

function reload_table() {
    table.ajax.reload(null, false);
}

function category_active(id) {
    $.ajax({
        type: "POST",
        url: BASEURL + 'get_an_estimate/category_active/' + id,
        data: "id=" + id,
        dataType: "json",
        success: function (data) {
            if (data == 'sucess') {
                reload_table();
            } else {
                Swal.fire({ title: 'Error', text: 'Status Update Failed', icon: 'error' });
            }
        }
    });
}

function category_deactive(id) {
    $.ajax({
        type: "POST",
        url: BASEURL + 'get_an_estimate/category_deactive/' + id,
        data: "id=" + id,
        dataType: "json",
        success: function (data) {
            if (data == 'sucess') {
                reload_table();
            } else {
                Swal.fire({ title: 'Error', text: 'Status Update Failed', icon: 'error' });
            }
        }
    });
}

$(document).on('click', '.delete_btn', function () {
    var id = $(this).data('id');
    
    swalConfirm('Are you sure?', "You won't be able to revert this!", 'Yes, delete it!', function () {
        $.ajax({
            type: 'POST',
            url: BASEURL + 'get_an_estimate/ajax_delete/' + id,
            data: { id: id },
            dataType: 'json',
            beforeSend: function () {
                $('.dataTables_processing').css('visibility', 'visible');
            },
            success: function (returnData) {
                if (returnData.status == 'ok') {
                    Swal.fire({ title: 'Deleted!', text: 'Record has been deleted.', icon: 'success' });
                    reload_table();
                } else {
                    Swal.fire({ title: 'Error', text: 'Error! Something went wrong.', icon: 'error' });
                    reload_table();
                }
            },
            error: function (xhr, textStatus, errorThrown) {
                Swal.fire({ title: 'Error', text: 'Error occurred while deleting', icon: 'error' });
            },
            complete: function () {
                $('.dataTables_processing').css('visibility', 'hidden');
            }
        });
    });
});

// SweetAlert confirmation (same look as the other modules) - replaces the plain browser popup
function swalConfirm(title, text, confirmText, onConfirm) {
    Swal.mixin({
        customClass: { confirmButton: "btn btn-success mx-1", cancelButton: "btn btn-danger mx-1" },
        buttonsStyling: false
    }).fire({
        title: title,
        text: text,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#34c38f",
        cancelButtonColor: "#f03b3b",
        confirmButtonText: confirmText,
        cancelButtonText: "No, cancel!"
    }).then(function (r) {
        if (r.value || r.isConfirmed) { onConfirm(); }
    });
}
