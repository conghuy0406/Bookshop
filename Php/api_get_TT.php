<?php
  require_once("server.php");
  $user=$_POST['username'];

  $sql = "SELECT s.TenS, s.Gia, cd.SoLuong, d.SoDH, (s.Gia * cd.SoLuong) AS ThanhTien,
  (SELECT SUM(s1.Gia * cd1.SoLuong) 
   FROM sach s1 
   JOIN chitietdonhang cd1 ON s1.MaS = cd1.MaS 
   WHERE cd1.SoDH = d.SoDH) AS TongTienTatCa
FROM sach s
JOIN chitietdonhang cd ON s.MaS = cd.MaS
JOIN donhang d ON d.SoDH = cd.SoDH
WHERE d.username = '$user'";

	$rs=mysqli_query($conn,$sql);
    $mang=array();
	while ($rows=mysqli_fetch_array($rs)){	 
        
        $usertemp['TongTienTatCa']=$rows["TongTienTatCa"];
        $usertemp['TenS']=$rows["TenS"];
        $usertemp['Gia']=$rows["Gia"];
        $usertemp['SoLuong']=$rows["SoLuong"];
        $usertemp['SoDH']=$rows["SoDH"];
        
        
        array_push($mang,$usertemp);  
    }
    $jsondata['items'] =$mang;	
    echo json_encode($jsondata); 
    mysqli_close($conn);
?>