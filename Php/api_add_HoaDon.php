<?php
require_once("server.php");

$username = $_POST['username']; 
$maS = $_POST['MaS']; 
$soLuong = $_POST['soLuong']; 

$res = []; 


$rs = mysqli_query($conn, "SELECT COUNT(*) as total FROM accound WHERE username='$username'");
$row = mysqli_fetch_array($rs);

if ((int)$row['total'] > 0) {
    $ngayDH = date('Y-m-d'); 
    $tinhTrang = 0; 

   
    $sqlCheckDonHang = "SELECT SoDH FROM donhang WHERE username='$username' AND TinhTrang=$tinhTrang";
    $resultCheckDonHang = mysqli_query($conn, $sqlCheckDonHang);

    if (mysqli_num_rows($resultCheckDonHang) > 0) {
        $rowDonHang = mysqli_fetch_assoc($resultCheckDonHang);
        $soDH = $rowDonHang['SoDH'];
    } else {

        $sqlDonHang = "INSERT INTO donhang (NgayDH, TinhTrang, username) VALUES ('$ngayDH', $tinhTrang, '$username')";
        mysqli_query($conn, $sqlDonHang);
        $soDH = mysqli_insert_id($conn); 
    }


    $sqlCheckChiTiet = "SELECT SoLuong FROM chitietdonhang WHERE SoDH=$soDH AND MaS='$maS'";
    $resultCheckChiTiet = mysqli_query($conn, $sqlCheckChiTiet);

    if (mysqli_num_rows($resultCheckChiTiet) > 0) {

        $rowChiTiet = mysqli_fetch_assoc($resultCheckChiTiet);
        $newSoLuong = $rowChiTiet['SoLuong'] + $soLuong;
        $sqlUpdateChiTiet = "UPDATE chitietdonhang SET SoLuong=$newSoLuong WHERE SoDH=$soDH AND MaS='$maS'";
        mysqli_query($conn, $sqlUpdateChiTiet);
    } else {
        $sqlChiTiet = "INSERT INTO chitietdonhang (SoDH, MaS, SoLuong, VAT, GiamGia) VALUES ($soDH, '$maS', $soLuong, 0, 0)";
        mysqli_query($conn, $sqlChiTiet);
    }

    $res["success"] = 1; // Thành công
    $res["soDH"] = $soDH; // Trả về SoDH
} else {
    $res["success"] = 3; // Username không tồn tại
}

echo json_encode($res); // Trả về kết quả dưới dạng JSON
mysqli_close($conn); // Đóng kết nối
?>
