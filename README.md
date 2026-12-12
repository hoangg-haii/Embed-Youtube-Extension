# Embed-Youtube-Extension
Extension Vibe code tạo thành, dùng để lấy link embed của Youtube và mở lại trong Youtube cho các bạn nào muốn.

🎬 YT Embed Converter & Finder

Bộ công cụ gọn nhẹ giúp trích xuất và chuyển đổi đường dẫn nhúng (embed) hoặc mã <iframe> của YouTube sang đường dẫn xem trực tiếp (watch?v=... và youtu.be/...), giữ nguyên mốc thời gian bắt đầu.

Dự án bao gồm 2 phiên bản: Web App (chạy trực tiếp trên trình duyệt) và Browser Extension (tự động quét video nhúng trên trang web).

✨ Tính năng chính

1. Web Tool (youtube-embed-converter.html)

Nhận diện thông minh: Hỗ trợ link youtube.com/embed/, youtube-nocookie.com/embed/ và mã HTML <iframe>.

Giữ nguyên & tùy chỉnh thời gian: Tự động trích xuất tham số start= / t= và cho phép chỉnh sửa lại số giây bắt đầu.

Đa định dạng đầu ra: Xuất đồng thời link tiêu chuẩn (youtube.com/watch?v=...) và link rút gọn (youtu.be/...).

Xem trước (Preview): Hiển thị ảnh thu nhỏ chất lượng cao và hỗ trợ phát thử video ngay trên trang.

Chế độ hàng loạt (Batch Mode) & Lịch sử: Chuyển đổi nhiều link cùng lúc và tự động lưu 10 lần gần nhất vào LocalStorage.

Giao diện Sáng / Tối: Tự động thích ứng hoặc chuyển đổi thủ công.

2. Browser Extension (yt-embed-finder/)

Tự động quét trang: Tìm toàn bộ thẻ <iframe> YouTube trên trang web đang mở (hỗ trợ cả data-src lazy-load và allFrames lồng nhau).

Thao tác 1 chạm: Sao chép link nhanh hoặc mở trực tiếp video trên YouTube từ cửa sổ Popup.

🚀 Hướng dẫn sử dụng

Sử dụng Web Tool

Không cần cài đặt hay build phức tạp. Chỉ cần tải file youtube-embed-converter.html về máy và mở trực tiếp bằng bất kỳ trình duyệt nào (hoặc deploy thẳng lên GitHub Pages).

Cài đặt Browser Extension (Chrome / Edge / Brave / Cốc Cốc)

Tải về hoặc clone repository này về máy.

Mở trình duyệt và truy cập chrome://extensions/ (hoặc edge://extensions/).

Bật Chế độ dành cho nhà phát triển (Developer mode) ở góc trên bên phải.

Chọn Tải tiện ích đã giải nén (Load unpacked) và trỏ tới thư mục chứa manifest.json.

Ghim biểu tượng tiện ích lên thanh công cụ và bấm vào để quét video trên bất kỳ trang web nào.

📁 Cấu trúc thư mục gợi ý

├── youtube-embed-converter.html   # Phiên bản Web App (Single-file)

├── extension/                     # Phiên bản Browser Extension (Manifest V3)

│   ├── manifest.json

│   ├── popup.html

│   ├── popup.css

│   └── popup.js

└── README.md

📄 Giấy phép (License)

MIT License — Tự do sử dụng, chỉnh sửa và chia sẻ.
