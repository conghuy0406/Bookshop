<?php
  require_once("server.php");
  
  $ten=$_GET["search"];

  $sql="SELECT s.MaS, s.TenS, s.MaNXB, s.MoTa, s.Gia, s.HinhAnh, ls.TenLS, s.SoLuong 
        FROM sach s, loaisach ls 
        WHERE s.MaLS = ls.MaLS 
        AND ((s.TenS LIKE '%$ten%') or (ls.TenLS LIKE '%$ten%'))";
	$rs=mysqli_query($conn,$sql);//bộ resultset
    $mang=array();
	while ($rows=mysqli_fetch_array($rs)){	 
        $usertemp['MaS']=$rows["MaS"];
        $usertemp['TenS']=$rows["TenS"];
        $usertemp['TenLS']=$rows["TenLS"];
        $usertemp['SoLuong']=$rows["SoLuong"];
        $usertemp['MaNXB']=$rows["MaNXB"];
        $usertemp['MoTa']=$rows["MoTa"];
        $usertemp['Gia']=$rows["Gia"];
        $usertemp['HinhAnh']=$rows["HinhAnh"];
        array_push($mang,$usertemp);  
    }
    $jsondata['items'] =$mang;	
    echo json_encode($jsondata); //trả về cho client 1 chuỗi json dạng mảng
    mysqli_close($conn);
?>