import { useState } from 'react'
import { isDemoSignedIn } from '../demoSession.js'
import Input from '../components/Input.jsx'
import Button from '../components/Button.jsx'

// Only masked demo card labels survive navigation. Never retain input credentials.
const savedCards = ['4738', '5613']

function formatCardNumber(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 19)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiry(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`
  return digits
}

export default function AtmPayment({ onBack, onComplete, onSavedCard }) {
  const [editing, setEditing] = useState(() => !isDemoSignedIn())
  const [selected, select] = useState(0)
  const [network, setNetwork] = useState('NAPAS')
  const [remember, setRemember] = useState(true)
  const [cardNumber, setCardNumber] = useState('')
  const [holderName, setHolderName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [errors, setErrors] = useState({})

  function clearError(field) {
    setErrors(prev => (prev[field] ? { ...prev, [field]: '' } : prev))
  }

  function validateFields() {
    const next = {}
    const cardDigits = cardNumber.replace(/\D/g, '')
    if (cardDigits.length < 16 || cardDigits.length > 19) {
      next.number = 'Vui lòng nhập đủ 16–19 chữ số thẻ'
    }
    if (!/^[A-Za-z]+( [A-Za-z]+)*$/.test(holderName.trim())) {
      next.holder = 'Vui lòng nhập tên chủ thẻ (không dấu)'
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      next.expiry = 'Vui lòng nhập đủ ngày hết hạn (MM/YY)'
    }
    if (!/^\d{3}$/.test(cvv)) {
      next.cvv = 'Vui lòng nhập đủ 3 chữ số CVV'
    }
    return next
  }

  function submit(event) {
    event.preventDefault()
    if (!editing) {
      onSavedCard()
      return
    }
    const nextErrors = validateFields()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    if (remember && isDemoSignedIn()) {
      const suffix = cardNumber.replace(/\D/g, '').slice(-4)
      if (suffix && !savedCards.includes(suffix)) savedCards.push(suffix)
    }
    onComplete()
  }

  return (
    <form className="pay-box atm-form" id="atm-payment" autoComplete="off" noValidate onSubmit={submit}>
      {editing ? <>
        <h3>Thông tin thẻ ngân hàng</h3>
        <div className="card-type-tabs">{['NAPAS', 'VISA'].map(type => <button type="button" key={type} aria-pressed={network === type} onClick={() => setNetwork(type)}>{type}</button>)}</div>
        <div className="bank-preview">
          <div><span>THẺ NGÂN HÀNG</span><b>{network === 'NAPAS' ? 'napas' : 'VISA'}</b></div>
          <img src={'/figma/profile/' + (network === 'NAPAS' ? '33970' : '33938') + '-imgGroup.svg'} alt="" />
          <strong>••••　••••　••••　••••</strong>
          <span>TEN CHU THE</span>
        </div>

        <div className="atm-field-group">
          <Input
            name="number"
            label="Số thẻ"
            placeholder="Nhập số thẻ ngân hàng"
            inputMode="numeric"
            value={cardNumber}
            maxLength={23}
            aria-invalid={Boolean(errors.number)}
            onChange={e => {
              setCardNumber(formatCardNumber(e.target.value))
              clearError('number')
            }}
            onBlur={() => {
              const digits = cardNumber.replace(/\D/g, '')
              if (digits.length > 0 && digits.length < 16) {
                setErrors(prev => ({ ...prev, number: 'Vui lòng nhập đủ 16–19 chữ số thẻ' }))
              }
            }}
          />
          {errors.number && <small className="atm-error" role="alert">{errors.number}</small>}
        </div>

        <div className="atm-field-group">
          <Input
            label="Tên chủ thẻ"
            placeholder="Nhập tên in trên thẻ (không dấu)"
            value={holderName}
            aria-invalid={Boolean(errors.holder)}
            onChange={e => {
              setHolderName(e.target.value)
              clearError('holder')
            }}
          />
          {errors.holder && <small className="atm-error" role="alert">{errors.holder}</small>}
        </div>

        <div className="card-expiry">
          <div className="atm-field-group">
            <Input
              label="Ngày hết hạn"
              placeholder="MM/YY"
              inputMode="numeric"
              value={expiry}
              maxLength={5}
              aria-invalid={Boolean(errors.expiry)}
              onChange={e => {
                setExpiry(formatExpiry(e.target.value))
                clearError('expiry')
              }}
              onBlur={() => {
                if (expiry.length > 0 && !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
                  setErrors(prev => ({ ...prev, expiry: 'Vui lòng nhập đủ ngày hết hạn (MM/YY)' }))
                }
              }}
            />
            {errors.expiry && <small className="atm-error" role="alert">{errors.expiry}</small>}
          </div>
          <div className="atm-field-group">
            <Input
              label="Số CVV"
              placeholder="XXX"
              type="password"
              inputMode="numeric"
              value={cvv}
              maxLength={3}
              aria-invalid={Boolean(errors.cvv)}
              onChange={e => {
                setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))
                clearError('cvv')
              }}
              onBlur={() => {
                if (cvv.length > 0 && cvv.length < 3) {
                  setErrors(prev => ({ ...prev, cvv: 'Vui lòng nhập đủ 3 chữ số CVV' }))
                }
              }}
            />
            {errors.cvv && <small className="atm-error" role="alert">{errors.cvv}</small>}
          </div>
        </div>

        <label className="atm-save">
          <input type="checkbox" role="switch" checked={remember} onChange={e => setRemember(e.target.checked)} />
          Lưu thẻ thanh toán cho lần sau
        </label>
      </> : (
        <div className="saved-cards">
          <h3>Thẻ đã lưu ({savedCards.length})</h3>
          {savedCards.map((suffix, i) => (
            <button type="button" className="saved-card" key={suffix} aria-pressed={selected === i} onClick={() => select(i)}>
              <img src="/figma/profile/33929-imgArtwork.svg" alt="" />
              <span><strong>**** {suffix}</strong><small>NGUYEN VAN TIN</small></span>
              {selected === i && <img className="card-selected" src="/figma/profile/33929-imgVuesaxLinearTickCircle.svg" alt="Đã chọn" />}
            </button>
          ))}
          <Button variant="outline" onClick={() => setEditing(true)}>＋　Thêm thẻ ngân hàng</Button>
        </div>
      )}
      <Button variant="outline" onClick={onBack}>←　Thay đổi phương thức thanh toán khác</Button>
    </form>
  )
}
