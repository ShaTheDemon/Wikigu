# Wiki Cổ Chân Nhân (Ảnh Tông)

Trang tra cứu tĩnh cho anh em: vật phẩm, hiệu ứng, sát chiêu theo hệ, hướng dẫn.

## Đăng lên GitHub Pages
1. Tạo repo mới trên GitHub (ví dụ `wiki`), giải nén zip này và tải **toàn bộ nội dung bên trong thư mục `wiki`** lên gốc repo (`index.html` phải nằm ở gốc, kèm `data.json`, `effects.json`, `moves.json`, `pages.json`, `names.json`, thư mục `g/` và file `.nojekyll`).
2. Vào **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm Save.
3. Đợi 1 đến 2 phút, trang chạy tại `https://<tên-github>.github.io/<tên-repo>/`.

## Lưu ý
- Trang đọc dữ liệu bằng `fetch`, nên không mở được bằng cách bấm đúp `index.html` trên máy. Dùng GitHub Pages hoặc chạy `python3 -m http.server` trong thư mục này rồi mở `http://localhost:8000`.
- Có nút chuyển ngôn ngữ VI / EN / 中 và trang Luyện chế (tra công thức theo thành phẩm hoặc nguyên liệu).
- Tra cứu, lọc, sát chiêu theo hệ, hiệu ứng và hướng dẫn chạy bình thường.
- **Sửa trang trực tiếp, ghi chú cộng đồng và Forum chỉ hoạt động khi mở trang trên claude.ai** (cần cơ sở dữ liệu của claude.ai). Trên GitHub Pages các phần này chỉ hiển thị, không lưu được.
- Muốn sửa nội dung hướng dẫn trên GitHub: sửa trực tiếp file trong thư mục `g/` (HTML đơn giản), danh sách trang nằm trong `pages.json`.
- Cần tên miền đẹp: Settings → Pages → Custom domain (nếu có tên miền riêng).
