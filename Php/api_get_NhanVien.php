<?php
require_once("server.php");

$manv = $_POST['MaNV'];

$sql = "SELECT nv.TenNV, nv.DC, nv.GT, cv.TenCV 
        FROM nhanvien nv 
        JOIN chucvu cv ON nv.MaCV = cv.MaCV 
        WHERE nv.MaNV = '".$manv."'";

$rs = mysqli_query($conn, $sql);
$mang = array();

while ($rows = mysqli_fetch_array($rs)) {	 
    $usertemp = array();
    $usertemp['TenNV'] = $rows["TenNV"];
    $usertemp['DC'] = $rows["DC"];
    $usertemp['GT'] = ($rows["GT"] == '1') ? 'Nam' : 'Nữ';
    $usertemp['TenCV'] = $rows["TenCV"];
    
    array_push($mang, $usertemp);  
}

$jsondata['items'] = $mang;	
echo json_encode($jsondata);

mysqli_close($conn);
?>
