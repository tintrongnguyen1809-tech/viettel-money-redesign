import { useEffect, useRef, useState } from 'react'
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
  const [qrLoading, setQrLoading] = useState(false)
  const [qrSeconds, setQrSeconds] = useState(15 * 60)
  const cancelDialog = useRef(null)
  const order = history.state?.order
  const qr = path === '/thanh-toan/qr'
  const atm = path === '/thanh-toan/atm'

  useEffect(() => {
    if (!qr) return
    setQrSeconds(15 * 60)
    const timer = setInterval(() => {
      setQrSeconds(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [qr])

  useEffect(() => {
    if (!qrLoading) return
    const timer = setTimeout(() => {
      setQrLoading(false)
      if (order) {
        history.pushState({ order }, '', '/thanh-toan/qr')
        window.dispatchEvent(new PopStateEvent('popstate'))
        window.scrollTo(0, 0)
      }
    }, 850)
    return () => clearTimeout(timer)
  }, [qrLoading, order])

  if (!order) return <main className="pay-page"><p>Vui lòng chọn gói data để tiếp tục.</p><Button href="/">Về trang chủ</Button></main>
  const { plan: [name, size, days, price, saving], recipient, email, id, kind = 'data', carrier = 'VIETTEL', serviceName } = order
  const discount = email.trim() ? amount(saving) : 0
  const total = money(amount(price) - discount)
  const reference = 'VTM-' + id
  const countdownText = `${String(Math.floor(qrSeconds / 60)).padStart(2, '0')}:${String(qrSeconds % 60).padStart(2, '0')}`
  function navigate(next) {
    history.pushState({ order }, '', next)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }
  function startQrFlow() {
    setMethod('qr')
    setQrLoading(true)
  }
  function openCancelDialog() {
    cancelDialog.current?.showModal()
  }
  function closeCancelDialog() {
    cancelDialog.current?.close()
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
  if (path === '/thanh-toan/dang-xu-ly') return <main className="pay-success-page">
    <div className="pay-web-banner">
      <div className="pay-web-banner-inner">
        <img width="54" height="54" src={art('imgQrGcViettelmoneyVn.svg')} alt="QR tải ứng dụng" />
        <div>
          <p className="pay-web-banner-title">Trải nghiệm ứng dụng <strong>Viettel Money</strong></p>
          <p className="pay-web-banner-desc">Quét mã để tải ứng dụng, lưu danh bạ và nhận ưu đãi hấp dẫn.</p>
        </div>
      </div>
    </div>
    <section className="pay-success pay-success-result pay-processing">
      <div className="pay-status-head">
        <img className="pay-receipt" src={art('processing.svg')} alt="" width="240" height="160" />
        <h1>Giao dịch đang xử lý</h1>
        <p>Giao dịch của bạn đang được xử lý. Vui lòng chờ kết quả trong 3 - 5 phút.</p>
      </div>
      <Summary title="Chi tiết giao dịch" rows={summaryRows} />
      <section className="pay-support-card">
        <h3>Liên hệ hỗ trợ</h3>
        <a href="/#ho-tro">Câu hỏi thường gặp</a>
        <b>Tổng đài: 1800 9000</b>
        <small>Email: viettelmoney@viettel.com.vn</small>
      </section>
      <div className="processing-actions">
        <Button href="/" variant="outline">Về trang chủ</Button>
        <Button onClick={() => setChecked(true)}>Kiểm tra trạng thái</Button>
      </div>
      {checked && <small role="status">Giao dịch demo đang được xử lý.</small>}
    </section>
  </main>
  if (path === '/thanh-toan/thanh-cong') return <main className="pay-success-page">
    <div className="pay-web-banner">
      <div className="pay-web-banner-inner">
        <img width="54" height="54" src={art('imgQrGcViettelmoneyVn.svg')} alt="QR tải ứng dụng" />
        <div>
          <p className="pay-web-banner-title">Trải nghiệm ứng dụng <strong>Viettel Money</strong></p>
          <p className="pay-web-banner-desc">Quét mã để tải ứng dụng, lưu danh bạ và nhận ưu đãi hấp dẫn.</p>
        </div>
      </div>
    </div>
    <section className="pay-success pay-success-result">
      <div className="pay-status-head">
        <img className="pay-receipt" src={art('imgEditableVectorArtwork.svg')} alt="" width="240" height="160" />
        <h1>Giao dịch thành công</h1>
      </div>
      <Summary title="Chi tiết giao dịch" rows={summaryRows} />
      <div className="pay-receipt-note">
        <a href="#tai-hoa-don" onClick={e => e.preventDefault()}>
          <img src={art('download-red.svg')} alt="" width="24" height="24" />
          <span>Tải ảnh lịch sử giao dịch về máy</span>
        </a>
        <small>(Hình lịch sử giao dịch đã tự động tải về máy)</small>
      </div>
      <section className="pay-support-card">
        <h3>Liên hệ hỗ trợ</h3>
        <a href="/#ho-tro">Câu hỏi thường gặp</a>
        <b>Tổng đài: 1800 9000</b>
        <small>Email: viettelmoney@viettel.com.vn</small>
      </section>
      <div className="processing-actions">
        <Button href="/ho-so#lich-su" variant="outline">Xem lịch sử giao dịch</Button>
        <Button href="/">Về trang chủ</Button>
      </div>
    </section>
  </main>
  return <main className={`pay-page ${qrLoading ? 'is-loading' : ''}`}>
    {qrLoading && (
      <div className="pay-loading-overlay" role="status" aria-live="polite" aria-label="Đang tải màn hình thanh toán QR">
        <span className="pay-loading-spinner" />
      </div>
    )}
    <header><button aria-label={qr || atm ? 'Quay lại' : 'Hủy giao dịch'} onClick={() => (qr || atm) ? navigate('/thanh-toan') : openCancelDialog()}>{qr || atm ? '←' : '×'}</button><h1>Xác nhận thanh toán</h1></header>
    <div className="pay-columns"><div className="pay-stack">
      <Summary title="Thông tin giao dịch" rows={transactionRows} />
      <Summary title="Số tiền giao dịch" rows={[[ 'Số tiền / mệnh giá', price ], ['Chiết khấu', money(-discount)], ['Phí giao dịch', 'Miễn phí']]} />
      <aside className="pay-note"><b>Lưu ý quan trọng!</b><p>Nếu mua gói cước cho số thuê bao khác, hãy đảm bảo rằng chủ thuê bao hiểu và đồng ý về việc sẽ được đăng ký gói cước này.</p></aside>
    </div>{atm ? <AtmPayment onSavedCard={() => navigate('/thanh-toan/dang-xu-ly')} onBack={() => navigate('/thanh-toan')} onComplete={() => navigate('/thanh-toan/dang-xu-ly')} /> : qr ? <div className="pay-qr-col">
      <section className="pay-box pay-qr">
        <h2>Quét QR thanh toán</h2>
        <p className="pay-qr-subtitle">Mở ứng dụng ngân hàng và quét mã dưới đây để thanh toán</p>
        <img width="155" src={art('imgVietqrImage1.png')} alt="VietQR" />
        <button type="button" aria-label="Hoàn tất thanh toán QR demo" onClick={() => navigate('/thanh-toan/thanh-cong')}>
          <img src={art('imgRectangle1.png')} alt="QR thanh toán demo" />
        </button>
        <div className="pay-qr-row">
          <span>Thông tin tài khoản:</span>
          <strong className="pay-qr-bank">
            <img src={art('icon-viettinbank.png')} alt="" width="24" height="24" />
            VIETINBANK - 6VDS01007003021
          </strong>
        </div>
        <div className="pay-qr-row">
          <span>Số tiền thanh toán:</span>
          <strong className="pay-qr-amount">{total}</strong>
        </div>
        <div className="pay-qr-row">
          <span>Thời gian hiệu lực:</span>
          <span className="pay-qr-expiry">
            <strong className="pay-qr-timer">{countdownText}</strong> phút
          </span>
        </div>
      </section>
      <button type="button" className="pay-change" onClick={() => navigate('/thanh-toan')}>
        <img src={art('arrow-left.svg')} alt="" width="20" height="20" />
        <span>Thay đổi phương thức thanh toán khác</span>
      </button>
    </div> :
      <section className="pay-box"><h3>Phương thức thanh toán</h3>{[['qr','Thanh toán bằng QR','Quét mã bằng ứng dụng ngân hàng hoặc ví điện tử','/figma/navigation/imgArtwork17.svg'],['card','Thanh toán bằng thẻ ngân hàng','Thanh toán bằng thẻ ngân hàng','/figma/profile/33929-imgArtwork.svg']].map(([key,title,desc,icon]) => <button key={key} aria-pressed={method === key} className="pay-method" onClick={() => key === 'qr' ? startQrFlow() : setMethod(key)}><img src={icon} alt="" /><span><b>{title}</b><small>{desc}</small></span></button>)}</section>}</div>
    <footer><div>Tổng tiền thanh toán <strong>{total}</strong></div>{atm ? <Button key="submit-atm" type="submit" form="atm-payment">Xác nhận</Button> : !qr && <Button key="choose-method" type="button" onClick={() => method === 'card' ? navigate('/thanh-toan/atm') : startQrFlow()}>Xác nhận</Button>}<button type="button" className="pay-cancel-link" onClick={openCancelDialog}>⊗ Hủy giao dịch</button></footer>
    <dialog
      ref={cancelDialog}
      className="pay-cancel-dialog"
      aria-labelledby="cancel-dialog-title"
      onClick={e => { if (e.target === cancelDialog.current) closeCancelDialog() }}
    >
      <div className="pay-cancel-head">
        <span aria-hidden="true" />
        <h2 id="cancel-dialog-title">Xác nhận hủy giao dịch?</h2>
        <button type="button" className="pay-cancel-close" aria-label="Tiếp tục thanh toán" onClick={closeCancelDialog}>×</button>
      </div>
      <p>
        Quá trình thanh toán {kind === 'data' ? <>gói cước <strong>{name}</strong></> : <strong>{orderTitle}</strong>}
        {recipient ? <> cho thuê bao <strong>{recipient.replace(/\D/g, '').replace(/^(\d{4})(\d{3})(\d{3})$/, '$1-$2-$3')}</strong></> : null}
        {' '}sẽ bị hủy. Bạn chắc chắn chứ.
      </p>
      <div className="pay-cancel-actions">
        <a className="button button--outline" href="/">Đồng ý hủy</a>
        <Button type="button" onClick={closeCancelDialog}>Tiếp tục thanh toán</Button>
      </div>
      <button type="button" className="pay-cancel-edit" onClick={() => { closeCancelDialog(); history.back() }}>
        Quay lại sửa thông tin
      </button>
    </dialog>
  </main>
}
