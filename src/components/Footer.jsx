import { useState } from 'react'
import Button from './Button.jsx'
import useMediaQuery, { MOBILE_QUERY } from '../useMediaQuery.js'

const columns = [
  [['Giới thiệu', 'Viettel Money']],
  [['Sản phẩm', 'Viettel Money', 'Cổng thanh toán', 'DigiGift']],
  [['Dịch vụ', 'Viễn thông', 'Chuyển tiền', 'Hóa đơn', 'Tài chính', 'Bảo hiểm', 'Mua sắm, giải trí', 'Đi lại, du lịch', 'Nộp học phí', 'Dịch vụ khác', 'Mua sắm hoàn tiền']],
  [['Hướng dẫn', 'Hướng dẫn chung', 'Liên kết thẻ', 'Nạp tiền', 'Viễn thông', 'Thanh toán hóa đơn', 'Nộp học phí', 'Thanh toán tài chính', 'Mua vé', 'Mua sắm hoàn tiền']],
  [['Mạng xã hội', 'Facebook', 'Nhóm facebook', 'Youtube', 'Tiktok', 'Viber'], ['Hỗ trợ', 'Câu hỏi thường gặp', 'Cửa hàng - Đại lý']],
]
const policies = ['Thẻ vật lý', 'Biểu phí', 'Ngân hàng hỗ trợ VietQR', 'Chính sách bảo vệ dữ liệu', 'Quy chế hoạt động của Nền tảng TMĐT KDTT Viettel Money', 'Điều khoản sử dụng ứng dụng']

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
                {open && <ul id={panelId}>{items.map(item => <li key={item}>{item}</li>)}</ul>}
              </section>
            })}
          </div> : columns.map(column => (
            <div key={column[0][0]}>{column.map(([title, ...items]) => (
              <section key={title}><h2>{title}</h2><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></section>
            ))}</div>
          ))}
          <div>
            <section><h2>Thông tin liên hệ</h2><ul><li><a href="tel:18009000">1800 9000</a> <small>(miễn phí)</small></li><li>Email</li></ul></section>
            <section><h2>Tải ứng dụng</h2><div className="store-buttons">
              <Button href="https://apps.apple.com/us/app/viettel-money/id1344204781" target="_blank" rel="noopener noreferrer"><img src="/figma/10-IconChPlay.png" alt="" />Google Play</Button>
              <Button href="https://apps.apple.com/us/app/viettel-money/id1344204781" target="_blank" rel="noopener noreferrer"><img src="/figma/10-IconAppStore.png" alt="" />App Store</Button>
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
          <div className="footer-policies">{policies.map(policy => <u key={policy}>{policy}</u>)}</div>
          <u>Thông tin chính sách cơ chế</u>
          <div className="footer-cert"><img src="/figma/10-Image5.png" alt="Bộ Công Thương" />© Viettel Digital</div>
        </div>
      </div>
    </footer>
  )
}
