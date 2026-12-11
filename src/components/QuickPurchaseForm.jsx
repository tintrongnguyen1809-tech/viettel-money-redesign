import { useState } from 'react'
import PackageDetail from './PackageDetail.jsx'
import Button from './Button.jsx'
import Input from './Input.jsx'
import { demoPhoneNumber, isDemoSignedIn } from '../demoSession.js'

const packages = [
  ['7N_TMDT', '35GB', 7, '70.000đ', '2.700đ'],
  ['DW165', '90GB', 30, '165.000đ', '4.950đ'],
  ['5G15DW', '7GB', 1, '15.000đ', '450đ'],
  ['5G85DW', '65GB', 7, '85.000đ', '2.550đ'],
]
const amounts = ['10.000đ', '20.000đ', '50.000đ', '100.000đ', '200.000đ', '300.000đ', '500.000đ']

function Choices({ label, options, selected, onSelect, variant = 'amount' }) {
  return <fieldset className={`purchase-options purchase-options--${variant}`} aria-label={label}>
    {variant !== 'filter' && <legend>{label}</legend>}
    <div className="purchase-choice-row">{options.map(option => (
      <button type="button" key={option} aria-pressed={option === selected} onClick={() => onSelect(option)}>
        {variant === 'carrier' && <img src={`/figma/carrier-${option.toLowerCase()}.png`} alt="" />}
        {option}
      </button>
    ))}</div>
  </fieldset>
}

function formatPhoneNumber(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 10)
  if (digits.length > 6) return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
  if (digits.length > 3) return `${digits.slice(0, 3)} ${digits.slice(3)}`
  return digits
}

export default function QuickPurchaseForm({ service, onDemo }) {
  const isData = service === 'Nạp data'
  const isCard = service === 'Mua Thẻ ĐT'
  const signedIn = isDemoSignedIn()
  const initialPhone = signedIn ? formatPhoneNumber(demoPhoneNumber) : ''
  const [phone, setPhone] = useState(initialPhone)
  const [phoneFocused, setPhoneFocused] = useState(false)
  const [error, setError] = useState(false)
  const [confirmed, setConfirmed] = useState(signedIn && isData)
  const [carrier, setCarrier] = useState('')
  const [choice, setChoice] = useState(signedIn && isData ? packages[0][0] : '')
  const [group, setGroup] = useState('Gói đề xuất')
  const phoneDigits = phone.replace(/\D/g, '')
  const valid = /^\d{10}$/.test(phoneDigits)
  const [detail, setDetail] = useState(null)
  const ready = Boolean(choice && (isCard ? carrier : valid && (!isData || confirmed)))

  function confirmPhone() {
    setError(!valid)
    setConfirmed(valid)
  }

  return <><form className="quick-purchase" onSubmit={event => { event.preventDefault(); if (!ready) return; if (isData) setDetail(packages.find(([name]) => name === choice)); else onDemo() }}>
    {isCard && <Choices variant="carrier" label="Chọn nhà mạng" options={['Viettel', 'MobiFone', 'Vinaphone']} selected={carrier} onSelect={setCarrier} />}
    {!isCard && <>
      <div className="field quick-phone-group">
        <span>{isData ? 'Điền SĐT để mua gói (*)' : 'Điền thông tin'}</span>
        <label className={`quick-floating-field ${phoneFocused || phone ? 'is-floating' : ''} ${error ? 'has-error' : ''}`}>
          <span className="quick-floating-label">
            {phoneFocused || phone ? 'Nhập số điện thoại của bạn (*)' : 'Nhập số điện thoại của bạn'}
          </span>
          <input
            type="tel"
            inputMode="numeric"
            maxLength={12}
            value={phone}
            aria-invalid={error}
            aria-describedby={error ? 'purchase-phone-error' : undefined}
            onFocus={() => setPhoneFocused(true)}
            onBlur={() => setPhoneFocused(false)}
            onChange={event => {
              setPhone(formatPhoneNumber(event.target.value))
              setError(false)
              setConfirmed(false)
              if (isData) setChoice('')
            }}
            onKeyDown={event => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                event.preventDefault()
                confirmPhone()
              }
            }}
          />
          {phone && (
            <button
              type="button"
              className="quick-clear-btn"
              aria-label="Xóa số điện thoại"
              onMouseDown={e => e.preventDefault()}
              onClick={() => {
                setPhone('')
                setError(false)
                setConfirmed(false)
                if (isData) setChoice('')
              }}
            >
              <img src="/figma/telecom/cross-circle.svg" alt="" />
            </button>
          )}
        </label>
      </div>
      {error && <small id="purchase-phone-error" role="alert">Sai số điện thoại</small>}
    </>}
    {isData && !confirmed && <div className="service-feedback">
      <img src="/figma/topup-empty.svg" alt="" />
      <p>Chưa tìm thấy gói cước phù hợp, vui lòng nhập số điện thoại</p>
    </div>}
    {isData && confirmed && <>
      <Choices variant="filter" label="Chọn gói data" options={['Gói đề xuất', 'Gói ngày', 'Gói tuần']} selected={group} onSelect={value => { setGroup(value); setChoice('') }} />
      <h3 className="purchase-group-title">{group}</h3>
      <div className="purchase-plans">{packages.filter(([, , days]) => group === 'Gói đề xuất' || days === (group === 'Gói ngày' ? 1 : 7)).map(([name, size, days, price, discount]) =>
        <button type="button" key={name} aria-pressed={choice === name} onClick={() => setChoice(name)}>
          <span className="plan-hot">Hot</span>
          <strong>{name}</strong>
          <span className="plan-details">
            <span className="plan-capacity"><b>{size}</b><small>{days} ngày</small></span>
            <span className="plan-price"><b>{price}</b><small>Giảm: <em>{discount}</em></small></span>
          </span>
        </button>)}</div>
    </>}
    {!isData && <Choices label="Chọn mệnh giá" options={amounts} selected={choice} onSelect={setChoice} />}
    <Button type="submit" disabled={!ready}>{ready ? 'Mua ngay' : isCard && !carrier ? 'Vui lòng chọn nhà mạng' : isData && confirmed ? 'Vui lòng chọn gói' : !isCard && !valid ? 'Vui lòng nhập số điện thoại' : isData ? 'Vui lòng nhập số điện thoại' : 'Vui lòng chọn mệnh giá'}</Button>
  </form>{detail && <PackageDetail plan={detail} phone={phoneDigits} onClose={() => setDetail(null)} onPurchase={order => { history.pushState({ order: { ...order, id: crypto.randomUUID().slice(0, 8).toUpperCase() } }, '', '/thanh-toan'); window.dispatchEvent(new PopStateEvent('popstate')); window.scrollTo(0, 0) }} />}</>
}
