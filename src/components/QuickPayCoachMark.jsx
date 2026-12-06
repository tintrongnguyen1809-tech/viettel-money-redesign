import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Button from './Button.jsx'
import useMediaQuery from '../useMediaQuery.js'
import './coach-mark.css'

// Figma: Desktop - Prototype › "Coach mark — Dịch vụ nhanh" (3599:30292).
// Hiện một lần mỗi phiên (giống biến Onboarding/Đã xem Dịch vụ nhanh của prototype),
// khi khối Thanh toán tiện ích nhanh lọt vào màn hình, trễ 0,6s như trigger After delay.
const STORAGE_KEY = 'vm-coach-quick-pay'
const OPEN_DELAY_MS = 600
const HOLE_PADDING = { x: 36, y: 32 }
const VIEWPORT_GAP = 8

// Bản đầy đủ (mascot + bong bóng phía trên vùng rọi) cần ~700px chiều cao: 420 phía trên + lỗ 228 + lề.
// Màn hẹp hoặc thấp hơn dùng bản gọn: bong bóng ngay dưới vùng rọi.
const COMPACT_COACH_QUERY = '(max-width: 1023px), (max-height: 699px)'
const COMPACT_BUBBLE_ESTIMATE = 230

// Thêm ?huong-dan vào địa chỉ để xem lại hướng dẫn dù đã xem trong phiên này (tiện khi duyệt thiết kế).
function alreadySeen() {
  if (new URLSearchParams(location.search).has('huong-dan')) return false
  try { return sessionStorage.getItem(STORAGE_KEY) === '1' } catch { return false }
}

function markSeen() {
  try { sessionStorage.setItem(STORAGE_KEY, '1') } catch { /* trình duyệt chặn storage: chỉ ẩn trong lần này */ }
}

// Vùng rọi ôm sát chữ tiêu đề và 5 tag (không lấy cả khối rộng 1280px), giống lỗ 692×228 trong Figma.
function measureHole(target) {
  const title = target?.querySelector('h2')
  if (!title) return null
  const titleText = document.createRange()
  titleText.selectNodeContents(title)
  const rects = [titleText.getBoundingClientRect(), ...[...target.querySelectorAll('.service-list button')].map((tag) => tag.getBoundingClientRect())]
  const left = Math.max(VIEWPORT_GAP, Math.min(...rects.map((rect) => rect.left)) - HOLE_PADDING.x)
  const right = Math.min(document.documentElement.clientWidth - VIEWPORT_GAP, Math.max(...rects.map((rect) => rect.right)) + HOLE_PADDING.x)
  const top = Math.min(...rects.map((rect) => rect.top)) - HOLE_PADDING.y
  const bottom = Math.max(...rects.map((rect) => rect.bottom)) + HOLE_PADDING.y
  return { left, top, width: right - left, height: bottom - top }
}

const HOLE_RADIUS = 24

// Như vector "Dim — chạm để đóng" của Figma: phủ tối toàn màn hình, khoét lỗ bo góc bằng even-odd.
function dimPath({ left: x, top: y, width: w, height: h }) {
  const r = HOLE_RADIUS
  return `M-1 -1H99999V99999H-1Z M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
}

export default function QuickPayCoachMark({ targetRef }) {
  const compact = useMediaQuery(COMPACT_COACH_QUERY)
  const [open, setOpen] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [hole, setHole] = useState(null)
  const confirmRef = useRef(null)

  useEffect(() => {
    const target = targetRef.current
    if (!target || alreadySeen()) return undefined
    let timer
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer)
      if (entry.isIntersecting) timer = setTimeout(() => { observer.disconnect(); setOpen(true) }, OPEN_DELAY_MS)
    }, { threshold: 0.6 })
    observer.observe(target)
    return () => { clearTimeout(timer); observer.disconnect() }
  }, [targetRef])

  // Đưa vùng được rọi về vị trí như Figma (đỉnh ở y570 trên màn 900px) để bong bóng phía trên còn chỗ hiển thị.
  useEffect(() => {
    if (!open) return
    const current = measureHole(targetRef.current)
    if (!current) return
    const viewport = window.innerHeight
    const desiredTop = compact
      ? Math.max(16, Math.min(96, viewport - current.height - 20 - COMPACT_BUBBLE_ESTIMATE))
      : Math.max(444, Math.min(570, viewport - current.height - 72))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollBy({ top: current.top - desiredTop, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [open, compact])

  const visible = open && hole !== null
  useEffect(() => {
    if (visible) confirmRef.current?.focus({ preventScroll: true })
  }, [visible])

  useLayoutEffect(() => {
    if (!open) return undefined
    let frame
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setHole(measureHole(targetRef.current)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [open])

  const close = () => {
    markSeen()
    setLeaving(true)
    setTimeout(() => { setOpen(false); setLeaving(false) }, 300)
  }

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => { if (event.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!visible) return null

  const style = {
    '--hole-x': `${hole.left}px`,
    '--hole-y': `${hole.top}px`,
    '--hole-w': `${hole.width}px`,
    '--hole-h': `${hole.height}px`,
  }

  return createPortal(
    <div className={`coach-mark${compact ? ' coach-mark--compact' : ''}${leaving ? ' is-leaving' : ''}`} style={style} role="dialog" aria-modal="true" aria-labelledby="coach-quick-pay-title" aria-describedby="coach-quick-pay-desc" onClick={close}>
      <svg className="coach-dim" aria-hidden="true"><path fillRule="evenodd" d={dimPath(hole)} /></svg>
      <div className="coach-hole" aria-hidden="true" />
      {!compact && <img className="coach-mascot" src="/figma/coach-mascot.png" alt="" />}
      {!compact && <img className="coach-arrow" src="/figma/coach-arrow.svg" width="116" height="199" alt="" />}
      <div className="coach-bubble" onClick={(event) => event.stopPropagation()}>
        <svg className="coach-tail" width="14" height="20" viewBox="0 0 14 20" aria-hidden="true"><path d="M0 9.53L13.5 0v19.05z" fill="white" /></svg>
        <p className="coach-eyebrow">Mẹo nhỏ</p>
        <h2 id="coach-quick-pay-title">Thanh toán tiện ích nhanh ở đây!</h2>
        <p id="coach-quick-pay-desc">Chọn Điện thoại, Tài chính, Hoá đơn, Đi lại hoặc Giải trí để thanh toán ngay trên web.</p>
        <div className="coach-actions">
          <Button ref={confirmRef} onClick={close}>Đã hiểu</Button>
          <span>hoặc chạm vùng tối để đóng</span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
