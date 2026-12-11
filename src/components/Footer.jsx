import { useState } from 'react'
import Button from './Button.jsx'
import useMediaQuery, { MOBILE_QUERY } from '../useMediaQuery.js'

// Đường dẫn footer: trang đã có trong bản redesign thì dẫn nội bộ; còn lại dẫn tới đúng trang/tệp
// mà footer viettelmoney.vn đang dùng (đối chiếu ngày 06/12/2026).
const VM = 'https://viettelmoney.vn'
const columns = [
  [['Giới thiệu', ['Viettel Money', '/gioi-thieu']]],
  [['Sản phẩm', ['Viettel Money', '/gioi-thieu#san-pham'], ['Cổng thanh toán', `${VM}/congthanhtoan`], ['DigiGift', 'https://viettelmoney.go.link/digigiftweb']]],
  [['Dịch vụ',
    ['Viễn thông', '/dich-vu-vien-thong'],
    ['Chuyển tiền', `${VM}/danh-muc-dich-vu/chuyen-tien/`],
    ['Hóa đơn', `${VM}/danh-muc-dich-vu/hoa-don`],
    ['Tài chính', `${VM}/danh-muc-dich-vu/tai-chinh`],
    ['Bảo hiểm', `${VM}/danh-muc-dich-vu/bao-hiem`],
    ['Mua sắm, giải trí', `${VM}/danh-muc-dich-vu/mua-sam-giai-tri`],
    ['Đi lại, du lịch', `${VM}/danh-muc-dich-vu/di-lai-du-lich`],
    ['Nộp học phí', `${VM}/danh-muc-dich-vu/nop-hoc-phi`],
    ['Dịch vụ khác', `${VM}/danh-muc-dich-vu/dich-vu-khac`],
    ['Mua sắm hoàn tiền', `${VM}/mua-sam-hoan-tien`],
  ]],
  [['Hướng dẫn',
    ['Hướng dẫn chung', '/ho-tro'],
    ['Liên kết thẻ', `${VM}/huong-dan/lien-ket-the-ngan-hang/`],
    ['Nạp tiền', `${VM}/huong-dan/nap-tien-vao-viettel-money/`],
    ['Viễn thông', `${VM}/huong-dan/huong-dan-nap-dien-thoai-tren-ung-dung-viettel-money/`],
    ['Thanh toán hóa đơn', `${VM}/huong-dan/huong-dan-thanh-toan-hoa-don-tien-dien-tren-viettel-money/`],
    ['Nộp học phí', `${VM}/huong-dan/tim-truong-nop-hoc-phi/`],
    // Footer viettelmoney.vn đang trỏ mục này về cùng bài với "Thanh toán hóa đơn".
    ['Thanh toán tài chính', `${VM}/huong-dan/huong-dan-thanh-toan-hoa-don-tien-dien-tren-viettel-money/`],
    ['Mua vé', `${VM}/huong-dan/ve-may-bay/`],
    ['Mua sắm hoàn tiền', `${VM}/huong-dan/huong-dan-mua-hang-tren-trang-mua-sam-hoan-tien-viettel-money/`],
  ]],
  [['Mạng xã hội',
    ['Facebook', 'https://www.facebook.com/ViettelMoney'],
    ['Nhóm facebook', 'https://www.facebook.com/groups/Vtmoney.vn'],
    ['Youtube', 'https://www.youtube.com/channel/UCOv5y2zBfWp9gHAQsWJD2Bg'],
    ['Tiktok', 'https://www.tiktok.com/@viettelmoney'],
    ['Viber', 'https://invite.viber.com/?g2=AQAApg9RW2z74k3VJAqWIX3GJOrYmuoen7AzClvvJY5ww4hor5tB3mZwnT%2BEmGe9'],
  ], ['Hỗ trợ',
    ['Câu hỏi thường gặp', '/cau-hoi-thuong-gap'],
    ['Cửa hàng - Đại lý', `${VM}/wp-content/uploads/2024/10/DS-Diemkinhdoanh-MobileMoney.pdf`],
  ]],
]
const policies = [
  ['Thẻ vật lý', `${VM}/wp-content/uploads/Thevatly.pdf`],
  ['Biểu phí', `${VM}/wp-content/uploads/BieuphidichvuViettelMoney.pdf`],
  ['Ngân hàng hỗ trợ VietQR', `${VM}/wp-content/uploads/NganhanghotroVietQR.pdf`],
  ['Chính sách bảo vệ dữ liệu', `${VM}/wp-content/uploads/Baovedulieucanhan.pdf`],
  ['Quy chế hoạt động của Nền tảng TMĐT KDTT Viettel Money', `${VM}/wp-content/uploads/TNC-ViettelMoney.pdf`],
  ['Điều khoản sử dụng ứng dụng', `${VM}/wp-content/uploads/DieukhoansudungViettelMoney.pdf`],
]
const mechanismPolicy = `${VM}/wp-content/uploads/QCHDsanTMDTViettelMoney.pdf`
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.bplus.vtpay'
const APP_STORE = 'https://apps.apple.com/us/app/viettel-money/id1344204781'

// Trang nội bộ mở tại chỗ; trang/tệp của viettelmoney.vn và mạng xã hội mở tab mới.
function FooterLink({ href, children }) {
  const external = /^https?:/.test(href)
  return <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
}

const linkList = items => items.map(([label, href]) => <li key={label}><FooterLink href={href}>{label}</FooterLink></li>)

export default function Footer({ onDownload, initiallyExpanded = true }) {
  const [expanded, setExpanded] = useState(initiallyExpanded)
  const [openGroup, setOpenGroup] = useState(null)
  const mobile = useMediaQuery(MOBILE_QUERY)
  return (
    <footer className="site-footer" id="ho-tro">
      <button type="button" className="footer-toggle" aria-expanded={expanded} aria-controls="footer-content" onClick={() => setExpanded(!expanded)}>
        <img className="brand-logo" src="/figma/10-HeaderIcon.png" alt="Viettel Money" />
        <span>{expanded ? 'Thu gọn' : 'Mở rộng'} <img src="/figma/10-Chevron.svg" alt="" /></span>
      </button>
      <div className="container footer-content" id="footer-content" hidden={!expanded}>
        <div className="footer-groups">
          {mobile ? <div className="footer-accordion">
            {columns.flat().map(([title, ...items]) => {
              const open = openGroup === title
              const panelId = `footer-group-${title}`
              return <section key={title}>
                <h2><button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenGroup(open ? null : title)}>{title}</button></h2>
                {open && <ul id={panelId}>{linkList(items)}</ul>}
              </section>
            })}
          </div> : columns.map(column => (
            <div key={column[0][0]}>{column.map(([title, ...items]) => (
              <section key={title}><h2>{title}</h2><ul>{linkList(items)}</ul></section>
            ))}</div>
          ))}
          <div>
            <section><h2>Thông tin liên hệ</h2><ul><li><a href="tel:18009000">1800 9000</a> <small>(miễn phí)</small></li><li><a href="mailto:viettelmoney@viettel.com.vn">Email</a></li></ul></section>
            <section><h2>Tải ứng dụng</h2><div className="store-buttons">
              <Button href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer"><img src="/figma/10-IconChPlay.png" alt="" />Google Play</Button>
              <Button href={APP_STORE} target="_blank" rel="noopener noreferrer"><img src="/figma/10-IconAppStore.png" alt="" />App Store</Button>
            </div></section>
          </div>
        </div>
        <div className="footer-legal">
          <p>Chủ nền tảng: Công ty TNHH MTV Tổng Công ty Dịch vụ Tài chính số Viettel{' '}<br />
            (tên viết tắt là Tổng Công ty Dịch vụ Tài chính số Viettel),{' '}<br />
            Giấy chứng nhận đăng ký doanh nghiệp số 0111332321;{' '}<br />
            trụ sở chính tại Tầng 44-45, Tòa nhà Keangnam Hanoi Landmark Tower, Khu E6, Khu đô thị mới Cầu Giấy, Phường Yên Hòa, Thành phố Hà Nội, Việt Nam.</p>
          <p>Giấy phép cung ứng dịch vụ trung gian thanh toán số: 38/GP-NHNN{' '}<br />
            do NHNN cấp ngày 30/6/2026 cho các dịch vụ Cổng thanh toán điện tử, Dịch vụ hỗ trợ thu hộ, chi hộ, dịch vụ ví điện tử.</p>
          <div className="footer-policies">{policies.map(([label, href]) => <FooterLink key={label} href={href}>{label}</FooterLink>)}</div>
          <FooterLink href={mechanismPolicy}>Thông tin chính sách cơ chế</FooterLink>
          <div className="footer-cert"><img src="/figma/10-Image5.png" alt="Bộ Công Thương" />© Viettel Digital</div>
        </div>
      </div>
    </footer>
  )
}
