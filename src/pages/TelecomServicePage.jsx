import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.jsx'
import PackageDetail from '../components/PackageDetail.jsx'
import './telecom.css'
import useMediaQuery, { MOBILE_QUERY } from '../useMediaQuery.js'
import { demoPhoneNumber, getDemoEmail, isDemoSignedIn } from '../demoSession.js'

const sidebarItems = [
  { id: 'data', label: 'Data 4G/5G', breadcrumb: 'Mua data' },
  { id: 'topup', label: 'Nạp tiền điện thoại', breadcrumb: 'Nạp tiền điện thoại' },
  { id: 'card', label: 'Mua thẻ cào', breadcrumb: 'Mua thẻ cào' },
  { id: 'internet', label: 'Thanh toán Internet', breadcrumb: 'Thanh toán Internet' },
  { id: 'tv', label: 'Truyền hình', breadcrumb: 'Truyền hình' },
]

const carriers = [
  { id: 'Viettel', icon: '/figma/telecom/viettel-sim.png' },
  { id: 'MobiFone', icon: '/figma/carrier-mobifone.png' },
  { id: 'Vinaphone', icon: '/figma/carrier-vinaphone.png' },
]

const planSections = [
  {
    id: 'hot',
    title: 'Gói cước đang hot',
    rows: 2,
    plans: [
      { name: 'V90C_TMDT', size: '30GB', days: 30, price: '90.000đ', discount: '2.700đ', hot: true, type: 'Combo Data' },
      { name: '1N_TMDT', size: '4GB', days: 1, price: '10.000đ', discount: '2.700đ', hot: true, type: 'Data 4G/5G' },
      { name: '3N_TMDT', size: '15GB', days: 3, price: '30.000đ', discount: '2.700đ', hot: true, type: 'Data 4G/5G' },
      { name: '7N_TMDT', size: '36GB', days: 7, price: '70.000đ', discount: '2.700đ', hot: true, type: 'Data 4G/5G' },
      { name: '5G135N', size: '66GB', days: 30, price: '150.000đ', discount: '2.700đ', hot: true, type: 'Data 4G/5G' },
      { name: 'SD90_TMDT', size: '45GB', days: 30, price: '90.000đ', discount: '2.700đ', hot: true, type: 'Data 4G/5G' },
      { name: '5G15DW', size: '7GB', days: 1, price: '15.000đ', discount: '450đ', hot: true, type: 'Data 4G/5G' },
      { name: 'ST30K', size: '7GB', days: 7, price: '30.000đ', discount: '900đ', hot: true, type: 'Data 4G/5G' },
      { name: '5G85DW', size: '65GB', days: 7, price: '85.000đ', discount: '2.550đ', hot: true, type: 'Data 4G/5G' },
      { name: 'DW165', size: '90GB', days: 30, price: '165.000đ', discount: '4.950đ', hot: true, type: 'Combo Data' },
      { name: 'V120B', size: '45GB', days: 30, price: '120.000đ', discount: '3.600đ', hot: true, type: 'Combo Data' },
      { name: 'SD120', size: '60GB', days: 30, price: '120.000đ', discount: '3.600đ', hot: true, type: 'Data 4G/5G' },
      { name: 'SD70', size: '30GB', days: 30, price: '70.000đ', discount: '2.100đ', hot: true, type: 'Data 4G/5G' },
      { name: 'MXH100', size: '30GB', days: 30, price: '100.000đ', discount: '3.000đ', hot: true, type: 'Khác' },
      { name: '5G150', size: '180GB', days: 30, price: '150.000đ', discount: '4.500đ', hot: true, type: 'Data 4G/5G' },
      { name: 'V150B', size: '60GB', days: 30, price: '150.000đ', discount: '4.500đ', hot: true, type: 'Combo Data' },
      { name: 'SD135', size: '150GB', days: 30, price: '135.000đ', discount: '4.050đ', hot: true, type: 'Data 4G/5G' },
      { name: '5G160B', size: '120GB', days: 30, price: '160.000đ', discount: '4.800đ', hot: true, type: 'Combo Data' },
      { name: 'ROAM_30', size: '8GB', days: 30, price: '250.000đ', discount: '7.500đ', hot: true, type: 'Nước ngoài' },
      { name: 'MI5D', size: '1GB', days: 1, price: '5.000đ', discount: '150đ', hot: true, type: 'Khác' },
      { name: '5G180B', size: '180GB', days: 30, price: '180.000đ', discount: '5.400đ', hot: true, type: 'Combo Data' },
      { name: 'V200B', size: '240GB', days: 30, price: '200.000đ', discount: '6.000đ', hot: true, type: 'Combo Data' },
      { name: 'ST15K', size: '3GB', days: 3, price: '15.000đ', discount: '450đ', hot: true, type: 'Data 4G/5G' },
      { name: 'ROAM_7N', size: '4GB', days: 7, price: '150.000đ', discount: '4.500đ', hot: true, type: 'Nước ngoài' },
      { name: 'YT30K', size: '30GB', days: 7, price: '30.000đ', discount: '900đ', hot: true, type: 'Khác' },
      { name: '5G230B', size: '240GB', days: 30, price: '230.000đ', discount: '6.900đ', hot: true, type: 'Combo Data' },
    ],
  },
  {
    id: 'month',
    title: 'Gói tháng',
    rows: 2,
    plans: [
      { name: 'V90C_TMDT', size: '30GB', days: 30, price: '90.000đ', discount: '2.700đ', hot: true, type: 'Combo Data' },
      { name: 'SD70', size: '30GB', days: 30, price: '70.000đ', discount: '2.100đ', hot: false, type: 'Data 4G/5G' },
      { name: 'SD120', size: '60GB', days: 30, price: '120.000đ', discount: '3.600đ', hot: false, type: 'Data 4G/5G' },
      { name: 'V120B', size: '45GB', days: 30, price: '120.000đ', discount: '3.600đ', hot: false, type: 'Combo Data' },
      { name: '5G135N', size: '66GB', days: 30, price: '150.000đ', discount: '2.700đ', hot: true, type: 'Data 4G/5G' },
      { name: 'SD135', size: '150GB', days: 30, price: '135.000đ', discount: '4.050đ', hot: false, type: 'Data 4G/5G' },
      { name: 'V150B', size: '60GB', days: 30, price: '150.000đ', discount: '4.500đ', hot: false, type: 'Combo Data' },
      { name: '5G150', size: '180GB', days: 30, price: '150.000đ', discount: '4.500đ', hot: false, type: 'Data 4G/5G' },
      { name: 'MXH100', size: '30GB', days: 30, price: '100.000đ', discount: '3.000đ', hot: false, type: 'Khác' },
      { name: 'ROAM_30', size: '8GB', days: 30, price: '250.000đ', discount: '7.500đ', hot: false, type: 'Nước ngoài' },
      { name: '5G160B', size: '120GB', days: 30, price: '160.000đ', discount: '4.800đ', hot: false, type: 'Combo Data' },
      { name: '5G180B', size: '180GB', days: 30, price: '180.000đ', discount: '5.400đ', hot: false, type: 'Combo Data' },
      { name: 'V200B', size: '240GB', days: 30, price: '200.000đ', discount: '6.000đ', hot: true, type: 'Combo Data' },
      { name: 'SD90', size: '45GB', days: 30, price: '90.000đ', discount: '2.700đ', hot: false, type: 'Data 4G/5G' },
      { name: 'SD150', size: '90GB', days: 30, price: '150.000đ', discount: '4.500đ', hot: false, type: 'Data 4G/5G' },
      { name: 'V160B', size: '120GB', days: 30, price: '160.000đ', discount: '4.800đ', hot: false, type: 'Combo Data' },
      { name: 'MXH120', size: '30GB', days: 30, price: '120.000đ', discount: '3.600đ', hot: false, type: 'Khác' },
      { name: 'MXH150', size: '45GB', days: 30, price: '150.000đ', discount: '4.500đ', hot: false, type: 'Khác' },
      { name: 'ROAM_30P', size: '15GB', days: 30, price: '400.000đ', discount: '12.000đ', hot: false, type: 'Nước ngoài' },
      { name: '5G230B', size: '240GB', days: 30, price: '230.000đ', discount: '6.900đ', hot: false, type: 'Combo Data' },
      { name: 'V250B', size: '300GB', days: 30, price: '250.000đ', discount: '7.500đ', hot: false, type: 'Combo Data' },
      { name: 'SD200', size: '180GB', days: 30, price: '200.000đ', discount: '6.000đ', hot: false, type: 'Data 4G/5G' },
      { name: '5G280B', size: '300GB', days: 30, price: '280.000đ', discount: '8.400đ', hot: false, type: 'Combo Data' },
      { name: 'TRE90', size: '60GB', days: 30, price: '90.000đ', discount: '2.700đ', hot: false, type: 'Khác' },
      { name: 'TRE120', size: '90GB', days: 30, price: '120.000đ', discount: '3.600đ', hot: false, type: 'Khác' },
      { name: 'ROAM_15', size: '5GB', days: 30, price: '190.000đ', discount: '5.700đ', hot: false, type: 'Nước ngoài' },
    ],
  },
  {
    id: 'short',
    title: 'Gói tuần/ngày',
    rows: 1,
    plans: [
      { name: '1N_TMDT', size: '4GB', days: 1, price: '10.000đ', discount: '2.700đ', hot: false, type: 'Data 4G/5G' },
      { name: 'MI5D', size: '1GB', days: 1, price: '5.000đ', discount: '150đ', hot: true, type: 'Khác' },
      { name: 'ROAM_3N', size: '2GB', days: 3, price: '80.000đ', discount: '2.400đ', hot: false, type: 'Nước ngoài' },
      { name: '7N_TMDT', size: '36GB', days: 7, price: '70.000đ', discount: '2.700đ', hot: false, type: 'Data 4G/5G' },
      { name: '5G85DW', size: '65GB', days: 7, price: '85.000đ', discount: '2.550đ', hot: true, type: 'Data 4G/5G' },
      { name: 'ST5K', size: '500MB', days: 1, price: '5.000đ', discount: '150đ', hot: false, type: 'Data 4G/5G' },
      { name: 'ST15K', size: '3GB', days: 3, price: '15.000đ', discount: '450đ', hot: false, type: 'Data 4G/5G' },
      { name: 'ST30K', size: '7GB', days: 7, price: '30.000đ', discount: '900đ', hot: true, type: 'Data 4G/5G' },
      { name: '5G15DW', size: '7GB', days: 1, price: '15.000đ', discount: '450đ', hot: false, type: 'Data 4G/5G' },
      { name: 'ROAM_7N', size: '4GB', days: 7, price: '150.000đ', discount: '4.500đ', hot: false, type: 'Nước ngoài' },
      { name: 'YT30K', size: '30GB', days: 7, price: '30.000đ', discount: '900đ', hot: false, type: 'Khác' },
      { name: 'FB7', size: '15GB', days: 7, price: '20.000đ', discount: '600đ', hot: false, type: 'Khác' },
      { name: '5G30N', size: '15GB', days: 3, price: '30.000đ', discount: '900đ', hot: false, type: 'Data 4G/5G' },
    ],
  },
]

const amounts = ['10.000đ', '20.000đ', '50.000đ', '100.000đ', '200.000đ', '300.000đ', '500.000đ']
const filterGroups = [
  { key: 'type', label: 'Loại Data', title: 'Lọc Loại Data', options: ['Data 4G/5G', 'Combo Data', 'Nước ngoài', 'Khác'] },
  { key: 'capacity', label: 'Dung lượng', title: 'Lọc Dung Lượng', options: ['≤2GB', '≤4GB', '≤8GB', '>8GB'] },
  { key: 'cycle', label: 'Chu kỳ', title: 'Lọc Chu Kỳ', options: ['1 ngày', '3 ngày', '7 ngày', '30 ngày'] },
]
const emptyFilters = { type: [], capacity: [], cycle: [] }

function SidebarIcon({ id }) {
  if (id === 'data') {
    return (
      <span className="telecom-icon telecom-icon--data" aria-hidden="true">
        <span className="telecom-icon-data-frame">
          <img src="/figma/navigation/imgImage12.png" alt="" />
        </span>
      </span>
    )
  }
  if (id === 'topup') {
    return (
      <span className="telecom-icon" aria-hidden="true">
        <span className="telecom-icon-badge">
          <span className="telecom-icon-mobile">
            <img className="telecom-mobile-body" src="/figma/telecom/mobile.svg" alt="" />
            <img className="telecom-mobile-arrow" src="/figma/telecom/arrow1.svg" alt="" />
            <img className="telecom-mobile-tip" src="/figma/telecom/polygon1.svg" alt="" />
          </span>
        </span>
      </span>
    )
  }
  if (id === 'card') {
    return (
      <span className="telecom-icon" aria-hidden="true">
        <span className="telecom-icon-badge">
          <img className="telecom-card-group" src="/figma/telecom/card-group.svg" alt="" />
        </span>
      </span>
    )
  }
  return (
    <span className="telecom-icon" aria-hidden="true">
      <img className="telecom-icon-full" src="/figma/telecom/internet.svg" alt="" />
    </span>
  )
}

function getTabFromSearch(search) {
  const tab = new URLSearchParams(search).get('tab')
  return sidebarItems.some(item => item.id === tab) ? tab : 'data'
}

function parseCapacityGb(size) {
  if (size.endsWith('MB')) return Number.parseFloat(size) / 1024
  return Number.parseFloat(size) || 0
}

function formatPhoneNumber(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 10)
  // Figma: 096-133-3167
  if (digits.length > 6) return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
  if (digits.length > 3) return `${digits.slice(0, 3)}-${digits.slice(3)}`
  return digits
}

function PlanCarouselSection({ section, onSelectPlan }) {
  const perSlide = section.rows * 5
  const slides = []
  for (let i = 0; i < section.visiblePlans.length; i += perSlide) {
    slides.push(section.visiblePlans.slice(i, i + perSlide))
  }
  const totalSlides = slides.length
  const [slide, setSlide] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const dragRef = useRef({ active: false, startX: 0, moved: false })
  // Mobile (Figma 2665:13081): hàng thẻ cuộn ngang tự nhiên thay cho kéo theo trang
  const mobile = useMediaQuery(MOBILE_QUERY)
  const viewportRef = useRef(null)

  useEffect(() => {
    if (slide >= totalSlides) setSlide(0)
  }, [slide, totalSlides])

  function goToSlide(index) {
    setSlide(index)
    const viewport = viewportRef.current
    const target = viewport?.children[0]?.children[index]
    if (mobile && target) viewport.scrollTo({ left: target.offsetLeft, behavior: 'smooth' })
  }

  function syncSlideFromScroll() {
    const viewport = viewportRef.current
    if (!mobile || !viewport) return
    const slidesEls = [...viewport.children[0].children]
    const nearest = slidesEls.reduce((best, el, index) => (
      Math.abs(el.offsetLeft - viewport.scrollLeft) < Math.abs(slidesEls[best].offsetLeft - viewport.scrollLeft) ? index : best
    ), 0)
    if (nearest !== slide) setSlide(nearest)
  }

  function handlePointerDown(e) {
    if (mobile || totalSlides <= 1 || e.button !== 0) return
    dragRef.current = { active: true, startX: e.clientX, moved: false }
    setDragging(true)
  }

  function handlePointerMove(e) {
    if (!dragRef.current.active) return
    const delta = e.clientX - dragRef.current.startX
    if (Math.abs(delta) > 6) dragRef.current.moved = true
    const atStart = slide === 0 && delta > 0
    const atEnd = slide === totalSlides - 1 && delta < 0
    setDragOffset(atStart || atEnd ? delta * 0.25 : delta)
  }

  function finishDrag(e) {
    if (!dragRef.current.active) return
    const delta = e.clientX - dragRef.current.startX
    dragRef.current.active = false
    setDragging(false)
    setDragOffset(0)
    if (delta < -60 && slide < totalSlides - 1) setSlide(s => s + 1)
    else if (delta > 60 && slide > 0) setSlide(s => s - 1)
    requestAnimationFrame(() => {
      dragRef.current.moved = false
    })
  }

  return (
    <div className="telecom-plan-section">
      <h4 className="telecom-plan-heading">{section.title}</h4>
      <div
        ref={viewportRef}
        onScroll={syncSlideFromScroll}
        className={`telecom-carousel-viewport ${totalSlides > 1 && !mobile ? 'is-draggable' : ''} ${dragging ? 'is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={e => { if (dragRef.current.active) finishDrag(e) }}
      >
        <div
          className="telecom-carousel-track"
          style={mobile ? undefined : {
            transform: `translate3d(calc(-${slide * 100}% - ${slide * 16}px + ${dragOffset}px), 0, 0)`,
            transition: dragging ? 'none' : 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {slides.map((group, slideIdx) => (
            <div key={slideIdx} className="telecom-plan-grid telecom-carousel-slide">
              {group.map((plan, idx) => (
                <button
                  key={`${section.id}-${slideIdx}-${plan.name}-${idx}`}
                  type="button"
                  className="telecom-plan-card"
                  onClick={e => {
                    if (dragRef.current.moved) {
                      e.preventDefault()
                      return
                    }
                    onSelectPlan([plan.name, plan.size, plan.days, plan.price, plan.discount])
                  }}
                >
                  {plan.hot && <span className="telecom-plan-hot">Hot</span>}
                  <div className="telecom-plan-body">
                    <strong className="telecom-plan-name">{plan.name}</strong>
                    <div className="telecom-plan-metrics">
                      <div className="telecom-plan-cap">
                        <b>{plan.size}</b>
                        <small>{plan.days} ngày</small>
                      </div>
                      <div className="telecom-plan-price">
                        <b>{plan.price}</b>
                        <small>Giảm: <em>{plan.discount}</em></small>
                      </div>
                    </div>
                  </div>
                  <span className="telecom-plan-detail-bar">
                    <span>Xem chi tiết</span>
                    <img src="/figma/telecom/card-arrow-right.svg" alt="" />
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {totalSlides > 1 && (
        <div className="telecom-plan-dots" role="tablist" aria-label={`Trang gói ${section.title}`}>
          {slides.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              role="tab"
              aria-selected={slide === dotIdx}
              aria-label={`Trang ${dotIdx + 1}`}
              className={slide === dotIdx ? 'is-active' : ''}
              onClick={() => goToSlide(dotIdx)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function TelecomServicePage({ search, onDemo }) {
  const [activeTab, setActiveTab] = useState(() => getTabFromSearch(search))
  const signedIn = isDemoSignedIn()
  const [phone, setPhone] = useState(() => signedIn ? formatPhoneNumber(demoPhoneNumber) : '')
  const [phoneFocused, setPhoneFocused] = useState(false)
  const [email, setEmail] = useState(() => signedIn ? getDemoEmail() : '')
  const [customerCode, setCustomerCode] = useState('')
  const [phoneError, setPhoneError] = useState(false)
  const [loadingPlans, setLoadingPlans] = useState(false)
  const [confirmed, setConfirmed] = useState(() => signedIn && getTabFromSearch(search) === 'data')
  const [carrierIndex, setCarrierIndex] = useState(0)
  const [carrierMenuOpen, setCarrierMenuOpen] = useState(false)
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters)
  const [draftFilters, setDraftFilters] = useState(emptyFilters)
  const [openFilter, setOpenFilter] = useState(null)
  const filterBarRef = useRef(null)
  const [choice, setChoice] = useState('')
  const [detail, setDetail] = useState(null)

  useEffect(() => {
    setActiveTab(getTabFromSearch(search))
  }, [search])

  useEffect(() => {
    if (signedIn && (activeTab === 'data' || activeTab === 'topup')) {
      setPhone(formatPhoneNumber(demoPhoneNumber))
      setPhoneError(false)
      if (activeTab === 'data') setConfirmed(true)
    }
  }, [activeTab, signedIn])

  useEffect(() => {
    if (!openFilter) return
    const handlePointerDown = e => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target)) {
        setOpenFilter(null)
      }
    }
    const handleKeyDown = e => {
      if (e.key === 'Escape') setOpenFilter(null)
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [openFilter])

  useEffect(() => {
    if (!loadingPlans) return
    const timer = setTimeout(() => {
      setLoadingPlans(false)
      setConfirmed(true)
    }, 750)
    return () => clearTimeout(timer)
  }, [loadingPlans])

  const currentTab = sidebarItems.find(item => item.id === activeTab) || sidebarItems[0]
  const currentCarrier = carriers[carrierIndex]
  const phoneDigits = phone.replace(/\D/g, '')
  const validPhone = /^\d{10}$/.test(phoneDigits)
  const isData = activeTab === 'data'
  const isTopup = activeTab === 'topup'
  const isCard = activeTab === 'card'
  const isBill = activeTab === 'internet' || activeTab === 'tv'

  function selectTab(id) {
    setActiveTab(id)
    setChoice('')
    setPhoneError(false)
    setCarrierMenuOpen(false)
    const nextUrl = `/dich-vu-vien-thong?tab=${id}`
    if (window.location.pathname + window.location.search !== nextUrl) {
      history.replaceState(null, '', nextUrl)
    }
  }

  function confirmPhone() {
    if (!validPhone) {
      setPhoneError(true)
      setConfirmed(false)
      return
    }
    setPhoneError(false)
    setConfirmed(false)
    setLoadingPlans(true)
  }

  function toggleFilterDropdown(key) {
    if (openFilter === key) {
      setOpenFilter(null)
      return
    }
    setDraftFilters(appliedFilters)
    setOpenFilter(key)
  }

  function toggleDraftOption(groupKey, option) {
    setDraftFilters(prev => {
      const current = prev[groupKey]
      const next = current.includes(option)
        ? current.filter(item => item !== option)
        : [...current, option]
      return { ...prev, [groupKey]: next }
    })
  }

  function clearFilterGroup(groupKey) {
    if (groupKey === 'all') {
      setDraftFilters(emptyFilters)
      setAppliedFilters(emptyFilters)
    } else {
      setDraftFilters(prev => ({ ...prev, [groupKey]: [] }))
      setAppliedFilters(prev => ({ ...prev, [groupKey]: [] }))
    }
    setOpenFilter(null)
  }

  function applyDraftFilters() {
    setAppliedFilters(draftFilters)
    setOpenFilter(null)
  }

  function matchesCapacity(gb, selectedCapacities) {
    return selectedCapacities.some(rule => {
      if (rule === '≤2GB') return gb <= 2
      if (rule === '≤4GB') return gb <= 4
      if (rule === '≤8GB') return gb <= 8
      if (rule === '>8GB') return gb > 8
      return true
    })
  }

  function matchesFilters(plan) {
    if (appliedFilters.type.length > 0 && !appliedFilters.type.includes(plan.type)) return false
    const gb = parseCapacityGb(plan.size)
    if (appliedFilters.capacity.length > 0 && !matchesCapacity(gb, appliedFilters.capacity)) return false
    if (appliedFilters.cycle.length > 0 && !appliedFilters.cycle.includes(`${plan.days} ngày`)) return false
    return true
  }

  function goHome(e) {
    e.preventDefault()
    history.pushState(null, '', '/')
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }

  const readyToBuy = isTopup
    ? Boolean(choice && validPhone)
    : isCard
      ? Boolean(choice)
      : Boolean(customerCode.trim())

  function handleSubmit(e) {
    e.preventDefault()
    if (isData || !readyToBuy) return
    if (isTopup || isCard) {
      const rawAmount = Number(choice.replace(/[^0-9]/g, ''))
      const saving = Math.round(rawAmount * 0.03).toLocaleString('vi-VN') + 'đ'
      const serviceName = isTopup
        ? `Nạp tiền điện thoại ${choice}`
        : `Thẻ cào ${currentCarrier.id} ${choice}`
      history.pushState({
        order: {
          id: crypto.randomUUID().slice(0, 8).toUpperCase(),
          kind: isTopup ? 'topup' : 'card',
          serviceName,
          carrier: currentCarrier.id.toUpperCase(),
          plan: [serviceName, choice, null, choice, saving],
          recipient: isTopup ? phone : '',
          email: email.trim(),
        },
      }, '', '/thanh-toan')
      window.dispatchEvent(new PopStateEvent('popstate'))
      window.scrollTo(0, 0)
      return
    }
    onDemo()
  }

  const hasCustomFilter = appliedFilters.type.length > 0 || appliedFilters.capacity.length > 0 || appliedFilters.cycle.length > 0
  const filteredSections = planSections
    .map(section => ({ ...section, visiblePlans: section.plans.filter(matchesFilters) }))
    .filter(section => section.visiblePlans.length > 0)

  return (
    <main className="telecom-page container">
      {loadingPlans && (
        <div className="telecom-loading-overlay" role="status" aria-live="polite" aria-label="Đang tải danh sách gói cước">
          <span className="telecom-spinner" />
        </div>
      )}

      <nav className="telecom-breadcrumb" aria-label="Breadcrumb">
        <a href="/" onClick={goHome}>Trang chủ</a>
        <span aria-hidden="true">/</span>
        <span className="telecom-breadcrumb-link">Dịch vụ</span>
        <span aria-hidden="true">/</span>
        <span className="telecom-breadcrumb-current">{currentTab.breadcrumb}</span>
      </nav>

      <div className="telecom-layout">
        <aside className="telecom-sidebar" aria-label="Dịch vụ viễn thông">
          <h1>Dịch vụ viễn thông</h1>
          <div className="telecom-nav-list" role="tablist" aria-orientation="vertical">
            {sidebarItems.map(item => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeTab === item.id}
                className={`telecom-nav-item ${activeTab === item.id ? 'is-active' : ''}`}
                onClick={() => selectTab(item.id)}
              >
                <SidebarIcon id={item.id} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="telecom-divider" aria-hidden="true" />

        <section className="telecom-workspace" aria-label={currentTab.label}>
          <h2>Điền thông tin</h2>

          <form className="telecom-form" onSubmit={handleSubmit}>
            {(isData || isTopup) && (
              <div className="telecom-phone-row">
                <label className={`telecom-field telecom-field--floating ${phoneFocused || phone ? 'is-floating' : ''} ${phoneError ? 'has-error' : ''}`}>
                  <span className="telecom-field-label">
                    {phoneFocused || phone ? 'Nhập số điện thoại của bạn (*)' : 'Nhập số điện thoại của bạn'}
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={12}
                    value={phone}
                    aria-invalid={phoneError}
                    aria-describedby={phoneError ? 'telecom-phone-error' : undefined}
                    onFocus={() => setPhoneFocused(true)}
                    onBlur={() => setPhoneFocused(false)}
                    onChange={e => {
                      setPhone(formatPhoneNumber(e.target.value))
                      setPhoneError(false)
                      setConfirmed(false)
                      if (isData) setChoice('')
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                        e.preventDefault()
                        confirmPhone()
                      }
                    }}
                  />
                  {phone && (
                    <button
                      type="button"
                      className="telecom-clear-btn"
                      aria-label="Xóa số điện thoại"
                      onMouseDown={e => e.preventDefault()}
                      onClick={() => {
                        setPhone('')
                        setPhoneError(false)
                        setConfirmed(false)
                        if (isData) setChoice('')
                      }}
                    >
                      <img src="/figma/telecom/cross-circle.svg" alt="" />
                    </button>
                  )}
                </label>

                <div className="telecom-sim-wrap">
                  <button
                    type="button"
                    className="telecom-sim-btn"
                    aria-label={`Nhà mạng ${currentCarrier.id}`}
                    aria-expanded={carrierMenuOpen}
                    onClick={() => setCarrierMenuOpen(open => !open)}
                  >
                    <span className="telecom-sim-badge">
                      <img src={currentCarrier.icon} alt={currentCarrier.id} />
                    </span>
                    <img className="telecom-sim-arrow" src="/figma/telecom/arrow-down.svg" alt="" />
                  </button>
                  {carrierMenuOpen && (
                    <div className="telecom-sim-menu" role="listbox" aria-label="Chọn nhà mạng">
                      {carriers.map((carrier, index) => (
                        <button
                          key={carrier.id}
                          type="button"
                          role="option"
                          aria-selected={index === carrierIndex}
                          onClick={() => {
                            setCarrierIndex(index)
                            setCarrierMenuOpen(false)
                          }}
                        >
                          <img src={carrier.icon} alt="" />
                          <span>{carrier.id}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {phoneError && (
              <small id="telecom-phone-error" className="telecom-error" role="alert">
                Sai số điện thoại
              </small>
            )}

            {isCard && (
              <div className="telecom-carrier-row">
                <span className="telecom-section-label">Chọn nhà mạng</span>
                <div className="telecom-carrier-grid">
                  {carriers.map((carrier, index) => (
                    <button
                      key={carrier.id}
                      type="button"
                      className={`telecom-carrier-btn ${carrierIndex === index ? 'is-selected' : ''}`}
                      onClick={() => setCarrierIndex(index)}
                    >
                      <img src={carrier.icon} alt="" />
                      <span>{carrier.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isBill && (
              <label className="telecom-field telecom-field--wide">
                <span className="telecom-field-label">
                  {activeTab === 'internet' ? 'Mã khách hàng Internet (*)' : 'Mã thuê bao truyền hình (*)'}
                </span>
                <input
                  type="text"
                  placeholder="Nhập mã khách hàng hoặc số hợp đồng"
                  value={customerCode}
                  onChange={e => setCustomerCode(e.target.value)}
                />
              </label>
            )}

            {isData && (
              <>
                <h3 className="telecom-section-label">Danh sách gói cước</h3>
                {!confirmed ? (
                  <div className="telecom-empty">
                    <img src="/figma/topup-empty.svg" alt="" />
                    <p>Chưa tìm thấy gói cước phù hợp, vui lòng nhập số điện thoại</p>
                  </div>
                ) : (
                  <div className="telecom-plans-wrap">
                    <div className="telecom-filter-bar" ref={filterBarRef}>
                      <div className="telecom-filter-host">
                        <button
                          type="button"
                          aria-expanded={openFilter === 'all'}
                          className={`telecom-filter-all ${hasCustomFilter ? 'is-chosen' : ''}`}
                          onClick={() => toggleFilterDropdown('all')}
                        >
                          <span>Bộ lọc</span>
                          <img src="/figma/telecom/filter.svg" alt="" />
                        </button>
                        {openFilter === 'all' && (
                          <div className="telecom-filter-popover telecom-filter-popover--all" role="dialog" aria-label="Bộ lọc gói cước">
                            <div className="telecom-filter-columns">
                              {filterGroups.map(group => (
                                <div key={group.key} className="telecom-filter-col">
                                  <strong className="telecom-filter-popover-title">{group.title}</strong>
                                  <div className="telecom-filter-options">
                                    {group.options.map(option => {
                                      const checked = draftFilters[group.key].includes(option)
                                      return (
                                        <label key={option} className="telecom-checkbox-row">
                                          <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => toggleDraftOption(group.key, option)}
                                          />
                                          <span className={`telecom-checkbox-box ${checked ? 'is-checked' : ''}`} aria-hidden="true" />
                                          <span>{option}</span>
                                        </label>
                                      )
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="telecom-filter-divider" />
                            <div className="telecom-filter-actions">
                              <button type="button" className="telecom-filter-clear" onClick={() => clearFilterGroup('all')}>Xóa</button>
                              <button type="button" className="telecom-filter-apply" onClick={applyDraftFilters}>Áp dụng</button>
                            </div>
                          </div>
                        )}
                      </div>

                      {filterGroups.map(group => {
                        const isChosen = appliedFilters[group.key].length > 0
                        const isOpen = openFilter === group.key
                        return (
                          <div key={group.key} className="telecom-filter-host">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              className={`telecom-filter-pill ${isChosen ? 'is-chosen' : ''}`}
                              onClick={() => toggleFilterDropdown(group.key)}
                            >
                              <span>{group.label}</span>
                              <img
                                src={isChosen ? '/figma/telecom/filter-arrow-down-red.svg' : '/figma/telecom/filter-arrow-down.svg'}
                                alt=""
                              />
                            </button>
                            {isOpen && (
                              <div className="telecom-filter-popover" role="dialog" aria-label={group.title}>
                                <strong className="telecom-filter-popover-title">{group.title}</strong>
                                <div className="telecom-filter-options">
                                  {group.options.map(option => {
                                    const checked = draftFilters[group.key].includes(option)
                                    return (
                                      <label key={option} className="telecom-checkbox-row">
                                        <input
                                          type="checkbox"
                                          checked={checked}
                                          onChange={() => toggleDraftOption(group.key, option)}
                                        />
                                        <span className={`telecom-checkbox-box ${checked ? 'is-checked' : ''}`} aria-hidden="true" />
                                        <span>{option}</span>
                                      </label>
                                    )
                                  })}
                                </div>
                                <div className="telecom-filter-divider" />
                                <div className="telecom-filter-actions">
                                  <button type="button" className="telecom-filter-clear" onClick={() => clearFilterGroup(group.key)}>Xóa</button>
                                  <button type="button" className="telecom-filter-apply" onClick={applyDraftFilters}>Áp dụng</button>
                                </div>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>

                    {filteredSections.length === 0 ? (
                      <div className="telecom-empty telecom-empty--filtered">
                        <img src="/figma/topup-empty.svg" alt="" />
                        <p>Không tìm thấy gói cước phù hợp với bộ lọc đã chọn</p>
                      </div>
                    ) : (
                      filteredSections.map(section => (
                        <PlanCarouselSection
                          key={section.id}
                          section={section}
                          onSelectPlan={setDetail}
                        />
                      ))
                    )}
                  </div>
                )}
              </>
            )}

            {(isTopup || isCard) && (
              <>
                <h3 className="telecom-section-label">Chọn mệnh giá</h3>
                <div className="telecom-amounts">
                  {amounts.map(amount => (
                    <button
                      key={amount}
                      type="button"
                      className={`telecom-amount-btn ${choice === amount ? 'is-selected' : ''}`}
                      onClick={() => setChoice(amount)}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
                <h3 className="telecom-section-label">Địa chỉ email</h3>
                <div className="telecom-email-group">
                  <label className="telecom-field telecom-field--email">
                    <input
                      type="email"
                      aria-label="Địa chỉ email"
                      placeholder="Nhập địa chỉ email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                  </label>
                  <p className="telecom-email-note">
                    <img src="/figma/telecom/info.svg" alt="" />
                    <span>Nhận hóa đơn và giảm 3% cho đơn hàng của bạn khi nhập email</span>
                  </p>
                </div>
                <div className="telecom-submit telecom-submit--wide">
                  <Button type="submit" disabled={!readyToBuy}>
                    {readyToBuy ? 'Mua ngay' : !validPhone && isTopup ? 'Vui lòng nhập số điện thoại' : 'Vui lòng chọn mệnh giá'}
                  </Button>
                </div>
              </>
            )}

            {isBill && (
              <div className="telecom-submit">
                <Button type="submit" disabled={!readyToBuy}>
                  {readyToBuy ? 'Tra cứu & Thanh toán' : 'Vui lòng nhập mã khách hàng'}
                </Button>
              </div>
            )}
          </form>
        </section>
      </div>

      {detail && (
        <PackageDetail
          plan={detail}
          phone={phoneDigits}
          carrier={currentCarrier.id.toUpperCase()}
          onClose={() => setDetail(null)}
          onPurchase={order => {
            history.pushState({ order: { ...order, id: crypto.randomUUID().slice(0, 8).toUpperCase() } }, '', '/thanh-toan')
            window.dispatchEvent(new PopStateEvent('popstate'))
            window.scrollTo(0, 0)
          }}
        />
      )}
    </main>
  )
}
