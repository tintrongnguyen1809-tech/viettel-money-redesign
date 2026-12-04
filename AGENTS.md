# Quy tắc phát triển

- Dùng npm và giữ `package-lock.json` đồng bộ với `package.json`. Chạy `npm ci` sau khi nhận thay đổi về dependencies.
- Hai người làm giao diện có thể chia theo phần việc. Một người phụ trách màu sắc, typography, Button, Input, Header và Footer. Người còn lại phụ trách bố cục và dữ liệu mẫu của trang chủ trong `src/pages/HomePage.jsx`. Thống nhất tên và props của component trước khi ghép.
- Khi triển khai design system, đặt component dùng chung trong `src/components/` và định nghĩa biến CSS cho màu, font và cỡ chữ theo Figma. Tái sử dụng component và biến có sẵn khi dựng trang.
- Bám theo frame Figma và tài nguyên đã được cung cấp. Nếu thiếu thông số, font, ảnh hoặc trạng thái tương tác, ghi rõ phần còn thiếu và trao đổi với người phụ trách thiết kế.
- Dùng dữ liệu mẫu cho demo. Giữ thông tin cá nhân, thông tin xác thực và kết nối đăng nhập hoặc thanh toán thật ngoài dự án.
- Dùng nhánh riêng cho mỗi phần việc và thống nhất trước khi cùng sửa một file dùng chung. Chạy `npm run build` và kiểm tra trang chủ ở các kích thước có frame Figma trước khi bàn giao.
- Agent chỉ commit, push hoặc deploy khi người dùng yêu cầu.
