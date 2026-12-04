import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.jsx'
import { signInDemo } from '../demoSession.js'

const layers = [
  ['Ground.svg', 70, 482, 430, 34], ['CoinsBg.svg', 16, 12, 80, 80], ['Coins.png', 33, 26, 46, 52],
  ['CardBg.svg', 404, 14, 88, 88], ['Card.png', 417, 36.5, 62, 43], ['BillBg.svg', 404, 104, 84, 84],
  ['Bill.png', 418, 119, 56, 54], ['ShieldBg.svg', 496, 118, 66, 66], ['Shield.png', 510, 129, 38, 44],
  ['Phone.png', 173, 28, 224, 385],
]

function BrandIllustration() {
  return (
    <svg viewBox="0 0 570 520" className="login-art" aria-hidden="true">
      {layers.map(([file, x, y, width, height]) => <image key={file} href={`/figma/access/${file}`} {...{ x, y, width, height }} />)}
      <image href="/figma/0-HeaderIcon.png" x="197" y="66" width="120" height="44" />
      <rect x="205" y="120" width="160" height="60" rx="14" fill="#ee0033" />
      <g fill="white" fontSize="13"><text x="218" y="143">Số dư ví</text><text x="218" y="165" fontWeight="bold">10.500.000 ₫</text></g>
      <g fontSize="12"><text x="215" y="211">Chuyển tiền</text><text x="215" y="238">Thanh toán hóa đơn</text></g>
      <image href="/figma/access/Qr.svg" x="254" y="258" width="64" height="64" />
      <image href="/figma/access/Man.png" x="4" y="110" width="193" height="390" />
      <image href="/figma/access/Woman.png" x="327" y="231" width="241" height="275" />
    </svg>
  )
}

function formatPhoneNumber(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 10)
  if (digits.length > 6) return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
  if (digits.length > 3) return `${digits.slice(0, 3)} ${digits.slice(3)}`
  return digits
}

function FloatingField({
  label,
  defaultHint,
  requiredStar = true,
  value,
  onChange,
  onClear,
  onKeyDown,
  type = 'text',
  inputMode,
  maxLength,
  error = false,
  describedBy,
  passwordToggle = false,
}) {
  const [focused, setFocused] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const isFloating = focused || Boolean(value)
  const inputType = passwordToggle ? (revealed ? 'text' : 'password') : type

  return (
    <div className="field access-field-wrap">
      {label && <span className="access-field-heading">{label}</span>}
      <label className={`access-floating-field ${isFloating ? 'is-floating' : ''} ${error ? 'has-error' : ''}`}>
        <span className="access-floating-label">
          {isFloating && requiredStar ? `${defaultHint} (*)` : defaultHint}
        </span>
        <input
          type={inputType}
          inputMode={inputMode}
          maxLength={maxLength}
          value={value}
          aria-invalid={error}
          aria-describedby={describedBy}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
        {passwordToggle ? (
          <button
            type="button"
            className="access-eye-btn"
            aria-label={revealed ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            onMouseDown={e => e.preventDefault()}
            onClick={() => setRevealed(r => !r)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
              <circle cx="12" cy="12" r="3" />
              {revealed && <path d="M4 4l16 16" />}
            </svg>
          </button>
        ) : value && onClear ? (
          <button
            type="button"
            className="access-clear-btn"
            aria-label="Xóa nội dung"
            onMouseDown={e => e.preventDefault()}
            onClick={onClear}
          >
            <img src="/figma/telecom/cross-circle.svg" alt="" />
          </button>
        ) : null}
      </label>
    </div>
  )
}

export default function LoginPage({ initialMode = 'login' }) {
  const [view, setView] = useState(initialMode)
  const [usePassword, setUsePassword] = useState(false)
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regConfirm, setRegConfirm] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [error, setError] = useState(false)
  const [pwError, setPwError] = useState(false)
  const [confirmError, setConfirmError] = useState(false)

  const otpDialog = useRef(null)
  const otpInput = useRef(null)
  const [code, setCode] = useState('')
  const [resent, setResent] = useState(false)
  const [stage, setStage] = useState('entry')
  const [countdown, setCountdown] = useState(3)

  useEffect(() => {
    setView(initialMode)
  }, [initialMode])

  useEffect(() => {
    if (stage !== 'loading') return
    const timer = setTimeout(() => {
      signInDemo()
      setCountdown(3)
      setStage('success')
    }, 750)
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

  const phoneDigits = phone.replace(/\D/g, '')
  const validPhone = /^\d{10}$/.test(phoneDigits)

  function switchView(nextView) {
    setView(nextView)
    setError(false)
    setPwError(false)
    setConfirmError(false)
    const targetPath = nextView === 'register' ? '/dang-ky' : '/dang-nhap'
    if (window.location.pathname !== targetPath) {
      history.pushState(null, '', targetPath)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }

  function closeOtp() {
    setStage('entry')
    setCode('')
    otpDialog.current.close()
  }

  function submitLogin(event) {
    event.preventDefault()
    setError(!validPhone)
    if (usePassword) {
      const hasPw = password.trim().length > 0
      setPwError(!hasPw)
      if (!validPhone || !hasPw) return
      setStage('loading')
      otpDialog.current.showModal()
      return
    }
    if (validPhone) {
      setCode('')
      setStage('entry')
      setResent(false)
      otpDialog.current.showModal()
      otpInput.current?.focus()
    }
  }

  const validRegPassword = password.length >= 6 && /[A-Za-z]/.test(password) && /\d/.test(password)
  const validConfirm = regConfirm === password && regConfirm.length > 0
  const readyRegister = validPhone && validRegPassword && validConfirm && acceptedTerms

  function submitRegister(event) {
    event.preventDefault()
    setError(!validPhone)
    setPwError(!validRegPassword)
    setConfirmError(!validConfirm)
    if (!readyRegister) return
    setStage('loading')
    otpDialog.current.showModal()
  }

  return (
    <main className="login-layout">
      <div className="login-board">
        <div>
          <img className="brand-logo" src="/figma/0-HeaderIcon.png" alt="Viettel Money" />
          <a href="/">← Về trang chủ</a>
        </div>

        {view === 'login' ? (
          <form className="login-form" onSubmit={submitLogin} noValidate>
            <h1>Đăng nhập</h1>
            <p className="login-form-subtitle">Chào mừng bạn trở lại với Viettel Money.</p>

            <FloatingField
              label="Số điện thoại"
              defaultHint="Nhập số điện thoại của bạn"
              type="tel"
              inputMode="numeric"
              maxLength={12}
              value={phone}
              error={error}
              describedBy={error ? 'login-phone-error' : undefined}
              onChange={e => {
                setPhone(formatPhoneNumber(e.target.value))
                setError(false)
              }}
              onClear={() => {
                setPhone('')
                setError(false)
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing && !usePassword) {
                  e.preventDefault()
                  e.currentTarget.form.requestSubmit()
                }
              }}
            />
            {error && (
              <small id="login-phone-error" className="access-error" role="alert">
                <img src="/figma/access/phone-error.svg" alt="" />
                Số điện thoại của bạn không đúng
              </small>
            )}

            {usePassword && (
              <>
                <FloatingField
                  label="Mật Khẩu"
                  defaultHint="Nhập mật khẩu của bạn"
                  passwordToggle
                  value={password}
                  error={pwError}
                  onChange={e => {
                    setPassword(e.target.value)
                    setPwError(false)
                  }}
                />
                {pwError && (
                  <small className="access-error" role="alert">
                    <img src="/figma/access/phone-error.svg" alt="" />
                    Vui lòng nhập mật khẩu của bạn
                  </small>
                )}
              </>
            )}

            <Button type="submit">{usePassword ? 'Đăng nhập' : 'Nhận mã OTP'}</Button>
            <span className="login-or">Hoặc</span>

            <button
              type="button"
              className="text-action login-mode-toggle"
              onClick={() => {
                setUsePassword(prev => !prev)
                setPwError(false)
              }}
            >
              {usePassword ? 'Đăng nhập bằng OTP' : 'Đăng nhập bằng mật khẩu'}
            </button>

            <p className="login-switch-link">
              Bạn chưa có tài khoản?{' '}
              <button type="button" className="text-action" onClick={() => switchView('register')}>
                Đăng ký
              </button>
            </p>
          </form>
        ) : (
          <form className="register-form" onSubmit={submitRegister} noValidate>
            <h1>Đăng ký tài khoản</h1>
            <p className="login-form-subtitle">Tạo tài khoản để bắt đầu sử dụng Viettel Money.</p>

            <FloatingField
              label="Số điện thoại (*)"
              defaultHint="Nhập số điện thoại của bạn"
              type="tel"
              inputMode="numeric"
              maxLength={12}
              value={phone}
              error={error}
              onChange={e => {
                setPhone(formatPhoneNumber(e.target.value))
                setError(false)
              }}
              onClear={() => {
                setPhone('')
                setError(false)
              }}
            />
            {error && (
              <small className="access-error" role="alert">
                <img src="/figma/access/phone-error.svg" alt="" />
                Số điện thoại của bạn không đúng
              </small>
            )}

            <FloatingField
              label="Email"
              defaultHint="Nhập địa chỉ email"
              requiredStar={false}
              type="email"
              value={regEmail}
              onChange={e => setRegEmail(e.target.value)}
              onClear={() => setRegEmail('')}
            />
            <small className="register-info-note">
              <img src="/figma/telecom/info.svg" alt="" />
              <span>Thư xác thực sẽ được gửi về email của bạn</span>
            </small>

            <FloatingField
              label="Mật khẩu (*)"
              defaultHint="Nhập mật khẩu của bạn"
              passwordToggle
              value={password}
              error={pwError}
              onChange={e => {
                setPassword(e.target.value)
                setPwError(false)
              }}
            />
            <small className={`register-pw-hint ${pwError ? 'is-error' : ''}`}>
              Tối thiểu 6 ký tự, gồm chữ và số.
            </small>

            <FloatingField
              label="Nhập lại mật khẩu (*)"
              defaultHint="Nhập lại mật khẩu mới"
              passwordToggle
              value={regConfirm}
              error={confirmError}
              onChange={e => {
                setRegConfirm(e.target.value)
                setConfirmError(false)
              }}
            />
            {confirmError && (
              <small className="access-error" role="alert">
                <img src="/figma/access/phone-error.svg" alt="" />
                Mật khẩu nhập lại chưa khớp
              </small>
            )}

            <label className="register-terms">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={e => setAcceptedTerms(e.target.checked)}
              />
              <span>
                Tôi đồng ý với <a href="#dieu-khoan" onClick={e => e.preventDefault()}>điều kiện sử dụng và chính sách</a> của Viettel Money.
              </span>
            </label>

            <Button type="submit" disabled={!readyRegister}>Đăng Ký Ngay</Button>

            <p className="register-switch-link">
              Bạn đã có tài khoản?{' '}
              <button type="button" className="text-action" onClick={() => switchView('login')}>
                Đăng nhập
              </button>
            </p>
          </form>
        )}

        <small>Thông tin của bạn được bảo mật theo chính sách Viettel Money.</small>
      </div>

      <aside className="login-brand">
        <strong>VIETTEL MONEY</strong>
        <h2>Ưu đãi mê say,<br />đăng ký ngay.</h2>
        <p>Chuyển tiền, thanh toán và khám phá ưu đãi<br /> trong hệ sinh thái Viettel Money.</p>
        <BrandIllustration />
        <a href="/#dich-vu">Khám phá tiện ích Viettel Money →</a>
      </aside>

      <dialog ref={otpDialog} className="otp-dialog" aria-labelledby="otp-title" onCancel={closeOtp}>
        {stage === 'entry' ? (
          <div className="otp-body">
            <h2 id="otp-title">Đăng nhập bằng OTP</h2>
            <button type="button" className="guide-close" aria-label="Đóng xác thực OTP" onClick={closeOtp}>×</button>
            <p>
              Nhập mã gồm 6 chữ số cho <strong>{phoneDigits.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3')}</strong>
              <br />(Lưu ý: không được chia sẻ OTP cho bất kì ai)
            </p>
            <label htmlFor="login-otp">Nhập mã OTP</label>
            <div className="otp-entry">
              <input
                id="login-otp"
                ref={otpInput}
                inputMode="numeric"
                autoComplete="off"
                value={code}
                onChange={e => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 6)
                  setCode(digits)
                  if (digits.length === 6) setStage('loading')
                }}
              />
              {Array.from({ length: 6 }, (_, index) => (
                <span key={index} aria-hidden="true" className={index === Math.min(code.length, 5) ? 'current' : ''}>
                  {code[index] || '_'}
                </span>
              ))}
            </div>
            <small role="status">{resent ? 'Đã gửi lại mã demo. Nhập 6 số bất kỳ.' : 'Bản demo: nhập 6 số bất kỳ.'}</small>
            <div>
              Chưa nhận được OTP?{' '}
              <button type="button" className="text-action" onClick={() => { setCode(''); setResent(true); otpInput.current.focus() }}>
                Gửi lại
              </button>
            </div>
            <button
              type="button"
              className="text-action"
              onClick={() => {
                closeOtp()
                setUsePassword(true)
              }}
            >
              Thử cách khác
            </button>
          </div>
        ) : (
          <div className="otp-result" aria-live="polite" aria-busy={stage === 'loading'}>
            <h2 id="otp-title">{stage === 'loading' ? 'Đang xác thực' : 'Xác thực thành công'}</h2>
            <button type="button" className="guide-close" aria-label="Đóng xác thực OTP" onClick={closeOtp}>×</button>
            {stage === 'loading' ? (
              <span className="otp-spinner" aria-label="Đang xử lý" role="status" />
            ) : (
              <>
                <span className="success-badge" aria-hidden="true">✓</span>
                <p>{view === 'register' ? 'Đăng ký thành công.' : 'Đăng nhập thành công.'} Tiếp tục sau {countdown}s</p>
              </>
            )}
          </div>
        )}
      </dialog>
    </main>
  )
}
