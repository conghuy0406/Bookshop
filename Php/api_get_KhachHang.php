<?php
require_once("server.php");

$makh = $_POST['MaKH'];

$sql = "SELECT kh.TenKH,kh.DC,kh.GT,lkh.TenLKH
        FROM khachhang kh 
        JOIN loaikh lkh ON kh.MaLKH=lkh.MaLKH 
        WHERE kh.MaKH = '".$makh."'";

$rs = mysqli_query($conn, $sql);
$mang = array();

while ($rows = mysqli_fetch_array($rs)) {	 
    $usertemp = array();
    $usertemp['TenKH'] = $rows["TenKH"];
    $usertemp['DC'] = $rows["DC"];
    $usertemp['GT'] = ($rows["GT"] == '1') ? 'Nam' : 'Nữ';
    $usertemp['TenLKH'] = $rows["TenLKH"];
    
    array_push($mang, $usertemp);  
}

$jsondata['items'] = $mang;	
echo json_encode($jsondata);

mysqli_close($conn);
?>
