<?php
  require_once("server.php");
  $mals=$_GET['MaLS'];
  $vt=$_GET['vt'];
  $sql="SELECT s.MaS, s.TenS,s.MaNXB,s.MoTa,s.Gia,s.HinhAnh,s.SoLuong,ls.TenLS 
        FROM sach s,loaisach ls 
        WHERE s.MaLS=ls.MaLS 
        AND ls.MaLS='$mals'";
	$rs=mysqli_query($conn,$sql);
    $mang=array();
	while ($rows=mysqli_fetch_array($rs)){	 
        $usertemp['MaS']=$rows["MaS"];
        $usertemp['TenLS']=$rows["TenLS"];
        $usertemp['TenS']=$rows["TenS"];
        $usertemp['MaNXB']=$rows["MaNXB"];
        $usertemp['MoTa']=$rows["MoTa"];
        $usertemp['Gia']=$rows["Gia"];
        $usertemp['HinhAnh']=$rows["HinhAnh"];
        $usertemp['SoLuong']=$rows["SoLuong"];
        $usertemp['vt']=$vt;
        array_push($mang,$usertemp);  
    }
    $jsondata['items'] =$mang;	
    echo json_encode($jsondata); 
    mysqli_close($conn);
?>