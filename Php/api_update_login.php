<?php
  require_once("server.php");

  $ten=$_POST['ten'];
  $username=$_POST['username'];	
  $p=$_POST['password'];			
  $pass=sha1($p);
  $rs=mysqli_query($conn,"select COUNT(*) as 'total' from  accound where username='".$username."' ");
  $row=mysqli_fetch_array($rs);
  if((int)$row['total']>0){
      $sql="update accound set ten='".$ten."' where username='".$username."'";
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