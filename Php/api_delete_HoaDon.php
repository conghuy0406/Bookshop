<?php
  require_once("server.php");
  
  $MaS=$_POST['MaS'];	
  $soHD=$_POST['SoDH'];	
  
  $rs=mysqli_query($conn,"select COUNT(*) as 'total' from  chitietdonhang where SoDH='".$soHD."' ");
  $row=mysqli_fetch_array($rs);
  if((int)$row['total']>0){
      $sql="delete from chitietdonhang where MaS='".$MaS."' AND SoDH='".$soHD."' ";
      if (mysqli_query($conn, $sql)) {
          if(mysqli_affected_rows($conn)>0){
              
          $res["success"] = 1;//update thành công
          }
          else{
              $res["success"] = 0;//update thất bại
          }
      } else {
          $res["success"] = 0;//update thất bại
      }
  }else{
           $res["success"] = 2;//Username không tồn tại trong csdl
  }
  echo  json_encode($res);
  mysqli_close($conn);
  
?>