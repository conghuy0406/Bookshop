$(document).ready(function() {
    showCart();
    showHoaDon();
});

function showCart() {
    var dataSend = {
        username: String(localStorage.getItem('usernameBookShop'))
    };
    queryData_POST("Php/api_get_HoaDon.php", dataSend, function(res) {
        console.log(res);
        showcartshop(res);
    });
}

function showcartshop(res) { 
    var data = res.items;
    console.log(data); 

    var html = ''; 

    for (var item in data) {
        var list = data[item];
        html += `
            <tr>
                <td class="align-middle">
                    <img src="img-Sach/${list.HinhAnh}" style="width: 50px;" alt="${list.TenS}">
                    <p style="display: inline-block;" class="book-title">${list.TenS}</p>
                </td>
                <td class="align-middle book-price">${formatCurrency(list.Gia)}</td>
                <td class="align-middle">
                    <div class="input-group quantity mx-auto" style="width: 100px;">
                        <div class="input-group-btn">
                            <button class="btn btn-sm btn-primary btn-minus">
                                <i class="fa fa-minus"></i>
                            </button>
                        </div>
                        <input type="text" class="form-control form-control-sm bg-secondary text-center" value="${list.SoLuong}">
                        <div class="input-group-btn">
                            <button class="btn btn-sm btn-primary btn-plus">
                                <i class="fa fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </td>
                <td class="align-middle">
                    <button class="btn btn-sm btn-primary btn-remove" data-mas="${list.MaS}" data-sodh="${list.SoDH}">
                        <i class="fa fa-times"></i>
                    </button>
                </td>
            </tr>
        `;
    }

    $(".cart-show").html(html);
}


function formatCurrency(value) {
  
    const numericValue = Number(value);
    return numericValue.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
}
function showHoaDon() {
    var dataSend = {
        username: String(localStorage.getItem('usernameBookShop'))
    };
    queryData_POST("Php/api_get_TT.php", dataSend, function(res) {
        console.log(res);
        showHoaDoncart(res);
    });
}

function showHoaDoncart(res) { 
    var data = res.items;
    console.log(data); 

    var html = ''; 

    for (var list of data) {
        html += 
            '<div class="card-header bg-secondary border-0">'+
                '<h4 class="font-weight-semi-bold m-0">Hóa đơn</h4>'+
            '</div>'+
            '<div class="card-body">'+
                '<div class="d-flex justify-content-between mb-3 pt-1">'+
                    '<h6 class="font-weight-medium">Tổng tiền</h6>'+
                    '<h6 class="font-weight-medium">' + formatCurrency(list.TongTienTatCa) + '</h6>'+
                '</div>'+
            '</div>'+
            '<div class="card-footer border-secondary bg-transparent">'+
                '<button onclick="window.location.href=\'checkout.html\'" class="btn btn-block btn-primary my-3 py-3">Đi đến trang thanh toán</button>'+
            '</div>';
    }

    $(".cart-showHoaDon").html(html);
}


$(".cart-show").on("click", ".btn-remove", function(e) {
    var mas = $(this).attr("data-mas");
    var mahd = $(this).attr("data-sodh");
    var dataSend = {
        MaS: mas,
        SoDH: mahd
    };
    queryData_POST("Php/api_delete_HoaDon.php", dataSend, function(res) {
        console.log(dataSend)
        if (res.success == 1) {
            alert("Xóa thành công");
            showCart(); // Tải lại giỏ hàng sau khi xóa thành công
            showHoaDon();

        } else {
            alert("Xóa không thành công");
        }
    });
});