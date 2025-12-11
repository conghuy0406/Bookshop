$(document).ready(function(){

    showdataLoad("");
    var User=localStorage.getItem("usernameBookShop");
    if(User==undefined || User==null)
    {
        $(".itemDangNhap").show();
        $(".itemAccound").hide();
    }
    else
    {
        $(".itemDangNhap").hide();
        $(".itemAccound").show();
        $(".AddUser").html(User);
    }
    $(".Sightout").click(function () {
        $(".itemDangNhap").show();
        $(".itemAccound").hide();
        localStorage.removeItem("usernameBookShop");
        localStorage.removeItem("passwordBookShop");
    });

    console.log("test ok");
    builddsGroup();
    builddsMenuGroup();

    $(".addLoaiSach").on('click','.click_MaLS',function () {
        console.log("click");
        var ma= $(this).attr("data-MaLS");
        var vt= $(this).attr("data-vitri");
        console.log("click "+ma+" có vị trí "+vt);
        var dataSend={
            MaLS:ma,
            vt:vt
       }
       console.log(dataSend);
       queryData_GET("php/api_get_mathangtheomanhom.php",dataSend,function (res) {
            
        buildHTMLMenuSub(res);
       });
    });
});
//xây dựng 1 hàm lấy dữ liệu từ server php để đổ dữ liệu ra web html
function builddsGroup() {
	//dữ liệu gửi lên server
     var dataSend={
       
     }

     queryData_GET("php/api_get_nhom.php",dataSend,function (res) {
            
        console.log(res);

        buildHTMLGROUP(res);
     });
 }
 
 function buildHTMLGROUP(res) {
     var data = res.items;
     var html='';
     
     for (item in data) {
        var list=data[item];
         html=html + '<a href="#showLoaiSach" class="dropdown-item click_nhom" data-MaLS='
         +list.MaLS+'><i class="fas fa-arrow-circle-right"></i>'+' '+list.TenLS+'</a>'; 
     }
     $(".addList").html(html)
 }

 
 $(document).on('click', 'a[href^="#"]', function(event) {
    event.preventDefault();  

    var target = $(this.getAttribute('href'));  

    if (target.length) {
        $('html, body').animate({
            scrollTop: target.offset().top  
        }, 1000); 
    }
});





 $(".addList").on('click','.click_nhom',function () {
    var ma= $(this).attr("data-MaLS");
    console.log(ma);
    var vt=0;
    var dataSend={
        MaLS:ma,
        vt:vt
   }
   console.log(dataSend);
   queryData_GET("php/api_get_mathangtheomanhom.php",dataSend,function (res) {
        console.log(res);
        showMatHang(res);
   });
})

 ///
 //xây dựng 1 hàm lấy dữ liệu từ server php để đổ dữ liệu ra web html
function builddsMenuGroup() {
	//dữ liệu gửi lên server
     var dataSend={
       
     }
     //dữ liệu lấy từ server gửi về
     queryData_GET("php/api_get_nhom.php",dataSend,function (res) {
            
        console.log(res);
        //lấy dữ liệu đỗ ra trang web
        buildHTMLMenuGROUP(res);
     });
     
      
 }

 function showdataLoad(s)
{
    var dataSend={
        search:s
   }
   console.log(dataSend);
   queryData_GET("Php/api_get_allmathang.php",dataSend,function (res) {
    console.log(res);
        showMatHang(res);
        
   });
}
 

function showdataLoadPrince(s,op)
{
    var dataSend={
        search:s,
        dau:op
   }
   console.log(dataSend);
   queryData_GET("Php/api_get_allmathangtheogia.php",dataSend,function (res) {
    console.log(res);
        showMatHang(res);
        
   });
}
 function buildHTMLMenuGROUP(res) {
     var data = res.items;
     var html='';
     var i=1;
     for (item in data) {
        var list=data[item];
         html=html + ' <div class="nav-item dropdown">'+
'<a href="#" class="nav-link text-info click_MaLS" data-MaLS='
+list.MaLS+' data-vitri='+i+' data-toggle="dropdown"><i class="fas fa-book"></i>'+ '  '
+list.TenLS+'<i class="fa fa-angle-down float-right mt-1"></i></a>'+
' <div class="dropdown-menu position-absolute bg-secondary border-0 rounded-0 w-100 m-0 addsubmenu'+i+'">'+
'<a href="" class="dropdown-item text-primary">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class="fas fa-arrow-right"></i>Chưa có mặt hàng</a>'+       
'</div>'+
'</div>'
i++ ;                    
     }
     $(".addLoaiSach").html(html)
 }
 

 
 //hiển thị các mặt hàng theo từng nhóm
 function buildHTMLMenuSub(res) {
    
    var data = res.items;
        
   console.log(res)
    var html='';
    
    for (item in data) {
       var list=data[item];
       html=
       html + '<a href="detail.html?MaS=' 
       + list.MaS + 
       '" class="dropdown-item text-primary">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class="fas fa-arrow-right"></i> '+list.TenS+'</a>';
                           
        $(".addsubmenu"+list.vt).html(html)
    }
    
  
}

function formatCurrency(value) {
  
    const numericValue = Number(value);
    return numericValue.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
}

$('.txtsearch').keyup(function(e) {
    if (e.keyCode == '13') {
        var search = $(".txtsearch").val();
        console.log("ok="+search);
        showdataLoad(search);
        $('html, body').animate({
            scrollTop: $(".addListMT").offset().top
        }, 1000);  // Thời gian cuộn xuống là 1000ms (1 giây)
        $(this).trigger("enterKey")
    }
});
$('.btn-search').click(function(e) {
    var search = $(".txtsearch").val();
    console.log("ok="+search);
    showdataLoad(search);
    $('html, body').animate({
        scrollTop: $(".addListMT").offset().top
    }, 1000);  // Thời gian cuộn xuống là 1000ms (1 giây)
});


$('.searchprince').keyup(function(e) {
    if (e.keyCode == '13') {
        var search = $(".searchprince").val();
         var op = $(".cbprince").val();

        console.log("ok="+search);
        showdataLoadPrince(search,op);

        $('html, body').animate({
            scrollTop: $(".addListMT").offset().top
        }, 1000);  

        $(this).trigger("enterKey")
    }
});
$('.btn-searchprince').click(function(e) {
    var search = $(".searchprince").val();
    var op = $(".cbprince").val();
    console.log("ok="+search);
    showdataLoadPrince(search,op);

    $('html, body').animate({
        scrollTop: $(".addListMT").offset().top
    }, 1000);  
});


//

$(".addListMT").on('click','.btn-delete',function () {
    console.log("đã click xóa");
    var ma= $(this).parent().attr("data-mas");
    console.log(ma);
    var dataSend={
        MaS:ma
   }
   queryData_POST("Php/api_delete_mathang.php",dataSend,function (res) {
        if(res.success==1)
        {
            bootbox.alert("xóa thành công");
            showdataLoad("");
        }
        else{
            bootbox.alert("xóa không thành công");
        }
   });
})


//
function showMatHang(res){
    var data = res.items;
    var html='';
    var ls=' ';
    var Quyen=localStorage.getItem("QuyenwordBookShop");
    remove='';
    if(Quyen==undefined || Quyen==null){}
    else if(Quyen==0)
    {
        remove='<i class="fas fa-trash text-danger btn-delete "></i>';
    }
    $(".addListMT").html("");
    for (item in data) {
       var list=data[item];
        if(list.SoLuong==0)
        {
            ls='<span class="text-danger">Hết hàng</span>'
        }else{
            ls=list.SoLuong+' Quyển';
        }   
        html= '<div class="col-lg-4 col-md-6 pb-1">'+
        '<div class="cat-item d-flex flex-column border mb-4" style="padding: 30px;">'+
            '<p class="text-right text-danger">Còn lại: '+ls+'</p>'+
            '<a href="detail.html?MaS=' + list.MaS + '" class="cat-img position-relative overflow-hidden mb-3">'+
                '<img class="img-fluid" src="img-Sach/'+list.HinhAnh+'" alt="">'+
            '</a>'+
            '<h5 class="font-weight-semi-bold m-0 text-muted">'+list.TenS+'</h5>'+
            '<h5 class="font-weight-semi-bold m-0 text-warning">Giá: '+formatCurrency(list.Gia)+'</h5>'+
            '<h5 class="font-weight-semi-bold m-0 text-info"> Thuộc thể loại: '+list.TenLS+'</h5>'+
            '<h5 class="font-weight-semi-bold m-0 " data-mas='+list.MaS+'> '+remove+'</h5>'+
        '</div>'+
    '</div>';      
        $(".addListMT").append(html)
    }
}



