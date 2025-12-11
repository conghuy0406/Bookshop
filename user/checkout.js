$(document).ready(function() {
    showHoaDon();

    $(".btn-DatHang").click(function(event) {
        event.preventDefault(); // Ngăn form reload lại trang

        // Lấy dữ liệu từ form
        const customerData = {
            sdt: $(".txtDT").val(),
            GioiTinh: $(".cbGT").val(),
            HoTen: $(".txtHoTenTT").val(),
            DiaChi: $(".txtDC").val(),
            username: String(localStorage.getItem("usernameBookShop")) 
        };
        
        console.log("Dữ liệu khách hàng gửi đi:", customerData);
        
        // Gửi dữ liệu đến PHP thông qua hàm `queryData_POST` đã có sẵn
        queryData_POST("Php/api_insert_khachhang.php", customerData, function(response) {
            console.log("Phản hồi từ server:", response);

            if (response.success === 1) {
                alert("Thêm khách hàng thành công!");
            } else if (response.success === 2) {
                alert("Khách hàng đã tồn tại trong hệ thống.");
            } else {
                alert(response.message || "Có lỗi xảy ra khi thêm khách hàng.");
            }
        });
    });
});

function showHoaDon() {
    var dataSend = {
        username: String(localStorage.getItem('usernameBookShop'))
    };
    queryData_POST("Php/api_get_TT.php", dataSend, function(res) {
        console.log(res);
        showHoaDoncheckout(res);
    });
}

function showHoaDoncheckout(res) { 
    var data = res.items;
    console.log(data); 

    var html = 
        '<div class="card-header bg-secondary border-0 ">'+
            '<h4 class="font-weight-semi-bold m-0">Tổng đơn hàng</h4>'+
        '</div>'+
        '<div class="card-body">'+
            '<h5 class="font-weight-medium mb-3">Sản phẩm</h5>';

    // Loop to display each product
    for (var item of data) {
        html += 
            '<div class="d-flex justify-content-between">'+
                '<p>' + item.TenS + '</p>'+
                '<p>' + item.SoLuong + '</p>'+
            '</div>'+
            '<hr class="mt-0">';
    }

    // Add footer with total price
    html += 
        '</div>'+
        '<div class="card-footer border-secondary bg-transparent">'+
            '<div class="d-flex justify-content-between mt-2">'+
                '<h5 class="font-weight-bold">Tổng cộng</h5>'+
                '<h5 class="font-weight-bold">' + formatCurrency(data[0].TongTienTatCa) + '</h5>'+
            '</div>'+
        '</div>';

    $(".checkout-HoaDon").html(html);
}

