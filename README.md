# viettel-money-redesign

Xem [HANDOFF.md](HANDOFF.md) để tiếp tục dự án từ luồng thanh toán hiện tại, tra frame Figma và phân biệt các kiểm tra đã chạy với các mục còn chờ QA.

An interactive website demo based on our Viettel Money redesign in Figma. Built as a team learning and portfolio project, with simulated transactions.

## Chạy dự án

Cài Node.js 20.19+ (nhánh 20) hoặc 22.12 trở lên, kèm npm. Mở terminal tại thư mục gốc của repository rồi chạy:

```sh
npm ci
npm run dev
```

Mở địa chỉ `Local` mà Vite in trong terminal. Cổng mặc định là 5173. Nếu PowerShell chặn `npm.ps1`, dùng `npm.cmd ci` và `npm.cmd run dev`.

Để kiểm tra bản build và xem thử trên máy:

```sh
npm run build
npm run preview
```

## Phạm vi demo

`src/pages/HomePage.jsx` là trang chủ dành cho khách. Các component Button, Input, Header và Footer nằm trong `src/components/`. Biến màu và typography nằm trong `src/styles.css`. Ảnh và biểu tượng lấy từ frame Figma nằm trong `public/figma/`.

Thiết kế dùng FS Magistral cho tiêu đề. Nếu máy chưa cài font này, trình duyệt dùng Roboto. Vui lòng cung cấp bản webfont được phép sử dụng để hiển thị FS Magistral nhất quán.

Demo dùng dữ liệu mẫu. Tích hợp đăng nhập và thanh toán thật nằm ngoài phạm vi.
