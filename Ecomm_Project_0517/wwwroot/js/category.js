var dataTable;

$(document).ready(function () {
    loadDataTable();
});

function loadDataTable() {

    dataTable = $('#tblData').DataTable({

        "ajax": {
            "url": "/Admin/Category/GetAll"
        },

        "columns": [

            { "data": "name", "width": "70%" },

            {
                "data": "id",
                "render": function (data) {

                    return `
                        <div class="text-center">

                            <a href="/Admin/Category/Upsert/${data}" class="btn btn-info">
                                <i class="fas fa-edit"></i>
                            </a>

                            <a class="btn btn-danger" onclick="Delete('/Admin/Category/Delete/${data}')">
                                <i class="fas fa-trash-alt"></i>
                            </a>

                        </div>
                    `;
                }
            }
        ],
        "pageLength": 2,
        "lengthMenu": [2, 4, 6, 8, 10]
    });
}

function Delete(url) {

    Swal.fire({
        title: "Are you sure you want to delete?",
        text: "You will not be able to restore the data!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    })

        .then((result) => {

            if (result.isConfirmed) {

                $.ajax({

                    url: url,
                    type: 'DELETE',

                    success: function (data) {

                        if (data.success) {

                            toastr.success(data.message);
                            dataTable.ajax.reload();

                        } else {

                            toastr.error(data.message);

                        }
                    }

                });

            }

        });

}