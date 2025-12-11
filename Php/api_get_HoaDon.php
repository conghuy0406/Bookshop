<?php
  require_once("server.php");
  $user=$_POST['username'];

  $sql="SELECT s.TenS,s.MaS ,d.SoDH,s.HinhAnh ,cd.SoLuong, s.Gia, (s.Gia * cd.SoLuong) AS TongTien 
  FROM sach s,donhang d,chitietdonhang cd 
  WHERE d.SoDH=cd.SoDH 
  AND s.MaS=cd.MaS 
  And d.username='".$user."'";
	$rs=mysqli_query($conn,$sql);
    $mang=array();
	while ($rows=mysqli_fetch_array($rs)){	 
        $usertemp['TenS']=$rows["TenS"];
        $usertemp['MaS']=$rows["MaS"];
        $usertemp['HinhAnh']=$rows["HinhAnh"];
        $usertemp['SoLuong']=$rows["SoLuong"];
        $usertemp['TongTien']=$rows["TongTien"];
        $usertemp['Gia']=$rows["Gia"];
        $usertemp['SoDH']=$rows["SoDH"];
        
        array_push($mang,$usertemp);  
    }
    $jsondata['items'] =$mang;	
    echo json_encode($jsondata); 
    mysqli_close($conn);
?>