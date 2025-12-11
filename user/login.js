$(document).ready(function(){
    console.log("ok");
    $(".btnDangNhap").click(function () {
    var User = $(".txtuser").val();
    var Pass = $(".txtpass").val();
    var dataSend={
        username:User,
        password:Pass
   }
   console.log(dataSend);
   queryData_POST("Php/api_login.php",dataSend,function (res) {
    console.log(res);
    if(res.items.length==0)
    {
        bootbox.alert('Đăng nhập không thành công');
    }
    else
    {
        window.location.href="index.html";
        localStorage.setItem("usernameBookShop",User);
        localStorage.setItem("passwordBookShop",Pass);
        localStorage.setItem("QuyenwordBookShop",res.items[0].Quyen);
    }
        });
    });
});