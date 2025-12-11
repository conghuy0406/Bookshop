<?php
  require_once("server.php");
  $mas = $_POST['MaS'];	
  $rs = mysqli_query($conn, "SELECT COUNT(*) AS 'total' FROM sach WHERE MaS='".$mas."' ");
  $row = mysqli_fetch_array($rs);
  if ((int)$row['total'] > 0) {
      $sql = "DELETE FROM sach WHERE MaS='".$mas."'";
      if (mysqli_query($conn, $sql)) {
          $res["success"] = 1; // Xóa thành công
      } else {
          $res["success"] = 0; // Xóa thất bại do lỗi truy vấn
      }
  } else {
      $res["success"] = 2; // Mã sách không tồn tại trong CSDL
  }
  echo json_encode($res);
  mysqli_close($conn);
?>
