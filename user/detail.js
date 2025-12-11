$(document).ready(function(){ 
    const queryString = window.location.search;
    console.log(queryString);
    const urlParams = new URLSearchParams(queryString);
    const ma = urlParams.get('MaS');
    console.log(ma);
    var dataSend = {
        MaS: ma
    };
    queryData_GET("Php/api_get_mathangtheomasach.php", dataSend, function (res) {
        console.log(res);
        showChiTiet(res);
    });
});
function formatCurrency(value) { 
    const numericValue = Number(value);
    return numericValue.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
}
function showChiTiet(res) {
    var data = res.items;
    var html = '';
    for (let list of data) {
        console.log(list.Gia);
        $(".book-title").html(list.TenS);   
        $(".book-price").html(formatCurrency(list.Gia));  
        $(".book-description").html(list.MoTa); 
        $(".book-descriptionCT").html(list.MoTaDai); 
        $(".book-NXB").html(list.TenNXB); 
        $(".book-TenLS").html(list.TenLS); 
        $(".book-image").attr("src", "img-Sach/" + list.HinhAnh); 
    }
}
