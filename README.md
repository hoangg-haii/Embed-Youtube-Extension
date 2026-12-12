# 🎬 YT Embed Converter & Finder

**Lấy link YouTube từ video nhúng – nhanh chóng, đơn giản và tiện lợi!**

Bạn bắt gặp một video YouTube được nhúng trên website nhưng không biết cách mở trực tiếp trên YouTube? Hay bạn muốn lấy link video để chia sẻ với bạn bè?

**YT Embed Converter & Finder** sẽ giúp bạn làm điều đó chỉ với vài thao tác đơn giản!

Dự án cung cấp hai công cụ tiện lợi:
- 🌐 **Web Tool:** Chuyển đổi link video nhúng hoặc mã iframe thành link YouTube thông thường.
- 🧩 **Browser Extension:** Tự động tìm và lấy link các video YouTube được nhúng trên website bạn đang truy cập.

---

## ✨ Tính năng nổi bật

### 🌐 1. Web Tool – Chuyển đổi link YouTube

Không cần cài đặt, chỉ cần mở file HTML bằng trình duyệt là có thể sử dụng ngay!

- **Nhận diện thông minh:** Hỗ trợ link `youtube.com/embed/`, `youtube-nocookie.com/embed/` và mã HTML `<iframe>`.
- **Giữ nguyên thời gian bắt đầu:** Cho phép chỉnh sửa thời gian theo ý muốn.
- **Xem trước video:** Hiển thị ảnh thumbnail chất lượng cao và hỗ trợ phát thử ngay trên trang.
- **Chuyển đổi hàng loạt:** Xử lý nhiều link cùng lúc, tiết kiệm thời gian.
- **Lịch sử chuyển đổi:** Tự động lưu 10 lần sử dụng gần nhất bằng LocalStorage.
- **Giao diện linh hoạt:** Hỗ trợ chế độ Sáng / Tối, có thể tự động thích ứng hoặc chuyển đổi thủ công.

### 🧩 2. Browser Extension – Tìm video nhúng trên website

Dành cho những ai thường xuyên xem video trên nhiều trang web khác nhau.

- **Tự động quét video:** Tìm các iframe YouTube trên trang web đang mở.
- **Hỗ trợ Lazy Loading:** Nhận diện cả những video sử dụng `data-src`.
- **Hỗ trợ iframe lồng nhau:** Có thể quét video trong các frame khác của trang.
- **Thao tác nhanh:** Sao chép link hoặc mở trực tiếp video trên YouTube ngay từ cửa sổ tiện ích.

---

## 🚀 Hướng dẫn tải xuống và sử dụng

Bạn có thể chọn một trong hai cách sử dụng bên dưới. Không cần thực hiện cả hai!

### Cách 1: Sử dụng Web Tool (không cần cài đặt)

<text>**Bước 1.** Tải file `youtube-embed-converter.html` từ repository.</text>

**Bước 2.** Mở file vừa tải bằng Chrome, Edge, Brave hoặc bất kỳ trình duyệt hiện đại nào.

**Bước 3.** Dán link nhúng YouTube hoặc mã `<iframe>` vào ô nhập liệu.

**Bước 4.** Nhấn chuyển đổi và lấy link YouTube mà bạn muốn sử dụng.

💡 *Mẹo nhỏ:* Bạn cũng có thể tải file HTML về và lưu lại để sử dụng bất cứ lúc nào mà không cần truy cập lại GitHub.

### Cách 2: Cài đặt Browser Extension (Chrome / Edge / Brave / Cốc Cốc)

Để sử dụng tiện ích mở rộng, hãy thực hiện theo các bước sau:

**Bước 1. Tải mã nguồn về máy**

- Truy cập repository của dự án.
- Nhấn nút **Code → Download ZIP**.
- Giải nén file ZIP vừa tải về.

**Bước 2. Mở trang quản lý tiện ích**

Truy cập đường dẫn tương ứng trên trình duyệt:

- Chrome: `chrome://extensions/`
- Edge: `edge://extensions/`
- Brave: `brave://extensions/`
- Cốc Cốc: `coccoc://extensions/`

**Bước 3. Bật Developer Mode**

Bật chế độ **Developer mode (Chế độ dành cho nhà phát triển)** ở góc trên bên phải trang quản lý tiện ích.

**Bước 4. Cài đặt tiện ích**

- Nhấn **Load unpacked (Tải tiện ích đã giải nén)**.
- Chọn thư mục `yt-embed-finder` vừa giải nén (thư mục chứa file `manifest.json`).
- Chờ trình duyệt tải tiện ích lên.

**Bước 5. Bắt đầu sử dụng**

- Mở một website có video YouTube được nhúng.
- Nhấn biểu tượng YT Embed Converter & Finder trên thanh công cụ trình duyệt.
- Tiện ích sẽ quét và hiển thị các video tìm được.
- Chọn **Copy** để sao chép link hoặc **Open** để mở video trực tiếp trên YouTube.

🎉 Vậy là xong! Bạn đã có thể sử dụng tiện ích.

---

## 📁 Cấu trúc dự án

```text
Embed-Youtube-Extension/ # Web Tool
└── yt-embed-finder/               # Browser Extension
    ├── manifest.json
    ├── popup.html
    ├── popup.js
    ├── popup.js
    └── icons
        └── icon128.png
```

*Lưu ý: Cấu trúc trong folder bắt buộc phải theo sơ đồ trên, hoặc bạn sẽ bị búng dsai!*

---

## 🔒 Quyền riêng tư

- Web Tool lưu lịch sử chuyển đổi trực tiếp trên trình duyệt bằng LocalStorage.
- Không yêu cầu tài khoản hay đăng nhập.
- Extension chỉ phục vụ việc tìm kiếm và trích xuất link video YouTube được nhúng trên trang web.

---

## 📄 Giấy phép

Dự án được phát hành theo **MIT License**.

Bạn hoàn toàn có thể sử dụng, chỉnh sửa và chia sẻ dự án theo các điều khoản của giấy phép.

Mình thích thì mình public, quan tâm eos gì.

---

## 💙 Một chút lời nhắn

Nếu công cụ này hữu ích với bạn, đừng ngần ngại chia sẻ nó đến bạn bè nhé!

Cảm ơn bạn đã ghé thăm và sử dụng **YT Embed Converter & Finder**. Chúc bạn có những trải nghiệm thật tiện lợi! 🎬

## Feedback

Đây là 1 dự án 30 phút do mình Vibecoding bằng AI, dự án hoàn toàn ngẫu hứng và do mình nhây và thích tự tạo ra giải pháp dựa trên vấn đề. Nếu sản phẩm có vấn đề hoặc gặp lỗi trong quá trình sử dụng, vui lòng inbox vào mail: hoanghaidn63@gmail.com, hoặc bạn tự sửa đi! :D

Thánks kiu e vơ ry bo đỳ<3

--- Một sản phẩm của Hoàngg Hảii ---
