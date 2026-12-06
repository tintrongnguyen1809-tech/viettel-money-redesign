import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.jsx'
import './about.css'

const assistantChips = [
  'Hỏi đáp tự nhiên',
  'Kiểm tra giao dịch',
  'Nhắc lịch thanh toán',
  'Gợi ý dịch vụ',
]

const stats = [
  ['Hàng chục triệu', 'Người dùng'],
  ['63', 'Tỉnh thành'],
  ['Hàng trăm nghìn', 'Điểm giao dịch'],
  ['Hàng nghìn', 'Đối tác'],
]

const productCards = [
  {
    title: 'Viettel Money',
    subtitle: 'Chuyển, nhận tiền dễ dàng',
    image: '/figma/about/eco-vm.png',
  },
  {
    title: 'Quà tặng điện tử DigiGift',
    subtitle: 'Gửi quà trong vài giây',
    image: '/figma/about/eco-digigift.png',
  },
  {
    title: 'Cổng thanh toán paygate',
    subtitle: 'An toàn – Bảo mật tuyệt đối',
    image: '/figma/about/eco-gateway.png',
  },
]

// Mây mobile theo Figma "Hero visual" (2676:19200): Clouds (2676:19140) + Mây che đáy thúng (2676:19157).
// [x, y, rộng, cao, độ mờ đục, độ nhoè] — toạ độ trong ô ảnh (358×255 mobile, 373×299 tablet);
// bỏ các đám mây nằm ngoài cả hai ô.
const heroClouds = [
  [-51, -26, 221, 111, 0.95, 15], [51, -38, 196, 102, 0.9, 15], [162, -17, 162, 85, 0.8, 15], [298, -47, 179, 98, 0.85, 15],
  [-68, 60, 179, 94, 0.7, 15], [-43, 164, 153, 77, 0.55, 15], [239, 239, 179, 72, 0.6, 15],
  [-85, 273, 298, 111, 0.95, 15], [128, 290, 324, 102, 0.95, 15],
  [-65, 231, 196, 60, 0.96, 12], [114, 210, 221, 68, 0.96, 12], [241, 201, 153, 60, 0.96, 12], [24, 227, 179, 51, 0.96, 12],
]

// Mây desktop theo Figma Hero (3081:34660): Clouds (3081:34662) + Mây che đáy thúng (3081:34679).
// [x, y, rộng, cao, độ mờ đục, độ nhoè] trên khung 1440×810 (gồm thanh điều hướng 82px).
// Dải mây dày ở đáy che mép hero, chuyển mềm sang nền trắng của phần Trợ lý AI.
const desktopClouds = [
  [-120, -60, 520, 260, 0.95, 36], [120, -90, 460, 240, 0.9, 36], [380, -40, 380, 200, 0.8, 36], [700, -110, 420, 230, 0.85, 36],
  [-160, 140, 420, 220, 0.7, 36], [-100, 386, 360, 180, 0.55, 36], [1060, -40, 460, 230, 0.9, 36], [1180, 170, 360, 200, 0.75, 36],
  [-153, 542, 460, 140, 0.96, 28], [267, 492, 520, 160, 0.96, 28], [565, 472, 360, 140, 0.96, 28], [57, 532, 420, 120, 0.96, 28],
  [-200, 640, 700, 260, 0.95, 36], [300, 680, 760, 240, 0.95, 36], [900, 650, 700, 260, 0.95, 36], [1250, 590, 420, 240, 0.9, 36], [560, 560, 420, 170, 0.6, 36],
]
const NAV_HEIGHT = 82

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Chữ trượt lên khi cuộn tới: mỗi tiêu đề kéo theo các phần tử anh em (nhãn, đoạn mô tả), lần lượt cách nhau 0,12s.
function useRevealText(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || reducedMotion() || !('IntersectionObserver' in window)) return undefined
    const targets = new Set()
    root.querySelectorAll('h1, h2').forEach(heading => {
      ;[...heading.parentElement.children].forEach((element, index) => {
        if (element.matches('h1, h2, p, .about-eyebrow')) {
          element.classList.add('reveal')
          element.style.setProperty('--reveal-delay', `${index * 0.12}s`)
          targets.add(element)
        }
      })
    })
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-revealed')
      observer.unobserve(entry.target)
    }), { threshold: 0.2 })
    targets.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [rootRef])
}

// Nhãn quanh mascot gõ từng chữ như đang chat, khi khối Trợ lý AI lọt vào màn hình.
function useTypedChips(stageRef) {
  const [typed, setTyped] = useState(() => (reducedMotion() ? Infinity : 0))
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typed === Infinity || !('IntersectionObserver' in window)) { setTyped(Infinity); return undefined }
    let timer
    const total = Math.max(...assistantChips.map(label => label.length))
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      let count = 0
      timer = setInterval(() => { count += 1; setTyped(count); if (count >= total) clearInterval(timer) }, 45)
    }, { threshold: 0.4 })
    observer.observe(stage)
    return () => { observer.disconnect(); clearInterval(timer) }
  }, [stageRef])
  return typed
}

// Số liệu: giá trị là số (vd. "63") thì đếm từ 0 lên khi cuộn tới; giá trị là chữ ("Hàng chục triệu")
// không có con số gốc để đếm nên trượt lên như mặt đồng hồ số. Vòng nguyệt quế nở ra cùng lúc.
function useCountUp(ref, target, duration = 1600) {
  const isNumber = /^\d+$/.test(target)
  const [value, setValue] = useState(() => (isNumber && !reducedMotion() ? 0 : Number(target)))
  useEffect(() => {
    const element = ref.current
    if (!isNumber || !element || reducedMotion() || !('IntersectionObserver' in window)) { setValue(Number(target)); return undefined }
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = now => {
        const progress = Math.min(1, (now - start) / duration)
        setValue(Math.round(Number(target) * (1 - (1 - progress) ** 3)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    observer.observe(element)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [ref, target, isNumber, duration])
  return isNumber ? value : target
}

function StatItem({ value, label, index }) {
  const ref = useRef(null)
  const shown = useCountUp(ref, value)
  return (
    <div ref={ref} className="about-laurel-item" style={{ '--stat-delay': `${index * 0.15}s` }}>
      <img src="/figma/about/laurel.png" alt="" loading="lazy" />
      {/* Trình đọc màn hình đọc giá trị cuối, không đọc từng số đang chạy */}
      <strong aria-label={value}><span aria-hidden="true">{shown}</span></strong>
      <span>{label}</span>
    </div>
  )
}

export default function AboutPage({ onDownload, onDemo }) {
  const pageRef = useRef(null)
  const stageRef = useRef(null)
  useRevealText(pageRef)
  const typed = useTypedChips(stageRef)
  const statsRef = useRef(null)
  // Gắn is-counting khi lưới số liệu hiện để chạy hiệu ứng nở vòng nguyệt quế và trượt chữ.
  useEffect(() => {
    const grid = statsRef.current
    if (!grid || reducedMotion() || !('IntersectionObserver' in window)) return undefined
    grid.classList.add('is-armed')
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      grid.classList.add('is-counting')
      observer.disconnect()
    }, { threshold: 0.3 })
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])

  // Trang dựng sau khi tải nên trình duyệt không tự cuộn tới #san-pham (link "Sản phẩm" ở footer).
  useEffect(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  }, [])

  return (
    <main className="about-page" ref={pageRef}>
      <section className="about-hero" aria-label="Giới thiệu Viettel Money">
        <div className="about-hero-visual" aria-hidden="true">
          <img className="about-hero-cutout" src="/figma/about/hero-cutout.png" alt="" />
          <img className="about-cloud about-cloud--1" src="/figma/about/cloud.svg" alt="" />
          <img className="about-cloud about-cloud--2" src="/figma/about/cloud.svg" alt="" />
          <div className="about-hero-sky" aria-hidden="true">
            {desktopClouds.map(([x, y, w, h, opacity, blur]) => (
              <span key={`${x},${y}`} style={{ left: `${x / 14.4}%`, top: y - NAV_HEIGHT, width: `${w / 14.4}%`, height: h, opacity, filter: `blur(${blur}px)` }} />
            ))}
          </div>
          <div className="about-hero-clouds">
            {heroClouds.map(([x, y, w, h, opacity, blur]) => (
              <span key={`${x},${y}`} style={{ left: x, top: y, width: w, height: h, opacity, filter: `blur(${blur}px)` }} />
            ))}
          </div>
          <div className="about-app-glass">
            <div className="about-app-badge">
              <img src="/figma/1-VmHeroIconVm.png" alt="" />
            </div>
          </div>
        </div>
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <span className="about-eyebrow">VỀ VIETTEL MONEY</span>
            <h1>
              Viettel Money<br />
              là hệ sinh thái<br />
              <span>tài chính số</span>
            </h1>
            <p>
              Đáp ứng mọi nhu cầu thanh toán và tài chính với tiêu chuẩn bảo mật quốc tế, Viettel Money mang đến cuộc sống số an toàn và dễ dàng cho mọi khách hàng.
            </p>
          </div>
        </div>
        <a className="about-scroll-pill" href="#about-ai" aria-label="Cuộn xuống nội dung">
          <span />
        </a>
      </section>

      <section className="about-assistant container" id="about-ai">
        <div className="about-assistant-copy">
          <h2>
            Viettel Money có<br />
            trợ lý tài chính<br />
            với <span className="about-ai-gradient">AI</span>
          </h2>
          <p>
            Hỏi đáp bằng ngôn ngữ tự nhiên, theo dõi giao dịch và nhận nhắc lịch thanh toán, ưu đãi – gọn trong một cuộc trò chuyện.
          </p>
        </div>
        <div className="about-stage" ref={stageRef}>
          <img className="about-stage-glow" src="/figma/about/glow.svg" alt="" />
          <img className="about-stage-orb" src="/figma/about/orb.png" alt="" />
          <img className="about-stage-mascot" src="/figma/assistant.png" alt="Trợ lý ảo Viettel Money" />
          <img className="about-stage-sparkle" src="/figma/about/sparkle.svg" alt="" />
          {assistantChips.map((label, idx) => (
            // Chữ ẩn giữ sẵn bề rộng nhãn để khi gõ không bị nhảy khung.
            <span key={label} className={`about-chip about-chip--${idx + 1}${typed < label.length ? ' is-typing' : ''}`} aria-label={label}>
              <span className="about-chip-ghost" aria-hidden="true">{label}</span>
              <span className="about-chip-typed" aria-hidden="true">{label.slice(0, typed)}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="about-story">
        <img className="about-story-ribbon" src="/figma/about/ribbon.png" alt="" />
        <div className="container about-story-inner">
          <div className="about-story-copy">
            <h2>Câu chuyện của chúng tôi</h2>
            <p className="about-story-org">Tổng Công ty Dịch vụ Tài chính số Viettel</p>
            <p>
              Tổng Công ty Dịch vụ Tài chính Số Viettel (VDF). VDF hoạt động tập trung trong lĩnh vực Tài chính số.
            </p>
            <p>
              Sự thành lập của VDF đã đặt nền móng cho quá trình chuyển dịch số, là mảnh ghép hoàn thiện nằm trong chiến lược &ldquo;Kiến tạo xã hội số&rdquo; của Tập đoàn Công nghiệp – Viễn thông Quân đội.
            </p>
          </div>
          <div className="about-story-visual">
            <img className="about-story-group" src="/figma/about/story-group.png" alt="Người dùng trẻ trải nghiệm Viettel Money" loading="lazy" />
            <blockquote className="about-quote-card">
              <small>Nằm trong chiến lược</small>
              <strong>“Kiến tạo xã hội số”</strong>
              <span>Tập đoàn Công nghiệp – Viễn thông Quân đội</span>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="about-stats container">
        <header className="about-stats-header">
          <span className="about-eyebrow">SỐ LIỆU TIÊU BIỂU</span>
          <h2>Viettel Money trong những con số</h2>
        </header>
        <div className="about-laurel-grid" ref={statsRef}>
          {stats.map(([value, label], index) => <StatItem key={label} value={value} label={label} index={index} />)}
        </div>
      </section>

      <section className="about-vision container">
        <div className="about-vision-art">
          <img src="/figma/about/vision-3d.png" alt="Hạ tầng và dịch vụ số Viettel Money" loading="lazy" />
        </div>
        <div className="about-vision-copy">
          <span className="about-eyebrow">TẦM NHÌN VÀ SỨ MỆNH</span>
          <h2>
            Ở đâu có sóng viễn thông,<br />
            ở đó có <span>hạ tầng và dịch vụ số</span>
          </h2>
          <p>
            Viettel Digital Finance (VDF) tiên phong áp dụng và cung cấp những giải pháp công nghệ hiện đại hàng đầu thế giới, phá bỏ mọi khoảng cách, đưa &ldquo;Số&rdquo; trở nên an toàn, đơn giản tới tất cả người dân Việt Nam cũng như các đối tác trên thị trường quốc tế.
          </p>
        </div>
      </section>

      <section className="about-products container" id="san-pham">
        <div className="about-products-copy">
          <img className="about-mist" src="/figma/about/mist.svg" alt="" />
          <span className="about-eyebrow">SẢN PHẨM</span>
          <h2>Viettel Money với hệ sinh thái thanh toán số tiện dụng dành cho cá nhân và doanh nghiệp</h2>
          <p>Gọi *998# khi không có kết nối mạng</p>
        </div>
        <div className="about-product-cards">
          {productCards.map(card => (
            <article key={card.title} className="about-product-card">
              <div className="about-product-text">
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
                <Button onClick={onDemo}>Tìm hiểu thêm</Button>
              </div>
              <div className="about-product-media">
                <img className="about-product-stage" src="/figma/about/stage.svg" alt="" />
                <img className="about-product-img" src={card.image} alt={card.title} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-closing">
        <div className="container about-closing-inner">
          <div className="about-closing-copy">
            <p>
              Vì Viettel Money tin rằng, dù ở thành phố hay vùng quê, ai cũng xứng đáng có một cuộc sống số <span>an toàn</span> và <span>đơn giản</span>.
            </p>
            <p>
              Viettel Money muốn chuyện tiền bạc hằng ngày trở nên nhẹ nhàng và gần gũi với mọi người.
            </p>
            <Button onClick={onDownload}>Tải ứng dụng Viettel Money miễn phí</Button>
          </div>
          <div className="about-closing-art">
            <img src="/figma/about/closing-3d.png" alt="Hệ sinh thái Viettel Money cho mọi người" loading="lazy" />
          </div>
        </div>
      </section>
    </main>
  )
}
