import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import './packageDetail.css'
import { getDemoEmail, isDemoSignedIn } from '../demoSession.js'

export default function PackageDetail({ plan, phone, carrier = 'VIETTEL', onClose, onPurchase }) {
  const [email, setEmail] = useState(() => isDemoSignedIn() ? getDemoEmail() : '')
  const [loading, setLoading] = useState(false)
  const ref = useRef(null)
  const [recipient, setRecipient] = useState(phone)
  const [name, size, days, price, discount] = plan
  useEffect(() => { ref.current.showModal() }, [])
  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => onPurchase({ kind: 'data', plan, recipient, carrier, email }), 500)
    return () => clearTimeout(timer)
  }, [loading, onPurchase, plan, recipient, email])
  return <dialog ref={ref} className="package-detail" aria-labelledby="package-title" onClose={onClose}>
    <header><span className="package-detail-icon" aria-hidden="true"><span className="package-detail-icon-frame"><img src="/figma/navigation/imgImage12.png" alt="" /></span></span><h2 id="package-title">{name}</h2>
      <button className="guide-close" aria-label="Đóng" onClick={() => ref.current.close()}>×</button>
    </header>
    <section className="package-summary">
      <div>Thông tin gói cước<div className="package-notes">Chu kỳ: {days} ngày<br />Tiện ích:
        <ul><li>Data: {size}{name === '7N_TMDT' && ' - 5GB/ngày'}</li>
          {name === '7N_TMDT' && <><li>Miễn phí nhắn tin nội mạng</li><li>Nội mạng: Miễn phí thoại 10 phút/cuộc và SMS</li><li>Ngoại mạng: Miễn phí thoại 35 phút</li><li>Miễn phí xem truyền hình trên ứng dụng TV360</li></>}
        </ul>Lưu ý:<br />Nếu đã đăng ký gia hạn trên Viettel Money, vui lòng thực hiện hủy gia hạn trên Viettel Money.
        <br />GÓI CƯỚC KHÔNG THỂ HỦY GIA HẠN TRÊN SMS GỬI 191
        <ul><li>Gói cước đang sử dụng có thể hủy và bị thay thế bằng gói cước mới sau khi mua</li></ul>
      </div></div>
      <aside><dl>{[['Tên gói cước', name], ['Dung lượng', size], ['Giá gói cước', price], ['Chu kỳ', days + ' ngày']].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <strong className="email-saving">Nhập email giảm {discount}</strong></aside>
    </section>
    <form onSubmit={e => { e.preventDefault(); setLoading(true) }}>
      <label className="detail-phone">Số điện thoại đăng ký dịch vụ (*)<input disabled={loading} type="tel" inputMode="numeric" pattern="[0-9]{10}" required value={recipient} onChange={e => setRecipient(e.target.value)} /></label>
      <input disabled={loading} value={email} onChange={e => setEmail(e.target.value)} type="email" aria-label="Địa chỉ email" placeholder="Nhập địa chỉ email" />
      <small>ⓘ Nhận hóa đơn và giảm {discount} cho đơn hàng của bạn khi nhập email</small>
      <Button type="submit" disabled={loading}>{loading ? <><span className="pay-spinner" />Đang xử lý…</> : "Mua ngay"}</Button>
    </form>
  </dialog>
}
