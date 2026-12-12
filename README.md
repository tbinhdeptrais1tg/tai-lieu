# Kho tài liệu sinh viên

Website tĩnh dùng Firebase (Authentication + Firestore). Gói miễn phí Spark là đủ.
Sinh viên đăng ký/đăng nhập bằng email, xem và gửi tài liệu (dạng link). Quản trị viên duyệt ở `admin.html`.

## Cài đặt
1. Vào console.firebase.google.com, tạo project.
2. Build > Authentication > bật "Email/Password".
3. Build > Firestore Database > Create database.
4. Firestore > Rules: dán nội dung file `firestore.rules`, bấm Publish.
5. Project settings > Your apps > thêm Web app, copy cấu hình vào `firebase-config.js`.
6. Đưa lên mạng: cài Firebase CLI, chạy `firebase init hosting` (thư mục public là thư mục chứa các file này), rồi `firebase deploy`. Có thể dùng hosting tĩnh khác.
7. Tạo quản trị viên: mở trang, tạo tài khoản. Vào Firestore > users > chọn tài khoản đó, đổi trường `role` từ `user` thành `admin`. Sau đó vào `admin.html`.

## Lưu ý
- Không mở file bằng cách bấm đúp trên máy (module không chạy với file://). Thử cục bộ: `npx serve`.
- Danh mục khoa, ngành nằm trong `common.js` (CATALOG), sửa được.
- Tài liệu gửi dưới dạng link (Google Drive, OneDrive). Tải tệp trực tiếp cần Firebase Storage, hiện yêu cầu nâng lên gói trả phí.
