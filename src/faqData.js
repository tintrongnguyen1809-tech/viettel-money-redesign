// Nội dung FAQ: chép nguyên văn từ https://viettelmoney.vn/hoi-dap-va-tu-van/ (tab "Câu hỏi thường gặp"),
// giống hệt chữ trong Figma (FAQ Answer 1–14, khung 3081:34583). Giữ nguyên lỗi lặp từ của web gốc.
// Câu trả lời là mảng đoạn: chuỗi = chữ thường, { label, href } = đường dẫn. Xuống dòng bằng "\n".

const APP_STORE = 'https://apps.apple.com/vn/app/id1344204781?l=vi'
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.bplus.vtpay&hl=en&gl=US'
const STORE = { label: 'Địa chỉ cửa hàng', href: 'https://vietteltelecom.vn/cua-hang' }
const VIETTEL_STORE = { label: 'Địa chỉ siêu thị ViettelStore', href: 'https://viettelstore.vn/sieu-thi-gan-nhat.html' }

const tienDiDongUses = 'Tài khoản Tiền Di Động trên Viettel Money có thể vừa sử dụng để tiêu dùng viễn thông (gọi, nhắn tin, mua data...), vừa thanh toán dịch vụ (hóa đơn điện, nước, internet...) và chuyển tiền tới tài khoản các ngân hàng khác. Người dùng không sử dụng smartphone vẫn có thể dùng tài khoản Tiền Di Động thông qua USSD trên những dòng điện thoại phổ thông (feature phone) chỉ với sóng viễn thông. Với những đặc trưng của mình, Tiền Di Động trở thành giải pháp thanh toán cho các hàng hóa, dịch vụ có giá trị nhỏ, sử dụng thuận tiện ở nông thôn, khu vực vùng sâu, vùng xa, những nơi chi nhánh ngân hàng và Internet chưa phát triển mạnh.'

export const commonFaqs = [
  {
    q: 'Viettel Money là gì?',
    a: ['Viettel Money là hệ sinh thái tài chính số với đa dạng tài khoản, cho phép người dùng thực hiện mọi giao dịch chuyển, nạp, rút tiền và mua bán trực tuyến nhanh chóng, dễ dàng. Viettel Money được sử dụng được mọi lúc, mọi nơi, trên mọi thiết bị điện thoại di động mà không nhất thiết phải có tài khoản ngân hàng hay kết nối Internet (wifi/3G/4G).'],
  },
  {
    q: 'Làm thế nào để đăng ký Viettel Money?',
    a: [
      'Để đăng ký Viettel Money, bạn vui lòng thực hiện theo các bước đơn giản sau:\n\nBước 1: Tải ứng dụng Viettel Money trên kho ứng dụng.\n',
      { label: 'Tải trên kho ứng dụng App Store (IOS)', href: APP_STORE },
      ' hoặc ',
      { label: 'Tải trên kho ứng dụng Google Play Store (Android)', href: GOOGLE_PLAY },
      '\nBước 2: Mở ứng dụng Viettel Money, nhập số điện thoại đăng ký và xác thực qua mã OTP.\nBước 3: Lựa chọn dịch vụ thanh toán bạn quan tâm và hoàn tất đăng ký.\n\nĐăng ký ngay hôm nay để trải nghiệm những tiện ích của Viettel Money nhé!',
    ],
  },
  {
    q: 'Làm sao để nạp tiền vào Viettel Money?',
    a: ['Bạn có nhiều cách linh hoạt để nạp tiền vào Viettel Money, hãy chọn cách nạp tiền thuận tiện nhất cho mình trong các cách sau:\n\n- Với tài khoản ViettelPay:\n+ Nạp tiền mặt tại quầy giao dịch: Tại cửa hàng trực tiếp, Kênh giao dịch khác của Viettel (Siêu thị xuất nhập khẩu, Đại lý ủy quyền, Điểm giao dịch xã, Điểm bán, Cộng tác viên)\n+ Chuyển tiền tới từ ngân hàng khác: Lựa chọn tính năng Chuyển tiền theo số tài khoản/số thẻ từ ứng dụng Internet Banking/Mobile Banking của ngân hàng khác (ngân hàng nhận MB).\nSố tài khoản ViettelPay bạn có thể tìm thấy tại Tại màn hình trang chủ → nhấn vào Avatar (hình đại diện) → Tài khoản Viettel Money → ViettelPay\n\n- Với tài khoản Mobile Money:\n+ Nạp tiền mặt tại quầy giao dịch Viettel : Tại cửa hàng trực tiếp, Kênh giao dịch khác của Viettel (Siêu thị xuất nhập khẩu, Đại lý ủy quyền, Điểm giao dịch xã, Điểm bán, Cộng tác viên) trên toàn quốc.\n+ Chuyển tiền tới từ ngân hàng khác: Lựa chọn tính năng Chuyển tiền theo số tài khoản từ ứng dụng Internet Banking/Mobile Banking của ngân hàng khác (ngân hàng nhận Viettel Money, số tài khoản nhận: số điện thoại đăng ký Viettel Money).'],
  },
  {
    q: 'Tôi muốn đổi thông tin cá nhân trên Viettel Money được không?',
    a: ['Thông tin trên dịch vụ Viettel Money được định danh và cập nhật theo giấy tờ tùy thân của bạn, trường hợp cần thay đổi hay cập nhật thông tin, bạn vui lòng mang theo giấy tờ tùy thân định danh trên tài khoản tới cửa hàng Viettel để được nhân viên hỗ trợ. Chi tiết cửa hàng bạn có thể tìm kiếm tại đường dẫn dưới đây:\n', STORE, '\n', VIETTEL_STORE],
  },
  {
    q: 'Các cách rút tiền từ Viettel Money?',
    a: ['Khách hàng có thể rút tiền trong tài khoản ViettelPay/ Tiền Di Động theo 1 trong 3 cách sau:\n- Cách 1: Rút tiền tại các điểm giao dịch Viettel. (chỉ áp dụng cho tài khoản Tiền Di Động)\n- Cách 2: Rút tiền tại cây ATM MB bằng mã (Chỉ áp dụng tài khoản ViettelPay).\n- Cách 3: Rút tiền tại cây ATM ngân hàng bằng thẻ vật lý ViettelPay (Chỉ áp dụng tài khoản ViettelPay).\n- Ngoài 03 cách trên Khách hàng cũng có thể chuyển khoản đến tài khoản khác để rút tiền.'],
  },
  {
    q: 'Làm thế nào để chuyển tiền từ ngân hàng khác tới Viettel Money?',
    a: ['Để chuyển tiền đến Viettel Money, khách hàng thao tác:\n\n☑️Chuyển tiền tới tài khoản ViettelPay, thao tác theo 3 bước:\n1. Tại app ngân hàng chọn "Chuyển khoản đến số tài khoản/ số thẻ"\n2. Chọn ngân hàng nhận là ngân hàng MB, và nhập số tài khoản ViettelPay (dải 16-19 số lấy trong mục cá nhân)\n3. Chọn số tiền và xác nhận hoàn thành giao dịch.\n\n☑️ Chuyển tiền đến tài khoản Tiền Di Động, thao tác theo 3 bước:\n1. Tại app ngân hàng chọn "Chuyển khoản đến số tài khoản/ số thẻ"\n2. Chọn ngân hàng nhận là Viettel Money và nhập số điện thoại đăng ký tài khoản Tiền Di Động\n3. Chọn số tiền và xác nhận hoàn thành giao dịch.'],
  },
  {
    q: 'Tài khoản Tiền Di Động là gì?',
    a: ['Tài khoản Tiền Di Động (hay còn gọi là tài khoản Tiền Di Động) là tài khoản viễn thông thanh toán cho các hàng hóa, dịch vụ có giá trị nhỏ. Bên cạnh tài khoản ViettelPay, tài khoản Tiền Di Động là một nguồn tài khoản của hệ sinh thái Viettel Money. Lưu ý: Tài khoản Tiền Di Động không phải tài khoản gốc của sim. Tiền trong tài khoản Tiền Di Động tách biệt với tài khoản gốc (chỉ tiêu dùng các dịch vụ viễn thông).'],
  },
  { q: 'Tài khoản Tiền Di Động dùng để làm gì?', a: [tienDiDongUses] },
  // Web gốc dùng cùng một câu trả lời cho câu 8 và 9.
  { q: 'Ưu điểm của tài khoản Tiền Di Động?', a: [tienDiDongUses] },
  {
    q: 'Ai có thể sử dụng tài khoản Tiền Di Động?',
    a: ['Để sử dụng tài khoản Tiền Di Động trên Viettel Money, bạn cần đăng ký số thuê bao di động của mình với Viettel và được Viettel định danh, xác thực theo các quy định Pháp luật về đăng ký thuê bao di động. Lưu ý: mỗi khách hàng chỉ có thể sử dụng 01 tài khoản Tiền Di Động tại Viettel tại cùng một thời điểm.'],
  },
  {
    q: 'Hướng dẫn cách tra cứu địa chỉ cửa hàng Viettel gần nhất?',
    a: ['Để chủ động tra cứu danh sách địa chỉ Siêu thị/Cửa hàng trực tiếp của Viettel. Bạn vui lòng truy cập đường dẫn sau:\n', STORE, '\n', VIETTEL_STORE],
  },
  {
    q: 'Tôi muốn đổi số thuê bao đăng ký Viettel Money?',
    a: ['Để thay đổi số điện thoại đăng ký tài khoản Viettel Money, bạn vui lòng mang theo giấy tờ tùy thân bản gốc ra cửa hàng trực tiếp/siêu thị Viettel để được hỗ trợ hủy, tất toán tài khoản cũ và đăng ký lại dịch vụ với số thuê bao mới. Chi tiết thông tin liên hệ, địa chỉ cửa hàng gần nhất bạn tra cứu tại đường dẫn dưới đây nhé!\n', STORE, '\n', VIETTEL_STORE],
  },
  {
    q: 'Thời gian làm việc của cửa hàng Viettel?',
    a: ['Cửa hàng trực tiếp Viettel có thời gian làm việc khác nhau theo từng địa phương, mở cửa cả vào thứ 7, chủ nhật, ngày lễ. Siêu thị Viettel Store hoạt động từ 08h00 tới 22h00 các ngày trong tuần. Chi tiết thông tin liên hệ, địa chỉ cửa hàng gần nhất bạn tra cứu tại đường dẫn dưới đây nhé!\n', STORE, '\n', VIETTEL_STORE],
  },
  {
    q: 'Đăng ký làm điểm bán, cộng tác viên Viettel?',
    a: ['Bạn vui lòng mang theo giấy tờ tùy thân bản gốc ra cửa hàng trực tiếp Viettel để được hỗ trợ thông tin về dịch vụ ViettelPay Pro - ứng dụng chuyên biệt dành cho các Đại lý, điểm bán của Viettel, giúp người sử dụng thực hiện các giao dịch cho Khách hàng một cách nhanh chóng, an toàn, đơn giản, mọi lúc mọi nơi. Chi tiết thông tin liên hệ, địa chỉ cửa hàng gần nhất bạn tra cứu tại đường dẫn dưới đây nhé!\n', STORE],
  },
]

// 19 chủ đề ở menu trái của web gốc (thứ tự = số tab trong ?tab=X của viettelmoney.vn).
export const faqTopics = [
  'Câu hỏi thường gặp', 'Gói ưu đãi', 'Tài khoản Tiền Di Động', 'Đăng ký, định danh', 'Cập nhật sinh trắc học',
  'Liên kết ngân hàng', 'Nạp, rút tiền', 'Chuyển tiền', 'Thanh toán Hóa đơn', 'Tài chính', 'Bảo hiểm', 'Nộp học phí',
  'Viễn thông', 'Mua sắm giải trí', 'Thẻ ATM ViettelPay', 'Quản lý ứng dụng và tài khoản', 'Đi lại, du lịch',
  'An toàn và bảo mật', 'Chương trình khuyến mại',
]

export const OFFICIAL_FAQ_URL = 'https://viettelmoney.vn/hoi-dap-va-tu-van/'
export const FAQ_PAGE_PATH = '/cau-hoi-thuong-gap'
