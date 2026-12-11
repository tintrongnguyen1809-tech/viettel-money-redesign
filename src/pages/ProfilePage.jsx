import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.jsx'
import { getDemoEmail, saveDemoEmail } from '../demoSession.js'
import Input from '../components/Input.jsx'
import { isDemoSignedIn } from '../demoSession.js'
import './profile.css'

const asset = (name) => `/figma/profile/${name}.svg`
const sections = [
  ['thong-tin', 'Hồ sơ', 'ProfileCircle'],
  ['thanh-toan', 'Phương thức thanh toán', 'CardAdd'],
  ['lich-su', 'Lịch sử giao dịch', 'MoneyTime'],
  ['danh-ba', 'Danh bạ nạp tiền', 'Book'],
  ['mat-khau', 'Đổi mật khẩu', 'PasswordCheck'],
]
const titles = ['Thông tin', 'Thêm phương thức thanh toán', 'Lịch sử giao dịch', 'Danh bạ nạp tiền', 'Đổi mật khẩu']
const currentTab = () => sections.some(([id]) => id === location.hash.slice(1)) ? location.hash.slice(1) : 'thong-tin'

function Modal({ title, children, onClose, className = '' }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  return <dialog ref={ref} className={`profile-modal ${className}`} aria-label={title} onCancel={onClose} onClick={e => { if (e.target === ref.current) onClose() }}>
    <h2>{title}</h2><button type="button" className="guide-close" aria-label="Đóng" onClick={onClose}>×</button>{children}
  </dialog>
}

function VerifyChange({ onClose, onVerified }) {
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [resent, setResent] = useState(false)
  useEffect(() => {
    if (!busy) return
    const timer = setTimeout(onVerified, 750)
    return () => clearTimeout(timer)
  }, [busy, onVerified])
  return <Modal title="Xác thực OTP" onClose={onClose} className="profile-otp">
    {busy ? <span className="otp-spinner" role="status" aria-label="Đang xác thực" /> : <>
      <p>Nhập mã gồm 6 chữ số cho <strong>090-123-4567</strong><br />(Lưu ý: không được chia sẻ OTP cho bất kì ai)</p>
      <label htmlFor="profile-otp">Nhập mã OTP</label>
      <div className="otp-entry"><input id="profile-otp" autoFocus inputMode="numeric" autoComplete="off" value={code} onChange={e => { const v = e.target.value.replace(/\D/g, '').slice(0, 6); setCode(v); if (v.length === 6) setBusy(true) }} />
        {Array.from({ length: 6 }, (_, i) => <span key={i} aria-hidden="true">{code[i] || '_'}</span>)}
      </div>
      <small>{resent ? 'Đã gửi lại mã demo.' : 'Bản demo: nhập 6 số bất kỳ.'}</small>
      <p>Chưa nhận được OTP? <button className="text-action" onClick={() => { setResent(true); setCode(''); document.getElementById('profile-otp').focus() }}>Gửi lại</button></p>
    </>}
  </Modal>
}

function PasswordField({ label, value, onChange, hint }) {
  const [visible, setVisible] = useState(false)
  return <div className="password-control"><Input label={label} placeholder={label === 'Nhập mật khẩu cũ' ? 'Nhập lại mật khẩu cũ' : 'Nhập lại mật khẩu mới'} type={visible ? 'text' : 'password'} value={value} onChange={onChange} required autoComplete="off" />
    <button className="password-eye" type="button" aria-label={`${visible ? 'Ẩn' : 'Hiện'} ${label.replace(/^Nhập /, '').toLowerCase()}`} aria-pressed={visible} onClick={() => setVisible(!visible)}>{/* Figma Atoms: vuesax/linear/eye-slash khi đang ẩn, vuesax/linear/eye khi đang hiện */}<img src={asset(visible ? 'eye' : 'eye-slash')} alt="" /></button>
    {hint && <small>{hint}</small>}
  </div>
}

function ChangePassword({ onVerify }) {
  const [values, setValues] = useState(['', '', ''])
  const [error, setError] = useState('')
  return <form className="profile-form password-form" onSubmit={e => {
    e.preventDefault()
    if (!/^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(values[1])) return setError('Mật khẩu mới cần tối thiểu 6 ký tự, gồm chữ và số.')
    if (values[1] !== values[2]) return setError('Mật khẩu nhập lại không khớp.')
    if (values[0] === values[1]) return setError('Mật khẩu mới phải khác mật khẩu cũ.')
    onVerify(() => { setValues(['', '', '']); setError('') })
  }}>
    {['Nhập mật khẩu cũ', 'Nhập mật khẩu mới', 'Nhập lại mật khẩu mới'].map((label, i) => <PasswordField key={label} label={label} value={values[i]} hint={i === 1 ? 'Tối thiểu 6 ký tự, gồm chữ và số.' : undefined} onChange={e => { setValues(values.map((v, j) => i === j ? e.target.value : v)); setError('') }} />)}
    {error && <small className="profile-error" role="alert">{error}</small>}
    <Button type="submit">Lưu thay đổi</Button>
  </form>
}

function Contacts({ contacts, setContacts, onSaved }) {
  const [draft, setDraft] = useState(contacts)
  const [nickname, setNickname] = useState('Nguyễn Văn Tín')
  const [error, setError] = useState('')
  const edit = (id, key, value) => { setDraft(draft.map(c => c.id === id ? { ...c, [key]: value } : c)); setError('') }
  return <form className="contacts-form" onSubmit={e => {
    e.preventDefault()
    if (draft.some(c => !/^\d{10}$/.test(c.phone.replaceAll('-', '')) || !c.name.trim())) return setError('Nhập đủ 10 số điện thoại và tên gợi nhớ cho mỗi thuê bao.')
    if (new Set(draft.map(c => c.phone.replaceAll('-', ''))).size !== draft.length) return setError('Số điện thoại trong danh bạ bị trùng.')
    setContacts(draft); onSaved('Đã lưu danh bạ demo.')
  }}>
    <h2>Thuê bao chính <span>(Không thể thay đổi thuê bao này)</span></h2>
    <div className="contact-row"><Input label="Số điện thoại" value="090-123-4567" disabled /><div className="contact-name"><Input label="Tên gợi nhớ" value={nickname} onChange={e => setNickname(e.target.value)} /><img src={asset('34081-imgVuesaxLinearProfileCircle')} alt="" /></div></div>
    <h2>Thuê bao trong danh bạ</h2>
    {draft.map((contact, i) => <div className="contact-item" key={contact.id}>
      <div className="contact-row"><Input label={`Thuê bao ${i + 1}`} value={contact.phone} inputMode="tel" onChange={e => edit(contact.id, 'phone', e.target.value)} /><div className="contact-name"><Input label="Tên gợi nhớ" value={contact.name} onChange={e => edit(contact.id, 'name', e.target.value)} /><img src={asset('34081-imgVuesaxLinearProfileCircle1')} alt="" /></div></div>
      <button type="button" className="text-action remove-contact" onClick={() => setDraft(draft.filter(c => c.id !== contact.id))}>× &nbsp;Xóa thuê bao</button>
    </div>)}
    <Button variant="outline" disabled={draft.length >= 3} onClick={() => setDraft([...draft, { id: Date.now(), phone: '', name: '' }])}><img src={asset('34081-imgVuesaxLinearAdd')} alt="" />Thêm số điện thoại giao dịch <span>(Tối đa 3)</span></Button>
    {error && <small role="alert" className="profile-error">{error}</small>}
    <Button type="submit" className="profile-save">Lưu thay đổi</Button>
  </form>
}

function AddCard({ onClose, onSave }) {
  const [type, setType] = useState('NAPAS')
  const [values, setValues] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [isDefault, setDefault] = useState(false)
  const [error, setError] = useState('')
  const change = key => e => { setValues({ ...values, [key]: e.target.value }); setError('') }
  return <Modal title="Thông tin thẻ ngân hàng" onClose={onClose} className="bank-card-modal">
    <form onSubmit={e => {
      e.preventDefault()
      if (!/^\d{16,19}$/.test(values.number.replaceAll(' ', '')) || !/^[A-Za-z ]{2,}$/.test(values.name) || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.expiry) || !/^\d{3}$/.test(values.cvv)) return setError('Kiểm tra số thẻ, tên không dấu, hạn MM/YY và CVV 3 số.')
      onSave({ id: Date.now(), last4: values.number.slice(-4), name: values.name.toUpperCase(), type }, isDefault)
    }}>
      <div className="card-type-tabs" role="tablist" aria-label="Loại thẻ">{['NAPAS', 'VISA'].map(t => <button key={t} type="button" role="tab" aria-selected={type === t} onClick={() => setType(t)}>{t}</button>)}</div>
      <div className="bank-preview"><div><span>THẺ NGÂN HÀNG</span><b>{type === 'NAPAS' ? 'napas' : type}</b></div><img src={asset(`${type === 'VISA' ? '33938' : '33970'}-imgGroup`)} alt="" /><strong>•••• &nbsp;•••• &nbsp;•••• &nbsp;{values.number.slice(-4) || '••••'}</strong><span>{values.name.toUpperCase() || 'TEN CHU THE'}</span></div>
      <Input label="Số thẻ" placeholder="Nhập số thẻ ngân hàng" inputMode="numeric" autoComplete="off" value={values.number} onChange={change('number')} required />
      <Input label="Tên chủ thẻ" placeholder="Nhập tên in trên thẻ (không dấu)" value={values.name} onChange={change('name')} autoComplete="off" required />
      <div className="card-expiry"><Input label="Ngày hết hạn" placeholder="MM/YY" value={values.expiry} onChange={change('expiry')} required /><Input label="Số CVV" placeholder="XXX" type="password" inputMode="numeric" autoComplete="off" value={values.cvv} onChange={change('cvv')} required /></div>
      <label className="default-card"><input type="checkbox" checked={isDefault} onChange={e => setDefault(e.target.checked)} />Đặt làm phương thức mặc định</label>
      {error && <small className="profile-error" role="alert">{error}</small>}
      <small className="demo-note">Dùng thông tin thẻ mẫu. Không liên kết ngân hàng thật.</small>
      <Button type="submit" variant={type === 'NAPAS' ? 'outline' : 'primary'}>Lưu thẻ</Button>
    </form>
  </Modal>
}

function PaymentMethods({ cards, setCards, selected, setSelected, onSaved }) {
  const [adding, setAdding] = useState(false)
  return <><div className="saved-cards"><h2>Thẻ đã lưu ({cards.length})</h2>
    {cards.map(card => <button className="saved-card" key={card.id} aria-pressed={card.id === selected} onClick={() => setSelected(card.id)}><img src={asset('33929-imgArtwork')} alt="" /><span><strong>**** {card.last4}</strong><small>{card.name}</small></span>{card.id === selected && <img className="card-selected" src={asset('33929-imgVuesaxLinearTickCircle')} alt="Đã chọn" />}</button>)}
    <Button variant="outline" onClick={() => setAdding(true)}><img src={asset('33929-imgVuesaxLinearAdd')} alt="" />Thêm thẻ ngân hàng</Button>
  </div>{adding && <AddCard onClose={() => setAdding(false)} onSave={(card, makeDefault) => { setCards([...cards, card]); if (makeDefault) setSelected(card.id); setAdding(false); onSaved('Đã lưu thẻ demo.') }} />}</>
}

const transactionKinds = ['data', 'failed', 'failed', 'data', 'card', 'pending', 'failed', 'data']
const transactionRows = Array.from({ length: 40 }, (_, i) => ({ id: `VM261107${String(1234 + i).padStart(6, '0')}`, kind: transactionKinds[i % 8], month: i < 8 ? '11' : i < 24 ? '10' : '09' }))
const transactionInfo = {
  data: { service: 'Mua gói Data', detail: 'ST120K', amount: '120.000đ', state: 'Thành công', action: 'Mua lại', icon: 'data' },
  failed: { service: 'Nạp điện thoại', detail: 'Viettel · 500.000đ', amount: '100.000đ', state: 'Thất bại', action: 'Thanh toán lại', icon: 'card' },
  card: { service: 'Mua thẻ điện thoại', detail: 'Viettel · 500.000đ', amount: '100.000đ', state: 'Thành công', action: 'Xem mã thẻ', icon: 'card' },
  pending: { service: 'Nạp điện thoại', detail: 'Mệnh giá 100.000đ', amount: '100.000đ', state: 'Đang xử lý', action: 'Xem chi tiết giao dịch', icon: 'phone' },
}
const serviceOptions = ['Mua gói Data', 'Nạp điện thoại', 'Mua thẻ điện thoại']
const statusOptions = [
  { label: 'Hoàn thành', match: 'Thành công' },
  { label: 'Đang xử lý', match: 'Đang xử lý' },
  { label: 'Thất bại', match: 'Thất bại' },
]
const timeOptions = [
  { label: '3 ngày trước', months: ['11'] },
  { label: '7 ngày trước', months: ['11'] },
  { label: '15 ngày trước', months: ['11'] },
  { label: '30 ngày trước', months: ['11'] },
  { label: '90 ngày trước', months: ['11', '10', '09'] },
]

function formatDateDMY(date) {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}/${month}/${date.getFullYear()}`
}

function parseDateDMY(value) {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value.trim())
  if (!match) return null
  const day = Number(match[1])
  const month = Number(match[2])
  const year = Number(match[3])
  const parsed = new Date(year, month - 1, day)
  if (parsed.getFullYear() !== year || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) return null
  return parsed
}

function getMonthCells(year, month) {
  const firstDay = new Date(year, month, 1)
  const startOffset = (firstDay.getDay() + 6) % 7
  const totalDays = new Date(year, month + 1, 0).getDate()
  const totalCells = Math.ceil((startOffset + totalDays) / 7) * 7
  return Array.from({ length: totalCells }, (_, idx) => {
    const date = new Date(year, month, idx - startOffset + 1)
    return { date, currentMonth: date.getMonth() === month }
  })
}

function MonthCalendar({ selectedDate, today, onSelect }) {
  const initial = selectedDate || today
  const [viewYear, setViewYear] = useState(initial.getFullYear())
  const [viewMonth, setViewMonth] = useState(initial.getMonth())

  useEffect(() => {
    if (!selectedDate) return
    setViewYear(selectedDate.getFullYear())
    setViewMonth(selectedDate.getMonth())
  }, [selectedDate])

  function shiftMonth(delta) {
    const next = new Date(viewYear, viewMonth + delta, 1)
    setViewYear(next.getFullYear())
    setViewMonth(next.getMonth())
  }

  const cells = getMonthCells(viewYear, viewMonth)
  const selectedKey = selectedDate ? formatDateDMY(selectedDate) : ''
  const todayKey = formatDateDMY(today)

  return (
    <div className="filter-calendar" role="region" aria-label="Chọn ngày trong tháng">
      <div className="filter-calendar-head">
        <button type="button" aria-label="Tháng trước" onClick={() => shiftMonth(-1)}>‹</button>
        <strong>Tháng {viewMonth + 1}, {viewYear}</strong>
        <button type="button" aria-label="Tháng sau" onClick={() => shiftMonth(1)}>›</button>
      </div>
      <div className="filter-calendar-weekdays">
        {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(d => <span key={d}>{d}</span>)}
      </div>
      <div className="filter-calendar-grid">
        {cells.map(({ date, currentMonth }) => {
          const key = formatDateDMY(date)
          const isSelected = key === selectedKey
          const isToday = key === todayKey
          return (
            <button
              key={key}
              type="button"
              className={`filter-calendar-day ${currentMonth ? '' : 'is-outside'} ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''}`}
              onClick={() => onSelect(date)}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function FilterCheckbox({ checked, label, onToggle }) {
  return (
    <label className="filter-checkbox-row">
      <input type="checkbox" checked={checked} onChange={onToggle} />
      <span className="filter-checkbox-box" aria-hidden="true">
        {checked && (
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path d="M1.5 5L5.2 8.5L12.5 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span>{label}</span>
    </label>
  )
}

function History({ onSaved }) {
  const [query, setQuery] = useState('')
  const [openFilter, setOpenFilter] = useState(null)
  const [applied, setApplied] = useState({ service: [], status: [], time: [] })
  const [draft, setDraft] = useState({ service: [], status: [], time: [] })
  const [today, setToday] = useState(() => new Date())
  const [fromEdited, setFromEdited] = useState(false)
  const [dateDraft, setDateDraft] = useState(() => ({ from: formatDateDMY(new Date()), to: '' }))
  const [appliedDate, setAppliedDate] = useState({ from: '', fromActive: false, to: '' })
  const [activeDateField, setActiveDateField] = useState(null)
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState(null)
  const filterBarRef = useRef(null)
  const dateWrapRef = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      setToday(now)
      setDateDraft(prev => (fromEdited ? prev : { ...prev, from: formatDateDMY(now) }))
    }, 30000)
    return () => clearInterval(timer)
  }, [fromEdited])

  useEffect(() => {
    if (!openFilter) return
    const onPointerDown = event => {
      if (filterBarRef.current && !filterBarRef.current.contains(event.target)) {
        setOpenFilter(null)
        setActiveDateField(null)
        return
      }
      if (activeDateField && dateWrapRef.current && !dateWrapRef.current.contains(event.target)) {
        setActiveDateField(null)
      }
    }
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        if (activeDateField) setActiveDateField(null)
        else setOpenFilter(null)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openFilter, activeDateField])

  function togglePopover(key) {
    if (openFilter === key) {
      setOpenFilter(null)
      setActiveDateField(null)
      return
    }
    setDraft(prev => ({ ...prev, [key]: applied[key] }))
    if (key === 'time') {
      const now = new Date()
      setToday(now)
      setDateDraft({
        from: appliedDate.fromActive ? appliedDate.from : formatDateDMY(now),
        to: appliedDate.to,
      })
      setFromEdited(appliedDate.fromActive)
      setActiveDateField(null)
    }
    setOpenFilter(key)
  }

  function toggleDraftItem(key, value) {
    setDraft(prev => {
      const list = prev[key]
      const next = list.includes(value) ? list.filter(item => item !== value) : [...list, value]
      return { ...prev, [key]: next }
    })
  }

  function clearFilter(key) {
    setDraft(prev => ({ ...prev, [key]: [] }))
    setApplied(prev => ({ ...prev, [key]: [] }))
    if (key === 'time') {
      const now = new Date()
      setToday(now)
      setFromEdited(false)
      setDateDraft({ from: formatDateDMY(now), to: '' })
      setAppliedDate({ from: '', fromActive: false, to: '' })
      setActiveDateField(null)
    }
    setPage(1)
    setOpenFilter(null)
  }

  function applyFilter(key) {
    setApplied(prev => ({ ...prev, [key]: draft[key] }))
    if (key === 'time') {
      setAppliedDate({
        from: dateDraft.from,
        fromActive: fromEdited,
        to: dateDraft.to,
      })
      setActiveDateField(null)
    }
    setPage(1)
    setOpenFilter(null)
  }

  const allowedMonths = applied.time.length
    ? new Set(applied.time.flatMap(label => timeOptions.find(opt => opt.label === label)?.months || []))
    : null
  const fromDateBound = appliedDate.fromActive ? parseDateDMY(appliedDate.from) : null
  const toDateBound = appliedDate.to ? parseDateDMY(appliedDate.to) : null

  const rows = transactionRows.filter(r => {
    const info = transactionInfo[r.kind]
    const matchQuery = r.id.toLowerCase().includes(query.toLowerCase())
    const matchService = !applied.service.length || applied.service.includes(info.service)
    const matchStatus = !applied.status.length || applied.status.some(label => statusOptions.find(opt => opt.label === label)?.match === info.state)
    const matchTime = !allowedMonths || allowedMonths.has(r.month)
    const rowDate = new Date(2026, Number(r.month) - 1, 7)
    const matchFrom = !fromDateBound || rowDate >= fromDateBound
    const matchTo = !toDateBound || rowDate <= toDateBound
    return matchQuery && matchService && matchStatus && matchTime && matchFrom && matchTo
  })
  const pages = Math.max(1, Math.ceil(rows.length / 8))

  return <div className="history-content">
    <div className="history-search"><img src={asset('34024-imgVuesaxLinearSearchNormal')} alt="" /><input aria-label="Nhập mã giao dịch" placeholder="Nhập mã giao dịch" value={query} onChange={e => { setQuery(e.target.value); setPage(1) }} /></div>
    <div className="history-filters" ref={filterBarRef}>
      {[
        { key: 'service', label: 'Dịch vụ', title: 'Lọc Dịch Vụ' },
        { key: 'status', label: 'Trạng thái', title: 'Lọc Trạng Thái' },
        { key: 'time', label: 'Thời gian', title: 'Lọc Thời Gian' },
      ].map(({ key, label, title }) => {
        const chosen = key === 'time'
          ? applied.time.length > 0 || appliedDate.fromActive || Boolean(appliedDate.to)
          : applied[key].length > 0
        const expanded = openFilter === key
        return (
          <div className="history-filter" key={key}>
            <button
              type="button"
              className={`history-filter-chip ${chosen ? 'is-chosen' : ''}`}
              aria-expanded={expanded}
              onClick={() => togglePopover(key)}
            >
              <span>{label}</span>
              <img
                src={chosen ? '/figma/profile/filter-arrow-down-active.svg' : '/figma/profile/filter-arrow-down.svg'}
                alt=""
                width="24"
                height="24"
              />
            </button>
            {expanded && (
              <div className="history-filter-popover" role="dialog" aria-label={title}>
                <h3>{title}</h3>
                {key === 'time' && (
                  <div className="filter-date-wrap" ref={dateWrapRef}>
                    <div className="filter-date-range">
                      <label className={`filter-date-box ${activeDateField === 'from' ? 'is-focused' : ''}`}>
                        <div>
                          <small>Từ ngày</small>
                          <input
                            type="text"
                            aria-label="Từ ngày"
                            placeholder="dd/mm/yyyy"
                            value={dateDraft.from}
                            onFocus={() => setActiveDateField('from')}
                            onClick={() => setActiveDateField('from')}
                            onChange={e => {
                              setFromEdited(true)
                              setDateDraft(prev => ({ ...prev, from: e.target.value }))
                            }}
                          />
                        </div>
                        <img src="/figma/profile/filter-arrow-down-muted.svg" alt="" width="24" height="24" />
                      </label>
                      <label className={`filter-date-box ${activeDateField === 'to' ? 'is-focused' : ''}`}>
                        <div>
                          <small>Đến ngày</small>
                          <input
                            type="text"
                            aria-label="Đến ngày"
                            placeholder="Hôm nay"
                            value={dateDraft.to}
                            onFocus={() => setActiveDateField('to')}
                            onClick={() => setActiveDateField('to')}
                            onChange={e => setDateDraft(prev => ({ ...prev, to: e.target.value }))}
                          />
                        </div>
                        <img src="/figma/profile/filter-arrow-down-muted.svg" alt="" width="24" height="24" />
                      </label>
                    </div>
                    {activeDateField && (
                      <MonthCalendar
                        selectedDate={parseDateDMY(dateDraft[activeDateField])}
                        today={today}
                        onSelect={picked => {
                          const formatted = formatDateDMY(picked)
                          if (activeDateField === 'from') setFromEdited(true)
                          setDateDraft(prev => ({ ...prev, [activeDateField]: formatted }))
                          setActiveDateField(null)
                        }}
                      />
                    )}
                  </div>
                )}
                <div className="filter-checkbox-list">
                  {key === 'service' && serviceOptions.map(item => (
                    <FilterCheckbox
                      key={item}
                      checked={draft.service.includes(item)}
                      label={item}
                      onToggle={() => toggleDraftItem('service', item)}
                    />
                  ))}
                  {key === 'status' && statusOptions.map(item => (
                    <FilterCheckbox
                      key={item.label}
                      checked={draft.status.includes(item.label)}
                      label={item.label}
                      onToggle={() => toggleDraftItem('status', item.label)}
                    />
                  ))}
                  {key === 'time' && timeOptions.map(item => (
                    <FilterCheckbox
                      key={item.label}
                      checked={draft.time.includes(item.label)}
                      label={item.label}
                      onToggle={() => toggleDraftItem('time', item.label)}
                    />
                  ))}
                </div>
                <hr className="filter-divider" />
                <div className="filter-actions">
                  <button type="button" className="filter-btn-clear" onClick={() => clearFilter(key)}>Xóa</button>
                  <button type="button" className="filter-btn-apply" onClick={() => applyFilter(key)}>Áp dụng</button>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
    <div className="transaction-grid">{rows.slice((page - 1) * 8, page * 8).map(row => { const info = transactionInfo[row.kind]; return <article className={`transaction-card transaction-${row.kind}`} key={row.id}>
      <div className="transaction-body"><div className="transaction-icon"><img src={info.icon === 'data' ? '/figma/profile/34024-imgImage12.png' : asset(`34024-${info.icon === 'card' ? 'imgArtwork1' : 'imgArtwork'}`)} alt="" /></div>
        <dl><div><dt>Thuê bao nhận</dt><dd>097**** 321 - Vợ</dd></div><div><dt>Số tiền</dt><dd>{info.amount}</dd></div><div className="transaction-date"><dt>Ngày giao dịch</dt><dd>14:30 · 07/{row.month}/2026</dd></div><div><dt>{info.service}</dt><dd>{info.detail}</dd></div><div><dt>Trạng thái</dt><dd className="transaction-state">{info.state}</dd></div><div><dt>Mã giao dịch</dt><dd><button className="copy-transaction" aria-label={`Sao chép ${row.id}`} onClick={async () => { try { await navigator.clipboard.writeText(row.id); onSaved('Đã sao chép mã giao dịch.') } catch { onSaved(`Mã giao dịch: ${row.id}`) } }}><img src={asset('34024-imgVuesaxLinearCopy')} alt="" /><span>{row.id}</span></button></dd></div></dl>
      </div><Button variant="outline" onClick={() => setDetail(row)}>{info.action}</Button>
    </article> })}</div>
    {!rows.length && <p role="status">Không tìm thấy giao dịch phù hợp.</p>}
    <nav className="history-pagination" aria-label="Trang lịch sử"><button disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button>{Array.from({ length: pages }, (_, i) => <button key={i} aria-current={page === i + 1 ? 'page' : undefined} onClick={() => setPage(i + 1)}>{i + 1}</button>)}<button disabled={page === pages} onClick={() => setPage(page + 1)}>›</button></nav>
    {detail && <Modal title={transactionInfo[detail.kind].action} onClose={() => setDetail(null)}><p>{transactionInfo[detail.kind].service} · {transactionInfo[detail.kind].detail}</p><p>Mã giao dịch: {detail.id}</p>{detail.kind === 'card' ? <p>Mã thẻ demo: <strong>0000 1111 2222 3333</strong></p> : detail.kind === 'pending' ? <p>Giao dịch mẫu đang xử lý.</p> : <><p>Tiếp tục với biểu mẫu trên trang chủ. Không thực hiện thanh toán thật.</p><Button href="/#dich-vu">Tiếp tục</Button></>}</Modal>}
  </div>
}

export default function ProfilePage({ onLogout }) {
  const [tab, setTab] = useState(currentTab)
  const [email, setEmail] = useState(getDemoEmail)
  const [savedEmail, setSavedEmail] = useState(getDemoEmail)
  const [contacts, setContacts] = useState([{ id: 1, phone: '090-123-4567', name: 'Vợ' }])
  const [cards, setCards] = useState([{ id: 1, last4: '4738', name: 'NGUYEN VAN TIN' }, { id: 2, last4: '5613', name: 'NGUYEN VAN TIN' }])
  const [selected, setSelected] = useState(1)
  const [modal, setModal] = useState(null)
  const [notice, setNotice] = useState('')
  const passwordDone = useRef(null)
  useEffect(() => { const change = () => { setTab(currentTab()); setNotice('') }; window.addEventListener('hashchange', change); return () => window.removeEventListener('hashchange', change) }, [])
  useEffect(() => { if (!isDemoSignedIn()) window.location.replace('/dang-nhap') }, [])
  if (!isDemoSignedIn()) return null
  const index = sections.findIndex(([id]) => id === tab)
  return <main className="profile-page container">
    <nav className="profile-breadcrumb" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span>›</span><span>{sections[index][1]}</span></nav>
    <div className="profile-layout"><aside className="profile-sidebar"><h2>Xin chào, Tín</h2><nav aria-label="Tài khoản">{sections.map(([id, title, icon]) => <a href={`/ho-so#${id}`} key={id} aria-current={tab === id ? 'page' : undefined}><img src={asset(`33845-imgVuesaxLinear${icon}`)} alt="" />{title}</a>)}<hr /><button onClick={onLogout}><img src={asset('33845-imgVuesaxLinearLogout')} alt="" />Đăng xuất</button></nav></aside>
      <section className="profile-workspace" aria-labelledby="profile-heading"><h1 id="profile-heading">{titles[index]}</h1>
        {tab === 'thong-tin' && <form className="profile-form" onSubmit={e => { e.preventDefault(); if (email === savedEmail) setNotice('Thông tin đã được lưu.'); else setModal('email') }}><Input label="Tên" value="Nguyễn Văn Tín" disabled /><Input label="Số điện thoại" value="0901234567" disabled /><Input label="Email" type="email" placeholder="example123@gmail.com" required value={email} onChange={e => { setEmail(e.target.value); setNotice('') }} /><Button type="submit">Lưu thay đổi</Button></form>}
        {tab === 'thanh-toan' && <PaymentMethods {...{ cards, setCards, selected, setSelected }} onSaved={setNotice} />}
        {tab === 'lich-su' && <History onSaved={setNotice} />}
        {tab === 'danh-ba' && <Contacts {...{ contacts, setContacts }} onSaved={setNotice} />}
        {tab === 'mat-khau' && <ChangePassword onVerify={done => { passwordDone.current = done; setModal('otp') }} />}
        {notice && <p className="profile-notice" role="status">{notice}</p>}
      </section>
    </div>
    {modal === 'email' && <Modal title="Xác thực địa chỉ email" onClose={() => setModal(null)}><p>Mô phỏng gửi liên kết xác thực đến địa chỉ email:</p><strong className="verification-email">{email}</strong><p>Vui lòng xác thực để hoàn tất cập nhật thông tin Viettel Money.</p><Button variant="outline" onClick={() => setNotice('Đã mô phỏng gửi lại email xác thực.')}>Gửi lại email xác thực</Button><p>Bạn nhập sai thông tin? <button className="text-action" onClick={() => setModal(null)}>Thay đổi thông tin</button></p><div className="email-caution"><strong><img src={asset('34118-imgVuesaxLinearWarning2')} alt="" />Lưu ý quan trọng!</strong><p>Bản demo không gửi email thật. Bấm bên dưới để mô phỏng mở liên kết xác thực.</p></div><button className="text-action" onClick={() => { saveDemoEmail(email); setSavedEmail(email); setModal('success') }}>Mô phỏng xác thực thành công</button>{notice && <small role="status">{notice}</small>}</Modal>}
    {modal === 'otp' && <VerifyChange onClose={() => setModal(null)} onVerified={() => { passwordDone.current?.(); setModal('success') }} />}
    {modal === 'success' && <Modal title="Xác thực thành công" onClose={() => setModal(null)}><span className="success-badge" aria-hidden="true">✓</span><p>Thông tin demo đã được cập nhật thành công.</p></Modal>}
  </main>
}
