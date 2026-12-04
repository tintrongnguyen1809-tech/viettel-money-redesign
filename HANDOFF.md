# Bàn giao viettel-money-redesign

**Điểm tiếp tục ngày 03/12/2026:** Luồng chọn thẻ đã lưu → Giao dịch đang xử lý vừa được sửa và build thành công. Việc đầu tiên là thử lại hai lần bấm Xác nhận trên trình duyệt. Chưa có kết quả kiểm tra đầu cuối cho thay đổi này.

## Mục tiêu và quy ước

Website demo cho nhóm 4 người học và trình bày thiết kế Viettel Money. React 19, Vite 7, JavaScript/JSX, CSS, npm và package-lock.json. Roboto và Inter dùng Fontsource; tiêu đề dùng FS Magistral khi máy có font, nếu thiếu sẽ fallback sang Roboto. Chưa có webfont FS Magistral được cấp phép trong dự án.

Bám frame và tài nguyên được giao; nếu thiếu thông số, hỏi người thiết kế thay vì tự đoán. Chỉ sửa phần người dùng chỉ định. Dùng số, email, mật khẩu và thẻ **mẫu** khi thử. Không kết nối xác thực, ngân hàng hoặc thanh toán thật. Không tự commit, push hoặc deploy. Giữ Git, README và .gitignore hiện có. Quy tắc phối hợp theo [AGENTS.md](AGENTS.md).

## Chạy local

Dùng Node 20.19+ thuộc nhánh 20 hoặc Node 22.12+, chạy tại gốc repo:

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5174 --strictPort
```

Giữ terminal chạy và mở http://127.0.0.1:5174/. Nếu dùng riêng `npm run dev`, xem dòng Local trong terminal (thường 5173). Trên PowerShell có thể thay npm bằng npm.cmd. Trước đây localhost báo failed to load page khi Vite đã tắt; khởi động lại và dùng đúng cổng. Không giả định server của phiên AI trước còn chạy. Build bằng `npm run build`, xem bản build với `npm run preview`. Không có script npm test hoặc lint trong package.json.

## Bản đồ mã nguồn và những gì đã có trong code

| File | Vai trò và hành vi |
|---|---|
| src/main.jsx, src/styles.css | Điểm vào React, font, token, layout và responsive chung. Ảnh, icon, minh họa xuất từ Figma ở public/figma/. |
| src/pages/HomePage.jsx | Trang chủ và điều phối các màn theo pathname. Hero 4 banner, mũi tên vòng hai chiều (trái từ 1 về 4), dots; tiện ích nhanh, hệ sinh thái, sản phẩm, tin tức, ưu đãi, hỗ trợ. Quản lý các dialog dùng chung. |
| src/components/Button.jsx, Input.jsx, Header.jsx, Footer.jsx | Control dùng chung, navigation khách/thành viên, tìm kiếm, footer thu gọn. navigationItems.js và navigation.css chứa mục, icon và bố cục 4 dropdown hover. Một số mục con hiện cùng trỏ đến section cha trên trang chủ. |
| src/components/FloatingSupport.jsx, floating-support.css, DownloadGuide.jsx | Floating QR mở mặc định, thu gọn; mascot mở/đóng chat và gửi tin mẫu. Nút tải mở hướng dẫn với hiệu ứng quét QR. |
| src/components/QuickPurchaseForm.jsx | Mặc định Nạp Data, đổi qua Nạp ĐT/Mua thẻ ĐT. Nhập đúng 10 số và Enter để xem gói; sai giữ nguyên dữ liệu, hiện “Sai số điện thoại”. Chọn bộ lọc/gói; tên, dung lượng, chu kỳ, giá, giảm giá lấy từ cùng bộ dữ liệu packages. |
| src/components/PackageDetail.jsx, packageDetail.css | Mua ngay mở chi tiết đúng gói, điền trước số điện thoại, cho sửa và nhập email tùy chọn; focus giữ viền trung tính. Submit hợp lệ hiển thị loading 0,5 giây trước khi sang thanh toán. |
| src/pages/LoginPage.jsx, LoginSuccessPage.jsx, access.css, src/demoSession.js | /dang-nhap → OTP demo 6 số bất kỳ → loading 0,75 giây → pop-up thành công đếm ngược 3 giây → /dang-nhap-thanh-cong. Placeholder “Nhập số điện thoại của bạn”; sai độ dài thì giữ nội dung, báo “Số điện thoại của bạn không đúng”, sửa là hết lỗi. Cờ đăng nhập trong sessionStorage của tab. |
| src/pages/ProfilePage.jsx, profile.css | /ho-so dùng hash để đổi giữa hồ sơ, thẻ, lịch sử có tìm kiếm/lọc/phân trang, danh bạ và mật khẩu. Có mô phỏng xác thực email/OTP. Dropdown avatar và sidebar gọi cùng pop-up đăng xuất ở HomePage: CTA đỏ “Đăng Xuất” bên trái, “Hủy” bên phải. |
| src/pages/PaymentPage.jsx, payment.css | /thanh-toan đọc đơn từ history.state.order, không dùng React Router. Tính chiết khấu theo gói khi có email. QR → /thanh-toan/qr → nhấp ảnh QR → /thanh-toan/thanh-cong. Link mở trực tiếp thiếu order sẽ yêu cầu chọn lại gói. |
| src/pages/AtmPayment.jsx | “Thanh toán bằng thẻ ngân hàng” → Xác nhận → /thanh-toan/atm. Có phiên đăng nhập thì hiện thẻ đã lưu; khách thấy form NAPAS/VISA. Nút “Thêm thẻ ngân hàng” trong danh sách mở form. Xác nhận **thẻ đã lưu** → /thanh-toan/dang-xu-ly; **form thẻ mới** vẫn đi tới thành công. Nút đổi phương thức được căn đáy khung thẻ đã lưu. |

## Nguồn Figma

Các link dưới đây giữ file, node và sublayer; tham số phiên chia sẻ được lược bỏ. Hai file Figma khác nhau: file Copy cho yêu cầu đầu tiên, file nhóm cho các luồng về sau.

- **Nền ban đầu** — [Design system / variables](https://www.figma.com/design/OcLOBhFONI2jC0rGKLWP7k/UI-Design?node-id=1792-5935&view=variables) · [Trang chủ](https://www.figma.com/design/OcLOBhFONI2jC0rGKLWP7k/UI-Design?node-id=1020-1305)
- **Hero** — [Banner 1–4 (cả bốn link cùng frame)](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1971-17167) · [Mũi tên phải](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1971-17167&sublayer-id=I1971-17167%3B1630-8827) · [Mũi tên trái](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1971-17167&sublayer-id=I1971-17167%3B1718-9134) · [Dots](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1971-17167&sublayer-id=I1971-17167%3B1718-9133)
- **Trang chủ** — [Floating mở](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2038-2308) · [Thu gọn](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2038-2338) · [Mascot](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2319-2582) · [Chat mở](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2302-2540) · [Nhập tin](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2322-2859) · [Chat A](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2322-2906) · [Chat B](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2322-2953) · [Sản phẩm](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2370-7438)
- **Mua nhanh** — [Illustration rỗng](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2225-16456&sublayer-id=I2225-16456%3B3289-68741) · [Biểu mẫu / các tab](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=3081-32384) · [Tags](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=858-639) · [Ô nhập](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=3081-32384&sublayer-id=I3081-32384%3B1318-7591) · [Focus](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1026-1870) · [Error](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=645-8256) · [Card mặc định](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2087-6802&sublayer-id=I2087-6802%3B2066-715%3B1023-1071) · [Card chọn](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2087-6802&sublayer-id=I2087-6802%3B2066-714) · [Filter](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2087-6802&sublayer-id=I2087-6802%3B2066-705) · [Mệnh giá](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=3289-68943) · [Nhà mạng](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2098-7971) · [CTA disabled](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2098-7753) · [CTA default](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2083-17295)
- **Navigation và đăng nhập** — [Logo](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=888-714) · [Navigation variants](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=968-1123) · [Đã đăng nhập](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1414-3516) · [Dropdown tài khoản](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1788-14979) · [Nút tải](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1971-17166&sublayer-id=I1971-17166%3B968-1137) · [Hướng dẫn tải](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=3248-25974) · [Đăng nhập](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1785-11117) · [OTP](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=3081-34132) · [Pop-up thành công](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1788-16588) · [Màn thành công](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1788-11475) · [Profile Flow](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=3081-33838) · [Pop-up dùng cho đăng xuất](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1678-20895)
- **Thanh toán** — [Chi tiết gói](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1147-2678) · [Xác nhận](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1160-3286) · [Chọn QR](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1160-4033) · [QR Payment](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1252-5981) · [Thành công](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1395-9275) · [ATM Payment](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1283-3147) · [Thẻ đã lưu](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2067-14459) · [Form thẻ khách](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2397-23733) · [Nút thêm thẻ](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2067-14398) · [Form thêm thẻ](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=2397-23052) · [Payment Processing](https://www.figma.com/design/rdMHxBIzxJ6hGJLqOujQyu/UI-Nhom-1?node-id=1716-8113)

Frame hệ sinh thái (“hình 3”) có ảnh tham chiếu trong hội thoại nhưng phần link chỉ là placeholder. Banner 4 cũng có ảnh tham chiếu riêng. Nếu cần đối chiếu chi tiết, xin lại ảnh hoặc link đúng frame. Nhóm từng yêu cầu dùng [frontend-skill](https://mcpservers.org/vi/agent-skills/openai/skills/frontend-skill) khi tinh chỉnh UI.

## Bằng chứng kiểm tra

- **Đã chạy trước bàn giao:** build Vite thành công sau thay đổi Payment Processing (52 module). Đây là kiểm tra biên dịch.
- **Đã thử trên Chrome trước các thay đổi thanh toán:** OTP ở chiều rộng 1440 và 390 px, nhập thiếu chưa chuyển, đủ số hiện loading, đếm 3–2–1 rồi chuyển trang; đóng trong loading hủy chuyển trang. Đã kiểm tra lỗi số điện thoại thiếu/dư, giữ nội dung và xóa lỗi khi sửa.
- **Profile đã thử ở phiên bản cũ:** script tạo sẵn phiên demo, mở 5 mục, kiểm tra ảnh và đăng xuất. Sau đó hành vi đăng xuất đổi sang pop-up; bài kiểm tra cũ giả định đăng xuất ngay cần cập nhật trước khi dùng lại.
- **Công cụ kiểm tra cục bộ:** .npm/ có các script Chrome/CDP như otp-success-check.mjs, profile-check.mjs, purchase-check.mjs. Chúng phụ thuộc Chrome Windows và cổng local, có thể thiếu ở bản checkout khác. Việc có script không chứng minh bản hiện tại đã pass.
- **Chưa xác nhận trên trình duyệt ở bản hiện tại:** chi tiết gói → checkout, hai nhánh QR/ATM, màn processing, pop-up logout mới, vị trí/hành vi dropdown và độ sát Figma toàn bộ màn ở desktop/mobile. Phiên viết tài liệu chỉ đọc mã nguồn và danh sách script, không chạy kiểm thử lại.

## Việc tiếp theo và giới hạn đã biết

1. Đăng nhập bằng dữ liệu mẫu, quay về trang chủ. Nhập 10 số → Enter → chọn gói → Mua ngay → sửa số, thêm email → Mua ngay. Đối chiếu tên gói, người nhận và tổng tiền ở từng màn.
2. Chọn “Thanh toán bằng thẻ ngân hàng”. Kiểm tra lần bấm Xác nhận thứ nhất dừng tại danh sách thẻ; chọn thẻ thứ hai, bấm lần thứ hai mới đến “Giao dịch đang xử lý”. Kiểm tra nút đổi phương thức ở đáy khung, đặc biệt trên màn hình rộng. Nút kiểm tra trạng thái chỉ báo lại trạng thái demo; không có polling backend.
3. Kiểm tra hồi quy riêng cho khách (form thẻ mới), thành viên thêm thẻ mới, QR thành công, quay lại, hủy, tải lại trang. Thử cả có và không nhập email. Nếu phát hiện khác thiết kế, ghi lại frame, chiều rộng viewport và bước tái hiện trước khi sửa.
4. Profile dùng dữ liệu trong React state; ATM có danh sách thẻ mẫu riêng trong bộ nhớ module. Chúng chưa đồng bộ. Lịch sử giao dịch là dữ liệu mẫu, chưa ghi giao dịch vừa thực hiện. Không coi các nút “lưu” là lưu dữ liệu tài khoản bền vững.
5. Đối chiếu bằng mắt các dropdown, Banner 4, form data, frame sản phẩm/hệ sinh thái và các màn thanh toán với Figma. Chưa có xác nhận khớp từng pixel; đây là hạng mục QA, không phải lỗi đã tái hiện.
