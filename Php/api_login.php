<?php
  require_once("server.php");
  
  $User=$_POST['username'];
  $p=$_POST['password'];			
  $pass=sha1($p);
  $sql="SELECT * FROM accound where username='".$User."' AND password='".$pass."' ";
	$rs=mysqli_query($conn,$sql);
    $mang=array();
	while ($rows=mysqli_fetch_array($rs)){	 
    
        $usertemp['ten'] = $rows["ten"];
        $usertemp['username'] = $rows["username"];
        $usertemp['password'] = $rows["password"];
        $usertemp['Quyen'] = $rows["Quyen"];
        
        array_push($mang,$usertemp);  
    }
    $jsondata['items'] =$mang;	
    echo json_encode($jsondata); 
    mysqli_close($conn);
?>