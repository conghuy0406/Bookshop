<?php
require_once("server.php");

header("Content-Type: application/json");

$sdt = $_POST['sdt'] ?? '';
$gioiTinh = $_POST['GioiTinh'] ?? '';
$hoTen = $_POST['HoTen'] ?? '';
$diaChi = $_POST['DiaChi'] ?? '';
$username = $_POST['username'] ?? '';

$res = ["success" => 0]; // Khởi tạo kết quả mặc định là không thành công

// Kiểm tra dữ liệu đầu vào
if (empty($sdt) || empty($gioiTinh) || empty($hoTen) || empty($diaChi) || empty($username)) {
    $res["message"] = "Vui lòng điền đầy đủ thông tin.";
    echo json_encode($res);
    exit;
}

// Kiểm tra xem khách hàng đã tồn tại trong bảng khachhang dựa trên username
$query = "SELECT COUNT(*) AS total FROM khachhang WHERE username = ?";
$stmt = $conn->prepare($query);
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();

if ((int)$row['total'] > 0) {
    // Khách hàng đã tồn tại, cập nhật thông tin bao gồm cả sdt
    $updateQuery = "UPDATE khachhang SET sdt = ?, GioiTinh = ?, HoTen = ?, DiaChi = ? WHERE username = ?";
    $stmt = $conn->prepare($updateQuery);
    $stmt->bind_param("issss", $sdt, $gioiTinh, $hoTen, $diaChi, $username);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            $res["success"] = 3; // Thành công trong việc cập nhật
            $res["message"] = "Cập nhật thông tin khách hàng thành công.";
        } else {
            $res["message"] = "Không có thay đổi nào được thực hiện.";
        }
    } else {
        $res["message"] = "Lỗi khi cập nhật thông tin khách hàng: " . $stmt->error;
    }
} else {
    // Khách hàng chưa tồn tại, thêm mới
    $insertQuery = "INSERT INTO khachhang (sdt, GioiTinh, HoTen, DiaChi, username) VALUES (?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($insertQuery);
    $stmt->bind_param("issss", $sdt, $gioiTinh, $hoTen, $diaChi, $username);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            $res["success"] = 1; // Thành công trong việc thêm mới
            $res["message"] = "Thêm khách hàng thành công.";
        } else {
            $res["message"] = "Không có bản ghi nào được thêm.";
        }
    } else {
        $res["message"] = "Lỗi khi thêm khách hàng: " . $stmt->error;
    }
}

echo json_encode($res);
$stmt->close();
$conn->close();
?>
