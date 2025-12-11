<?php
  require_once("server.php");
  $mas=$_GET['MaS'];
  $sql="SELECT s.MaS, s.TenS,s.MaNXB,s.MoTa,s.Gia,s.HinhAnh,xb.TenNXB,s.MoTaDai,ls.TenLS 
        FROM sach s,loaisach ls,nxb xb  WHERE s.MaLS=ls.MaLS AND xb.MaNXB = s.MaNXB AND s.MaS='$mas'";
	$rs=mysqli_query($conn,$sql);//bộ resultset
    $mang=array();
	while ($rows=mysqli_fetch_array($rs)){	 
        $usertemp['MaS']=$rows["MaS"];
        $usertemp['TenS']=$rows["TenS"];
        $usertemp['MaNXB']=$rows["MaNXB"];
        $usertemp['MoTa']=$rows["MoTa"];
        $usertemp['Gia']=$rows["Gia"];
        $usertemp['HinhAnh']=$rows["HinhAnh"];
        $usertemp['TenNXB']=$rows["TenNXB"];
        $usertemp['MoTaDai']=$rows["MoTaDai"];
        $usertemp['TenLS']=$rows["TenLS"];
        array_push($mang,$usertemp);  
    }
    $jsondata['items'] =$mang;	
    echo json_encode($jsondata); //trả về cho client 1 chuỗi json dạng mảng
    mysqli_close($conn);
?>