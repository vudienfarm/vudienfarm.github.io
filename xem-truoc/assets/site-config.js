/* Cấu hình website Vũ Điền Farm (bản xem trước).
   Điền đường dẫn thật vào chỗ trống; để trống thì nút/biểu tượng tương ứng tự ẩn, không hiện chỗ hỏng.
   Sửa xong chỉ cần tải lại trang, không phải sửa từng trang. */
window.VD_CONFIG = {
  // Đo lường Google Analytics 4: mã dạng "G-XXXXXXXXXX". Để trống = không tải Google Analytics.
  GA_MEASUREMENT_ID: "G-4WCSVZ7T3F",
  // Nơi nhận phiếu liên hệ/báo giá (kiểu Formspree: https://formspree.io/f/xxxxxxx). Để trống = phiếu chưa gửi được, trang báo khách gọi/nhắn Zalo.
  FORM_ENDPOINT: "",
  // Email nhận liên hệ hiện ở chân trang. Để trống = ẩn.
  EMAIL: "",
  PHONE: "0986564343",
  PHONE_DISPLAY: "0986 564 343",
  // Nút Zalo đang dùng số điện thoại; khi có Zalo OA thì đổi sang đường dẫn OA.
  ZALO_URL: "https://zalo.me/0986564343",
  ADDRESS: "Khu 4, xã Đan Thượng, tỉnh Phú Thọ",
  // Chuỗi dùng để tìm trên Google Maps (có thể thay bằng tọa độ "21.xxxx,105.xxxx" khi có).
  MAP_QUERY: "Khu 4, xã Đan Thượng, tỉnh Phú Thọ, Việt Nam",
  // Đường dẫn hồ sơ doanh nghiệp trên Google (Google Business Profile) – khi có sẽ thay cho nút Chỉ đường mặc định.
  GOOGLE_BUSINESS_URL: "",
  // Mạng xã hội: để trống = không hiện biểu tượng.
  SOCIAL: {
    facebook: "https://www.facebook.com/profile.php?id=61597504230589",
    instagram: "https://www.instagram.com/vudienfarm/",
    zalo_oa: "",
    tiktok: "",
    youtube: "https://www.youtube.com/@vudienfarm",
    x: "https://x.com/vudienfarm",
    google_maps: ""
  }
};
