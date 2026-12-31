/* Cấu hình website Vũ Điền Farm (bản xem trước).
   Điền đường dẫn thật vào chỗ trống; để trống thì nút/biểu tượng tương ứng tự ẩn, không hiện chỗ hỏng.
   Sửa xong chỉ cần tải lại trang, không phải sửa từng trang. */
window.VD_CONFIG = {
  // Đo lường Google Analytics 4: mã dạng "G-XXXXXXXXXX". Để trống = không tải Google Analytics.
  GA_MEASUREMENT_ID: "G-4WCSVZ7T3F",
  // Nơi nhận phiếu liên hệ/báo giá (kiểu Formspree: https://formspree.io/f/xxxxxxx). Để trống = phiếu chưa gửi được, trang báo khách gọi/nhắn Zalo.
  FORM_ENDPOINT: "",
  // Nối phiếu liên hệ/báo giá với Google Form (biểu mẫu Google ghi vào bảng câu trả lời). Có GOOGLE_FORM thì dùng cách này; để trống thì dùng FORM_ENDPOINT ở trên.
  GOOGLE_FORM: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSfgnkJeAQz2pQuUuaugHVwZTrxphQ2d8kGXHZS0DNpM3qUpjw/formResponse",
    entries: {
      loai_phieu: "entry.994991893",
      trang: "entry.1659959899",
      ten: "entry.184970927",
      sdt: "entry.165531431",
      nhu_cau: "entry.1914039197",
      noi_dung: "entry.546404860",
      khach: "entry.52640937",
      loai: "entry.2145005012",
      luong: "entry.1837713556",
      ghi_chu: "entry.901383119",
      mau_thu: "entry.1988065862",
      dong_y: "entry.1957302308"
    }
  },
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
