$(document).ready(function(){
    showdataLoadShop(" ");
    showDanhmucshop();



    $(".addListMTAll").on('click', '.add-to-cart', function(event) {
        event.preventDefault(); // Ngăn chặn điều hướng mặc định của thẻ <a>
        
        console.log("Đã click thêm vào giỏ");

        // Lấy username từ localStorage và mã sách (MaS) từ thuộc tính data-mas của phần tử
        let username = localStorage.getItem("usernameBookShop");
        let maS = $(this).attr("data-mas");
        console.log("Username:", username, "Mã sách:", maS);

        // Kiểm tra nếu username và maS hợp lệ
        if (username && maS) {
            var dataSend = {
                username: username,
                MaS: maS,
                soLuong:1
            };

            // Gọi hàm queryData_POST để gửi yêu cầu thêm vào giỏ hàng đến API
            queryData_POST("Php/api_add_HoaDon.php", dataSend, function(res) {
                if (res.success == 1) {
                    alert("Đã thêm vào giỏ hàng!");
                } else {
                    alert("Có lỗi xảy ra, vui lòng thử lại!");
                }
            });
        } else {
            alert("Vui lòng đăng nhập trước khi thêm vào giỏ hàng.");
        }
    });
})



function formatCurrency(value) {
  
    const numericValue = Number(value);
    return numericValue.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
}


//Danh mục
function showDanhmucshop() {
    var dataSend = {};
    queryData_GET("Php/api_get_nhom.php", dataSend, function (res) {
        console.log(res);
        showdanhmucct(res); 
    });
}

function showdanhmucct(res) { 
    var data = res.items;
    console.log(data); 

    var html = ''; 

    for (var item in data) {
        var list = data[item];
        html += '<div class="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">' +
            '<input type="checkbox" class="custom-control-input checkbox-danhmuc"  id="'+ list.MaLS+'">' + 
            '<label class="custom-control-label" for="'+ list.MaLS +'">' + list.TenLS + '</label>' + 
        '</div>';

    }

    $(".ThemDanhMuc").html(html); 
}

//tích vào checkbox
$(document).on('click', '.checkbox-danhmuc', function() {
    $('.checkbox-danhmuc').not(this).prop('checked', false);
    var selectedMaLS = [];
    

    $('.checkbox-danhmuc:checked').each(function() {
        selectedMaLS.push($(this).attr('id')); 
    });

    console.log(selectedMaLS);

    if (selectedMaLS.length === 0) {
        showdataLoadShop(""); 
    } else {
  
        var mals = selectedMaLS.join(","); 
        loadBooksByCategory(mals);
    }
});

function loadBooksByCategory(mals) {
    var dataSend = {
        MaLS: mals, 
        vt: 1
    };

    queryData_GET("Php/api_get_mathangtheomanhom.php", dataSend, function(res) {
        console.log(res);
        showallMatHang(res); 
    });
}


//show all mặt hàng
function showdataLoadShop(s)
{
    var dataSend={
        search:s
   }
   console.log(dataSend);
   queryData_GET("Php/api_get_allmathang.php",dataSend,function (res) {
    console.log(res);
        showallMatHang(res);
   });
}

function showallMatHang(res)
{
    var data = res.items;
    var html='';
    var ls=' ';
    remove='';
    $(".addListMTAll").html("");
    for (item in data) {
       var list=data[item];
         
        html= '<div class="col-lg-4 col-md-6 col-sm-12 pb-1">'+
        '<div class="card product-item border-0 mb-4">' +
            '<div class="card-header product-img position-relative overflow-hidden bg-transparent border p-0">' +
                '<img class="img-fluid w-100" src="img-Sach/'+list.HinhAnh+'" alt="">' +
            '</div>' +
            '<div class="card-body border-left border-right text-center p-0 pt-4 pb-3">' +
                '<h6 class="text-truncate mb-3">'+list.TenS+'</h6>' +
                '<div class="d-flex justify-content-center">' +
                    '<h6>'+formatCurrency(list.Gia)+'</h6>' +
                '</div>' +
            '</div>' +
            '<div class="card-footer d-flex justify-content-between bg-light border">' +
                '<a href="detail.html?MaS=' + list.MaS + '" class="btn btn-sm text-dark p-0"><i class="fas fa-eye text-info mr-1"></i>Xem chi tiết</a>' +
                '<a href="javascript:void(0);" class="btn btn-sm text-dark p-0 add-to-cart" data-mas="' + list.MaS + '"><i class="fas fa-shopping-cart text-info mr-1"></i>Thêm vào giỏ</a>' +
            '</div>' +
        '</div>' +
    '</div>'  ;
        $(".addListMTAll").append(html)
    }
}



// Tim theo giá
$('.searchprinceShop').keyup(function(e) {
    if (e.keyCode == '13') {
        var search = $(".searchprinceShop").val();
         var op = $(".cbprinceShop").val();
        console.log("ok="+search);
        showdataLoadPrinceShop(search,op);
        $(this).trigger("enterKey")
    }
});
$('.btn-searchprinceShop').click(function(e) {
    var search = $(".searchprinceShop").val();
    var op = $(".cbprinceShop").val();
    console.log("ok="+search);
    showdataLoadPrinceShop(search,op);
});

function showdataLoadPrinceShop(s,op)
{
    var dataSend={
        search:s,
        dau:op
   }
   console.log(dataSend);
   queryData_GET("Php/api_get_allmathangtheogia.php",dataSend,function (res) {
    console.log(res);
    showallMatHang(res);
        
   });
}

$('.txtsearchShop').keyup(function(e) {
    if (e.keyCode == '13') {
        var search = $(".txtsearchShop").val();
        console.log("ok="+search);
        showdataLoadShop(search);
        
        $(this).trigger("enterKey")
    }
});
$('.btn-searchShop').click(function(e) {
    var search = $(".txtsearchShop").val();
    console.log("ok="+search);
    showdataLoadShop(search);
   
});

function showdataLoadShop(s)
{
    var dataSend={
        search:s
   }
   console.log(dataSend);
   queryData_GET("Php/api_get_allmathang.php",dataSend,function (res) {
    console.log(res);
    showallMatHang(res);
        
   });
}
