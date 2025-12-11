<?php
  require_once("server.php");
  $mas=$_POST['MaS'];

  $sql="SELECT * FROM `danhgia` Where MaS='".$mas."'";
	$rs=mysqli_query($conn,$sql);
    $mang=array();
	while ($rows=mysqli_fetch_array($rs)){	 
        $usertemp['MaDanhGia']=$rows["MaDanhGia"];
        $usertemp['NoiDung']=$rows["NoiDung"];
        $usertemp['DiemDanhGia']=$rows["DiemDanhGia"];
        $usertemp['NgayDanhGia']=$rows["NgayDanhGia"];
        array_push($mang,$usertemp);  
    }
    $jsondata['items'] =$mang;	
    echo json_encode($jsondata); 
    mysqli_close($conn);
?>