<?php
  require_once("server.php");
  $ten=$_POST['ten'];
  $Quyen=$_POST['Quyen'];
  $username=$_POST['username'];	
  $p=$_POST['password'];			
  $pass=sha1($p);
  $rs=mysqli_query($conn,"select COUNT(*) as 'total' from  accound where username='".$username."' ");
  $row=mysqli_fetch_array($rs);
  if((int)$row['total']>0){
       $res["success"] = 2;
  }else{
  $sql="INSERT INTO `accound`(username,password,ten,Quyen) VALUES ('".$username."','".$pass."','".$ten."','".$Quyen."')";
      if (mysqli_query($conn, $sql)) {
          if(mysqli_affected_rows($conn)>0){
              
          $res["success"] = 1;
          }
          else{
              $res["success"] = 0;
          }
      } else {
          $res["success"] = 0;
      }
  }
  echo  json_encode($res);
  mysqli_close($conn);
?>