import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import { signInDemo } from '../demoSession.js'

const layers = [
  ['Ground.svg',70,482,430,34], ['CoinsBg.svg',16,12,80,80], ['Coins.png',33,26,46,52],
  ['CardBg.svg',404,14,88,88], ['Card.png',417,36.5,62,43], ['BillBg.svg',404,104,84,84],
  ['Bill.png',418,119,56,54], ['ShieldBg.svg',496,118,66,66], ['Shield.png',510,129,38,44],
  ['Phone.png',173,28,224,385],
]

function BrandIllustration() {
  return <svg viewBox="0 0 570 520" className="login-art" aria-hidden="true">
    {layers.map(([file,x,y,width,height]) => <image key={file} href={`/figma/access/${file}`} {...{x,y,width,height}} />)}
    <image href="/figma/0-HeaderIcon.png" x="197" y="66" width="120" height="44" />
    <rect x="205" y="120" width="160" height="60" rx="14" fill="#ee0033" />
    <g fill="white" fontSize="13"><text x="218" y="143">Số dư ví</text><text x="218" y="165" fontWeight="bold">10.500.000 ₫</text></g>
    <g fontSize="12"><text x="215" y="211">Chuyển tiền</text><text x="215" y="238">Thanh toán hóa đơn</text></g>
    <image href="/figma/access/Qr.svg" x="254" y="258" width="64" height="64" />
    <image href="/figma/access/Man.png" x="4" y="110" width="193" height="390" />
    <image href="/figma/access/Woman.png" x="327" y="231" width="241" height="275" />
  </svg>
}

export default function LoginPage({ onDownload, onDemo }) {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState(false)
  const otpDialog = useRef(null)
  const otpInput = useRef(null)
  const [code, setCode] = useState('')
  const [resent, setResent] = useState(false)
  const [stage, setStage] = useState('entry')
  const [countdown, setCountdown] = useState(3)
  useEffect(() => {
    if (stage !== 'loading') return
    const timer = setTimeout(() => { signInDemo(); setCountdown(3); setStage('success') }, 750)
    return () => clearTimeout(timer)
  }, [stage])
  useEffect(() => {
    if (stage !== 'success') return
    const timer = setTimeout(() => {
      if (countdown === 1) window.location.assign('/dang-nhap-thanh-cong')
      else setCountdown(countdown - 1)
    }, 1000)
    return () => clearTimeout(timer)
  }, [stage, countdown])
  function closeOtp() {
    setStage('entry')
    setCode('')
    otpDialog.current.close()
  }
  function submit(event) {
    event.preventDefault()
    const valid = /^\d{10}$/.test(phone)
    setError(!valid)
    if (valid) {
      setCode('')
      setStage('entry')
      setResent(false)
      otpDialog.current.showModal()
      otpInput.current.focus()
    }
  }
  return <main className="login-layout">
    <div className="login-board">
      <div><img className="brand-logo" src="/figma/0-HeaderIcon.png" alt="Viettel Money" /><a href="/">← Về trang chủ</a></div>
      <form onSubmit={submit}>
        <h1>Đăng nhập</h1><p>Chào mừng bạn trở lại với Viettel Money.</p>
        <Input label="Số điện thoại" type="tel" inputMode="numeric" enterKeyHint="go" placeholder="Nhập số điện thoại của bạn" value={phone} aria-invalid={error} aria-describedby={error ? 'login-phone-error' : undefined}
          onChange={e => { setPhone(e.target.value); setError(false) }}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
              e.preventDefault()
              e.currentTarget.form.requestSubmit()
            }
          }} />
        {error && <small id="login-phone-error" role="alert"><img src="/figma/access/phone-error.svg" alt="" />Số điện thoại của bạn không đúng</small>}
        <Button type="submit">Nhận mã OTP</Button><span className="login-or">Hoặc</span>
        <Button variant="outline" onClick={onDemo}>Đăng nhập bằng mật khẩu</Button>
        <p>Bạn chưa có tài khoản? <button type="button" className="text-action" onClick={onDownload}>Đăng ký</button></p>
      </form>
      <small>Thông tin của bạn được bảo mật theo chính sách Viettel Money.</small>
    </div>
    <aside className="login-brand"><strong>VIETTEL MONEY</strong><h2>Ưu đãi mê say,<br />đăng ký ngay.</h2>
      <p>Chuyển tiền, thanh toán và khám phá ưu đãi<br /> trong hệ sinh thái Viettel Money.</p>
      <BrandIllustration /><a href="/#dich-vu">Khám phá tiện ích Viettel Money →</a>
    </aside>
    <dialog ref={otpDialog} className="otp-dialog" aria-labelledby="otp-title" onCancel={closeOtp}>
      {stage === 'entry' ? <div className="otp-body">
        <h2 id="otp-title">Đăng nhập bằng OTP</h2>
        <button type="button" className="guide-close" aria-label="Đóng xác thực OTP" onClick={closeOtp}>×</button>
        <p>Nhập mã gồm 6 chữ số cho <strong>{phone.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3')}</strong><br />(Lưu ý: không được chia sẻ OTP cho bất kì ai)</p>
        <label htmlFor="login-otp">Nhập mã OTP</label>
        <div className="otp-entry">
          <input id="login-otp" ref={otpInput} inputMode="numeric" autoComplete="off" value={code} onChange={e => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 6)
            setCode(digits)
            if (digits.length === 6) setStage('loading')
          }} />
          {Array.from({length: 6}, (_, index) => <span key={index} aria-hidden="true" className={index === Math.min(code.length, 5) ? 'current' : ''}>{code[index] || '_'}</span>)}
        </div>
        <small role="status">{resent ? 'Đã gửi lại mã demo. Nhập 6 số bất kỳ.' : 'Bản demo: nhập 6 số bất kỳ.'}</small>
        <div>Chưa nhận được OTP? <button className="text-action" onClick={() => {setCode(''); setResent(true); otpInput.current.focus()}}>Gửi lại</button></div>
        <button className="text-action" onClick={() => {closeOtp(); onDemo()}}>Thử cách khác</button>
      </div> : <div className="otp-result" aria-live="polite" aria-busy={stage === 'loading'}>
        <h2 id="otp-title">{stage === 'loading' ? 'Đang xác thực' : 'Xác thực thành công'}</h2>
        <button type="button" className="guide-close" aria-label="Đóng xác thực OTP" onClick={closeOtp}>×</button>
        {stage === 'loading' ? <span className="otp-spinner" aria-label="Đang xử lý" role="status" /> : <>
          <span className="success-badge" aria-hidden="true">✓</span>
          <p>Đăng nhập thành công. Tiếp tục quá trình thanh toán sau {countdown}s</p>
        </>}
      </div>}
    </dialog>
  </main>
}
