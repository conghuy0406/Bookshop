<?php
  require_once("server.php");
  $s = $_GET["search"];
  $op = $_GET["dau"];
    if($op=="greaterthan"){
        $sql = "SELECT s.MaS, s.TenS, s.MaNXB, s.MoTa, s.Gia, s.HinhAnh, ls.TenLS, s.SoLuong 
          FROM sach s, loaisach ls 
          WHERE s.MaLS = ls.MaLS 
          AND s.Gia > '$s' ";
    }elseif($op=="smallerthan"){
        $sql = "SELECT s.MaS, s.TenS, s.MaNXB, s.MoTa, s.Gia, s.HinhAnh, ls.TenLS, s.SoLuong 
          FROM sach s, loaisach ls 
          WHERE s.MaLS = ls.MaLS 
          AND s.Gia < '$s' ";
    }elseif($op=="greaterthanequal"){
        $sql = "SELECT s.MaS, s.TenS, s.MaNXB, s.MoTa, s.Gia, s.HinhAnh, ls.TenLS, s.SoLuong 
          FROM sach s, loaisach ls 
          WHERE s.MaLS = ls.MaLS 
          AND s.Gia >= '$s' ";
    }
    elseif($op=="smallerthanequal"){
        $sql = "SELECT s.MaS, s.TenS, s.MaNXB, s.MoTa, s.Gia, s.HinhAnh, ls.TenLS, s.SoLuong 
          FROM sach s, loaisach ls 
          WHERE s.MaLS = ls.MaLS 
          AND s.Gia <= '$s' ";
    }elseif($op=="equal"){
        $sql = "SELECT s.MaS, s.TenS, s.MaNXB, s.MoTa, s.Gia, s.HinhAnh, ls.TenLS, s.SoLuong 
          FROM sach s, loaisach ls 
          WHERE s.MaLS = ls.MaLS 
          AND s.Gia = '$s' ";
    }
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