$(document).ready(function() {
    $("#datatable").DataTable(); // Initialize first table
    $("#datatable1").DataTable(); // Initialize second table
    $("#datatable2").DataTable(); // Initialize third table

    $("#datatable-buttons").DataTable({
        lengthChange: false,
        buttons: ["copy", "excel", "pdf", "colvis"]
    }).buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)");

    $(".dataTables_length select").addClass("form-select form-select-sm");
});
