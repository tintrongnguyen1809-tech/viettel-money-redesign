import { useState } from 'react'
import Button from '../components/Button.jsx'
import './payment.css'
import AtmPayment from './AtmPayment.jsx'

const art = file => '/figma/payment/' + file
const amount = value => Number(value.replace(/[^0-9]/g, ''))
const money = value => value.toLocaleString('vi-VN') + 'đ'

function Summary({ title, rows }) {
  return <section className="pay-box"><h3>{title}</h3><dl>{rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></section>
}

export default function PaymentPage({ path }) {
  const [checked, setChecked] = useState(false)
  const [method, setMethod] = useState('qr')
  const order = history.state?.order
  if (!order) return <main className="pay-page"><p>Vui lòng chọn gói data để tiếp tục.</p><Button href="/">Về trang chủ</Button></main>
  const { plan: [name, size, days, price, saving], recipient, email, id, kind = 'data', carrier = 'VIETTEL', serviceName } = order
  const discount = email.trim() ? amount(saving) : 0
  const total = money(amount(price) - discount)
  const reference = 'VTM-' + id
  const atm = path === '/thanh-toan/atm'
  const qr = path === '/thanh-toan/qr'
  function navigate(next) {
    history.pushState({ order }, '', next)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }
  const orderTitle = kind === 'data' ? `Data ${name} (${days} ngày)` : (serviceName || name)
  const summaryRows = [
    ['Tên gói', orderTitle],
    ...(recipient ? [['Số điện thoại nhận', recipient]] : []),
    ['Số tiền', total],
    ['Mã giao dịch', id],
    ['Nội dung', reference],
  ]
  const transactionRows = kind === 'data'
    ? [
        ['Tên dịch vụ', 'Gói cước data ' + name],
        ['Nạp cho số điện thoại', recipient],
        ['Nhà mạng', carrier],
        ['Dung lượng', size],
        ['Chu kỳ', days + ' ngày'],
        ['Mã giao dịch', id],
        ['Nội dung', reference],
      ]
    : [
        ['Tên dịch vụ', serviceName || name],
        ...(recipient ? [['Nạp cho số điện thoại', recipient]] : []),
        ['Nhà mạng', carrier],
        ['Mã giao dịch', id],
        ['Nội dung', reference],
      ]
  if (path === '/thanh-toan/dang-xu-ly') return <main className="pay-success pay-processing">
    <img src={art('processing.svg')} alt="" width="180" />
    <h1>Giao dịch đang xử lý</h1>
    <p>Giao dịch của bạn đang được xử lý. Vui lòng chờ kết quả trong 3 - 5 phút.</p>
    <Summary title="Chi tiết giao dịch" rows={summaryRows} />
    <section className="pay-box processing-support"><h3>Liên hệ hỗ trợ</h3><a href="/#ho-tro">Câu hỏi thường gặp</a><b>Tổng đài: 1800 9000</b><small>Email: viettelmoney@viettel.com.vn</small></section>
    <div className="processing-actions"><Button href="/" variant="outline">Về trang chủ</Button><Button onClick={() => setChecked(true)}>Kiểm tra trạng thái</Button></div>
    {checked && <small role="status">Giao dịch demo đang được xử lý.</small>}
  </main>
  if (path === '/thanh-toan/thanh-cong') return <main className="pay-success">
    <div className="pay-banner"><img src={art('imgMinhHangDngDanhBVauDai.svg')} alt="" /><div><h2>Trải nghiệm ứng dụng Viettel Money</h2><p>Quét mã để tải ứng dụng, lưu danh bạ và nhận ưu đãi hấp dẫn.</p><img width="72" src={art('imgQrGcViettelmoneyVn.svg')} alt="QR tải ứng dụng" /></div></div>
    <img className="pay-receipt" src={art('imgEditableVectorArtwork.svg')} alt="" /><h1>Giao dịch thành công</h1>
    <Summary title="Chi tiết giao dịch" rows={summaryRows} />
    <div className="pay-receipt-note"><a href="#tai-hoa-don" onClick={e => e.preventDefault()}>↓ Tải ảnh lịch sử giao dịch về máy</a><small>(Hình lịch sử giao dịch đã tự động tải về máy)</small></div>
    <section className="pay-box processing-support"><h3>Liên hệ hỗ trợ</h3><a href="/#ho-tro">Câu hỏi thường gặp</a><b>Tổng đài: 1800 9000</b><small>Email: viettelmoney@viettel.com.vn</small></section>
    <div className="processing-actions"><Button href="/ho-so#lich-su" variant="outline">Xem lịch sử giao dịch</Button><Button href="/">Về trang chủ</Button></div>
  </main>
  return <main className="pay-page"><header><button aria-label="Quay lại" onClick={() => (qr || atm) ? navigate('/thanh-toan') : location.assign('/')}>{qr || atm ? '←' : '×'}</button><h1>Xác nhận thanh toán</h1></header>
    <div className="pay-columns"><div className="pay-stack">
      <Summary title="Thông tin giao dịch" rows={transactionRows} />
      <Summary title="Số tiền giao dịch" rows={[[ 'Số tiền / mệnh giá', price ], ['Chiết khấu', money(-discount)], ['Phí giao dịch', 'Miễn phí']]} />
      <aside className="pay-note"><b>Lưu ý quan trọng!</b><p>Nếu mua gói cước cho số thuê bao khác, hãy đảm bảo rằng chủ thuê bao hiểu và đồng ý về việc sẽ được đăng ký gói cước này.</p></aside>
    </div>{atm ? <AtmPayment onSavedCard={() => navigate('/thanh-toan/dang-xu-ly')} onBack={() => navigate('/thanh-toan')} onComplete={() => navigate('/thanh-toan/dang-xu-ly')} /> : qr ? <div><section className="pay-box pay-qr"><h2>Quét QR thanh toán</h2><p>Nhấp vào mã QR để hoàn tất thanh toán demo.</p><img width="150" src={art('imgVietqrImage1.png')} alt="VietQR" /><button aria-label="Hoàn tất thanh toán QR demo" onClick={() => navigate('/thanh-toan/thanh-cong')}><img src={art('imgRectangle1.png')} alt="QR thanh toán demo" /></button><p>Số tiền thanh toán: <b>{total}</b></p></section><button className="pay-change" onClick={() => navigate('/thanh-toan')}>← Thay đổi phương thức thanh toán khác</button></div> :
      <section className="pay-box"><h3>Phương thức thanh toán</h3>{[['qr','Thanh toán bằng QR','Quét mã bằng ứng dụng ngân hàng hoặc ví điện tử','/figma/navigation/imgArtwork17.svg'],['card','Thanh toán bằng thẻ ngân hàng','Thanh toán bằng thẻ ngân hàng','/figma/profile/33929-imgArtwork.svg']].map(([key,title,desc,icon]) => <button key={key} aria-pressed={method === key} className="pay-method" onClick={() => setMethod(key)}><img src={icon} alt="" /><span><b>{title}</b><small>{desc}</small></span></button>)}</section>}</div>
    <footer><div>Tổng tiền thanh toán <strong>{total}</strong></div>{atm ? <Button key="submit-atm" type="submit" form="atm-payment">Xác nhận</Button> : !qr && <Button key="choose-method" type="button" onClick={() => navigate(method === 'card' ? '/thanh-toan/atm' : '/thanh-toan/qr')}>Xác nhận</Button>}<a href="/">⊗ Hủy giao dịch</a></footer>
  </main>
}
