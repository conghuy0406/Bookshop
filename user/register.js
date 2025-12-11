$(document).ready(function(){
    $(".btntao").click(function () {
        console.log("Đã click nút tạo")
        var HovaTen = $(".txtHoTen").val();
        var user = $(".txtuser").val();
        var pass = $(".txtpass").val();

        var dataSend={
            ten:HovaTen,
            username:user,
            password:pass,
            Quyen:1
       }
       console.log(dataSend);
       queryData_POST("Php/api_insert_login.php",dataSend,function (res) {
        console.log(res);
        if(res.success=="1")
        {
            bootbox.alert('Tạo tài khoản thành công');
        }
        else if(res.success=="2")
        {
            bootbox.alert('Tài khoản đã tồn tại');
        }
        else
        {
            bootbox.alert('Tạo tài khoản không thành công');
        }
       });
    });
});