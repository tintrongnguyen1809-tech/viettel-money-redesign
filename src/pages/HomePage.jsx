import PaymentPage from './PaymentPage.jsx'
import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import QuickPurchaseForm from '../components/QuickPurchaseForm.jsx'
import QuickPayCoachMark from '../components/QuickPayCoachMark.jsx'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import FloatingSupport from '../components/FloatingSupport.jsx'
import DownloadGuide from '../components/DownloadGuide.jsx'
import LoginPage from './LoginPage.jsx'
import LoginSuccessPage from './LoginSuccessPage.jsx'
import ProfilePage from './ProfilePage.jsx'
import TelecomServicePage from './TelecomServicePage.jsx'
import PromotionPage from './PromotionPage.jsx'
import NewsPage from './NewsPage.jsx'
import NewsDetailPage from './NewsDetailPage.jsx'
import FaqPage from './FaqPage.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import { commonFaqs, FAQ_PAGE_PATH } from '../faqData.js'
import AboutPage from './AboutPage.jsx'
import { signOutDemo } from '../demoSession.js'
import useMediaQuery, { COMPACT_QUERY, MOBILE_QUERY } from '../useMediaQuery.js'
import './access.css'

const promotions = [
  ['Đi xe buýt miễn phí tại TP.HCM cùng Viettel Money', '02/11/2026', 'Di chuyển'],
  ['Nhận ngay 25.000đ khi mở tài khoản Tiền di động trên Viettel Money', '30/10/2026', 'Tài khoản'],
  ['Viettel Money x BOE: Chọn đúng gu, nhận ưu đãi đến 40%', '14/09/2026', 'Mua sắm'],
  ['Đi GreenSM – Thanh toán Viettel Money: Nhận loạt ưu đãi hấp dẫn đến 50K', '11/09/2026', 'Di chuyển'],
]

const news = [
  ['Viettel Money được vinh danh Fintech Tiêu biểu tại Giải thưởng Ngân hàng Việt Nam Tiêu biểu (VOBA) 2025', '13/10/2025'],
  ['Hướng dẫn liên kết Viettel Money với VNeID để nhận chi trả an sinh xã hội', '29/08/2025'],
  ['Viettel Money là đại diện Việt Nam duy nhất ghi dấu tại Excellence Awards 2025 với trải nghiệm khách hàng xuất sắc', '07/07/2025'],
  ['Mở app là có quà – Nhận voucher thanh toán hóa đơn tới 50K', '10/11/2026'],
]

const benefits = [
  ['Chuyển tiền và thanh toán nhanh chóng', 'Thực hiện giao dịch 24/7 chỉ với vài chạm. Hỗ trợ hàng ngàn dịch vụ.'],
  ['Nạp/Rút tiền linh hoạt', 'Nạp tiền từ thẻ ngân hàng, rút tiền tại quầy Viettel hoặc ATM.'],
  ['An toàn bảo mật', 'Bảo mật đa lớp, chứng chỉ PCI DSS quốc tế và các tiêu chuẩn bảo mật hàng đầu'],
  ['Ưu đãi và Khuyến mãi', 'Nhận ngay quà tặng và giảm giá khi thanh toán các dịch vụ Viettel.'],
  ['Quản lý tài chính cá nhân', 'Biểu đồ trực quan, theo dõi thu chi dễ dàng'],
  ['Vay tiêu dùng', 'Hỗ trợ vay tín chấp nhanh và đăng ký thẻ ảo'],
]

const services = ['Điện thoại', 'Tài chính', 'Hoá đơn', 'Đi lại', 'Giải trí']
const phoneServices = ['Nạp data', 'Nạp ĐT', 'Mua Thẻ ĐT', 'ĐT trả sau', '5G', 'Mua thẻ data']
const asset = (name) => `/figma/${name}`
const numberedAsset = (name, index, extension) => asset(`${name}${index || ''}.${extension}`)

// Tự chuyển banner mỗi 3,5s (Kevin yêu cầu 06/12/2026). Dừng khi rê chuột/focus vào banner,
// khi tab bị ẩn, hoặc khi người dùng bật "giảm chuyển động". Bấm chuyển tay thì đếm lại từ đầu.
const HERO_AUTOPLAY_MS = 3500

// Banner 2–4 trên tablet/mobile theo Figma "Mobile / Home — Hero Carousel" (2997:13125) và
// "Tablet / Home — Hero Carousel" (2997:12334): khung 560px, chữ góc trên trái, ảnh neo đáy phải.
function CompactCampaign({ slide, onDownload }) {
  const brand = <strong className="cm-brand"><img src={asset('1-VmHeroIconVm.png')} alt="" />viettel money</strong>
  if (slide === 1) return (
    <div className="cm cm--loan">
      <img className="cm-loan-art" src={asset('banner-2.png')} alt="" />
      <div className="cm-copy">
        {brand}
        <span className="cm-category">GIẢI PHÁP TÀI CHÍNH</span>
        <h1>Vay tiền linh hoạt</h1>
        <p>Khám phá các khoản vay từ đối tác và xem điều kiện đăng ký trên ứng dụng Viettel Money.</p>
        <div className="cm-actions">
          <Button onClick={onDownload}>Xem lựa chọn vay</Button>
          <button type="button" className="cm-link" onClick={onDownload}>Tìm hiểu thêm <span aria-hidden="true">→</span></button>
        </div>
        <small>Lãi suất, phí và điều kiện tùy từng sản phẩm vay.</small>
      </div>
    </div>
  )
  if (slide === 2) return (
    <div className="cm cm--flight">
      <span className="cm-crop cm-plane" aria-hidden="true"><img src={asset('banner-3.png')} alt="" /></span>
      <span className="cm-crop cm-attendant" aria-hidden="true"><img src={asset('banner-3.png')} alt="" /></span>
      <div className="cm-copy">
        {brand}
        <h1>BÍ QUYẾT</h1>
        <p className="cm-search"><img src={asset('0-VuesaxLinearSearchApple.svg')} alt="" />MUA VÉ MÁY BAY GIÁ RẺ</p>
        <p>10 MẸO GIÚP TIẾT KIỆM TỐI ĐA</p>
      </div>
    </div>
  )
  return (
    <div className="cm cm--savings">
      <span className="cm-crop cm-savings-art" aria-hidden="true"><img src={asset('banner-4.png')} alt="" /></span>
      <div className="cm-copy">
        {brand}
        <div className="cm-rate">
          <div className="cm-rate-lead"><Button onClick={onDownload}>TÍCH LŨY</Button><span>LỜI TỚI</span></div>
          <h1 aria-label="9,2 phần trăm mỗi năm"><b>9,2</b><span><strong>%</strong>Năm</span></h1>
        </div>
        <p>Nhận tiền lời mỗi ngày - Thao tác dễ dàng - An toàn tuyệt đối</p>
      </div>
    </div>
  )
}

function Hero({ onDownload }) {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const compact = useMediaQuery(COMPACT_QUERY)
  const titles = ['Tài chính số', 'Vay tiền linh hoạt', 'Bí quyết mua vé máy bay giá rẻ', 'Tích lũy']
  const touchStart = useRef(null)
  function move(step) {
    setSlide(current => (current + step + titles.length) % titles.length)
  }
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setTimeout(() => { if (!document.hidden) move(1) }, HERO_AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [slide, paused])
  function endSwipe(event) {
    if (touchStart.current === null) return
    const distance = event.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1)
  }
  return (
    <section className="hero" aria-label="Banner nổi bật" aria-roledescription="carousel"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setPaused(true) }} onPointerLeave={event => { if (event.pointerType === 'mouse') setPaused(false) }}
      onFocus={event => { if (event.target.matches(':focus-visible')) setPaused(true) }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false) }}
      onTouchStart={event => { touchStart.current = event.touches[0].clientX }} onTouchEnd={endSwipe}>
      {slide === 0 ? <>
      <img className="hero-photo" src={asset('1-BgPhoto.png')} alt="" />
      <img className="hero-overlay" src={asset('1-OverlayGradient.svg')} alt="" />
      <img className="hero-glow" src={asset('1-BrandGlow.svg')} alt="" />
      <div className="container hero-inner">
        <img className="hero-motif" src={asset('1-LotusMotif.svg')} alt="" />
        <div className="hero-copy">
          <div className="hero-logo" aria-label="Viettel Money"><img src={asset('1-VmHeroIconVm.png')} alt="" /><strong><span>viettel</span>money</strong></div>
          <p className="hero-eyebrow">HỆ SINH THÁI</p>
          <h1 id="hero-title">Tài chính số <span>Cho mọi người Việt</span></h1>
          <p>Kết nối nhịp sống Việt qua chuyển tiền, thanh toán QR và nạp tiền. An toàn, dễ dàng, dành cho tất cả mọi người.</p>
          <div className="actions">
            <Button variant="ghost" href="#gioi-thieu">Tìm hiểu thêm <img src={asset('1-VuesaxLinearArrowRight.svg')} alt="" /></Button>
            <Button onClick={onDownload}><img src={asset('1-Download.svg')} alt="" /> Tải ứng dụng</Button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-status"><img src={asset('1-TxDot.svg')} alt="" /> Giao dịch thành công</div>
          <div className="hero-qr"><img src={asset('1-VietqrImage1.png')} alt="" /><div><strong>VietQR</strong><br />Quét — Trả ngay</div></div>
        </div>
      </div>
      </> : compact ? <CompactCampaign slide={slide} onDownload={onDownload} /> : (
        <div className={`campaign campaign--${slide + 1}`}>
          <img className="campaign-art" src={asset(`banner-${slide + 1}.png`)} alt={slide === 2 ? titles[slide] : ''} />
          {slide === 1 && <div className="campaign-copy">
            <strong><img src={asset('1-VmHeroIconVm.png')} alt="" /> viettel money</strong>
            <span>GIẢI PHÁP TÀI CHÍNH</span>
            <h1>Vay tiền linh hoạt</h1>
            <p>Khám phá các khoản vay từ đối tác và xem điều kiện đăng ký trên ứng dụng Viettel Money.</p>
            <Button onClick={onDownload}>Tìm hiểu thêm →</Button>
            <small>Lãi suất, phí và điều kiện tùy từng sản phẩm vay.</small>
          </div>}
          {slide === 3 && <div className="savings-copy">
            <div className="savings-offer">
              <div className="savings-lead">
                <Button onClick={onDownload}>TÍCH LŨY</Button>
                <span>LỜI TỚI</span>
              </div>
              <h1 aria-label="9,2 phần trăm mỗi năm"><b>9,2</b><span><strong>%</strong>Năm</span></h1>
            </div>
            <p>Nhận tiền lời mỗi ngày - Thao tác dễ dàng - An toàn tuyệt đối</p>
          </div>}
        </div>
      )}
      <div className="carousel-controls">
        <button type="button" aria-label="Banner trước" onClick={() => move(-1)}><img src={asset('1-VuesaxLinearArrowCircleRight.svg')} alt="" /></button>
        <button type="button" aria-label="Banner tiếp theo" onClick={() => move(1)}><img src={asset('1-VuesaxLinearArrowCircleRight.svg')} alt="" /></button>
      </div>
      <div className="carousel-position" style={{ '--slide': slide }}>
        <span className="carousel-announcement" aria-live="polite" aria-atomic="true">Banner {slide + 1} / {titles.length}</span>
        {/* Chấm phân trang bấm được: chuyển thẳng tới banner tương ứng */}
        {titles.map((title, index) => (
          <button key={title} type="button" className={index === slide ? 'selected' : ''} aria-label={`Banner ${index + 1}: ${title}`} aria-current={index === slide ? 'true' : undefined} onClick={() => setSlide(index)} />
        ))}
      </div>
    </section>
  )
}

function QuickServices({ onDownload, onDemo }) {
  const [service, setService] = useState(services[0])
  const [phoneService, setPhoneService] = useState(phoneServices[0])
  const [phone, setPhone] = useState('')
  const canPreview = /^0\d{9}$/.test(phone)
  const categoriesRef = useRef(null)

  return (
    <section className="container quick-services" id="dich-vu">
      <QuickPayCoachMark targetRef={categoriesRef} />
      <div className="service-categories" ref={categoriesRef}>
        <h2>Thanh toán tiện ích nhanh</h2>
        <div className="service-list">
          {services.map((item, index) => (
            <button key={item} type="button" aria-pressed={item === service} onClick={() => setService(item)}>
              <img src={numberedAsset('2-Artwork', index, 'svg')} alt="" />{item}
            </button>
          ))}
        </div>
      </div>
      {service === services[0] ? (
        <>
          <div className="filter-row" aria-label="Dịch vụ điện thoại">
            {phoneServices.map((item) => <Button key={item} variant={item === phoneService ? 'primary' : 'outline'} aria-pressed={item === phoneService} onClick={() => setPhoneService(item)}>{item}</Button>)}
          </div>
          <div className="quick-columns">
            {phoneServices.slice(0, 3).includes(phoneService) ? <QuickPurchaseForm key={phoneService} service={phoneService} onDemo={onDemo} /> : <form onSubmit={(event) => { event.preventDefault(); onDemo() }}>
              <Input label="Điền SĐT để mua gói (*)" type="tel" inputMode="numeric" placeholder="Số điện thoại cần thanh toán (*)" maxLength={10} value={phone} onChange={(event) => setPhone(event.target.value)} />
              <div className="service-feedback" aria-live="polite">
                {!canPreview && <img src={asset('topup-empty.svg')} alt="" />}
                <p>{canPreview ? `${phoneService} · Gói demo` : 'Chưa tìm thấy gói cước phù hợp, vui lòng nhập số điện thoại'}</p>
              </div>
              <Button type="submit" disabled={!canPreview}>Mua ngay</Button>
            </form>}
            <aside className="download-card">
              <h3>Tải ứng dụng Viettel Money</h3>
              <div className="download-card-body">
                <p>Thanh toán nhanh hơn,<br />nhận thêm nhiều ưu đãi mỗi ngày.</p>
                <img src={asset('2-QrViettelmoneyVn.svg')} alt="Mã QR Viettel Money" />
              </div>
              <div className="actions">
                <Button variant="outline" href="https://apps.apple.com/us/app/viettel-money/id1344204781" target="_blank" rel="noopener noreferrer"><img src={asset('2-IconAppStore.png')} alt="" /> App Store</Button>
                <Button variant="outline" href="https://apps.apple.com/us/app/viettel-money/id1344204781" target="_blank" rel="noopener noreferrer"><img src={asset('2-IconChPlay.png')} alt="" /> CH Play</Button>
              </div>
            </aside>
          </div>
        </>
      ) : <p className="service-feedback">Dịch vụ {service.toLowerCase()} sẽ có trong bản demo tiếp theo.</p>}
    </section>
  )
}

function Benefits() {
  const [active, setActive] = useState(null)
  const tags = [['CHUYỂN TIỀN VÀ THANH TOÁN', 'NẠP/RÚT TIỀN', 'AN TOÀN BẢO MẬT'], ['KHUYẾN MÃI', 'QUẢN LÝ', 'VAY TIÊU DÙNG']]
  return (
    <section className="container content-section benefits" id="gioi-thieu">
      <h2>Viettel Money – Hệ sinh thái số tài chính toàn diện</h2>
      <p className="section-intro">Giải pháp thanh toán số an toàn, nhanh chóng và tiện lợi, đồng hành cùng mọi nhu cầu trong cuộc sống.</p>
      <div className="benefit-layout">
        {[benefits.slice(0, 3), benefits.slice(3)].map((column, index) => (
          <div className={`benefit-column benefit-column--${index + 1}`} key={column[0][0]}>
            {column.map(([title, description], i) => {
              const featureIndex = index * 3 + i
              const isFocused = active === featureIndex
              return (
                <button
                  type="button"
                  key={title}
                  className={`benefit-item ${isFocused ? 'is-focused' : ''}`}
                  style={{ '--item-order': featureIndex * 2 }}
                  aria-pressed={isFocused}
                  onClick={() => setActive(current => (current === featureIndex ? null : featureIndex))}
                >
                  {!isFocused && <strong className="benefit-tag">{tags[index][i]}</strong>}
                  <h3>{title}</h3>
                  <p>{description}</p>
                </button>
              )
            })}
          </div>
        ))}
        {/* Mobile (Figma 2691:7668): điện thoại ở đầu khi chưa chọn, nằm ngay dưới mục đang chọn khi có chọn */}
        <div className={`benefit-phone ${active !== null ? 'is-feature' : ''}`} style={{ '--phone-order': active === null ? -1 : active * 2 + 1 }}>
          <div>
            <img
              src={asset(active !== null ? `3-Feature${active}.png` : '3-Image17.png')}
              alt={active !== null ? benefits[active][0] : 'Ứng dụng Viettel Money'}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function Products({ onDemo }) {
  return (
    <section className="container content-section products">
      <h2>Sản phẩm</h2>
      <p className="section-intro">Viettel Money cung cấp cho Khách hàng những sản phẩm với tính năng nổi trội</p>
      <div className="product-grid">
        <article className="panel product product--main">
          <h3>Viettel Money</h3><p>Giải pháp chuyển tiền và thanh toán nhanh chóng</p>
          <ul><li>Không tính phí duy trì</li><li>Thanh toán đa nền tảng</li></ul>
          <Button href="#gioi-thieu">Tìm hiểu thêm</Button>
          <div className="product-art">
            <img src={asset('4-Screen2.png')} alt="" loading="lazy" />
            <img src={asset('4-Main.png')} alt="Màn hình ứng dụng Viettel Money" loading="lazy" />
            <img src={asset('4-Screen1.png')} alt="" loading="lazy" />
          </div>
        </article>
        <article className="panel product product--gift">
          <h3>Quà tặng điện tử</h3><p>Nền tảng quà tặng điện tử giúp gửi quà nhanh chóng</p>
          <Button onClick={onDemo}>Tặng quà ngay</Button>
        </article>
        <article className="panel product product--payment">
          <h3>Cổng thanh toán</h3><p>Chấp nhận thanh toán tại website/ứng dụng của đối tác</p>
          <Button onClick={onDemo}>Tìm hiểu thêm</Button>
        </article>
      </div>
    </section>
  )
}

// Chấm phân trang cho hàng thẻ cuộn ngang trên mobile (Figma: Carousel → Pagination)
function CarouselDots({ track, itemCount }) {
  const [pages, setPages] = useState(1)
  const [page, setPage] = useState(0)
  useEffect(() => {
    const element = track.current
    if (!element) return
    const update = () => {
      const total = Math.max(1, Math.round(element.scrollWidth / element.clientWidth))
      const maxScroll = element.scrollWidth - element.clientWidth
      setPages(total)
      setPage(maxScroll > 0 ? Math.round(element.scrollLeft / maxScroll * (total - 1)) : 0)
    }
    update()
    element.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      element.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [track, itemCount])
  if (pages < 2) return null
  const goTo = index => {
    const element = track.current
    element.scrollTo({ left: (element.scrollWidth - element.clientWidth) * index / (pages - 1), behavior: 'smooth' })
  }
  return <div className="carousel-dots">
    {Array.from({ length: pages }, (_, index) => <button type="button" key={index} aria-label={`Trang ${index + 1}`} aria-current={index === page ? 'true' : undefined} onClick={() => goTo(index)} />)}
  </div>
}

function StorySection({ title, stories, imageGroup, filters = [], id, moreHref, cardLinks = {}, onDemo }) {
  const [filter, setFilter] = useState(filters[0])
  const track = useRef(null)
  const visibleStories = stories.map((story, index) => ({ story, index }))
    .filter(({ story }) => filter === filters[0] || story[2] === filter)

  function navigateTo(target, event) {
    if (event) event.preventDefault()
    history.pushState(null, '', target)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }

  return (
    <section className={`container content-section ${filters.length ? 'promotions' : 'news'}`} id={id}>
      <h2>{title}</h2>
      {filters.length > 0 && (
        <div className="filter-row">
          {filters.map((item) => <Button key={item} variant={item === filter ? 'primary' : 'outline'} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</Button>)}
        </div>
      )}
      <div className="story-grid" ref={track}>
        {visibleStories.map(({ story: [headline, date], index }) => {
          const target = cardLinks[index]
          return (
            <article
              className={`story panel ${target ? 'story--clickable' : ''}`}
              key={headline}
              role={target ? 'link' : undefined}
              tabIndex={target ? 0 : undefined}
              onClick={target ? () => navigateTo(target) : undefined}
              onKeyDown={target ? e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  navigateTo(target)
                }
              } : undefined}
            >
              <img src={numberedAsset(`${imageGroup}-Thumbnail`, index, 'png')} alt="" loading="lazy" />
              <div><p>{date}</p><h3>{headline}</h3></div>
            </article>
          )
        })}
      </div>
      <CarouselDots track={track} itemCount={visibleStories.length} />
      {moreHref ? (
        <Button href={moreHref} onClick={e => navigateTo(moreHref, e)}>Xem thêm</Button>
      ) : (
        <Button onClick={onDemo}>Xem thêm</Button>
      )}
    </section>
  )
}

function GettingStarted() {
  const track = useRef(null)
  return (
    <>
      <section className="container content-section partners">
        <h2>Đối tác của Viettel Money</h2>
        <div className="partner-grid" ref={track}>
          {Array.from({ length: 5 }, (_, index) => (
            <div className="panel" key={index}><img src={numberedAsset('7-Logo', index, 'png')} alt="" loading="lazy" /></div>
          ))}
        </div>
        <CarouselDots track={track} itemCount={5} />
      </section>
      <RegistrationGuide />
    </>
  )
}

const guides = [
  {
    "name": "Đăng ký/Đăng nhập",
    "steps": [
      {
        "label": "Tải ứng dụng Viettel Money",
        "image": "8-Image17.png",
        "angle": "170.018deg",
        "description": "Tải miễn phí bằng cách tìm kiếm ứng dụng Viettel Money trên App Store hoặc Google Play Store"
      },
      {
        "label": "Nhập số điện thoại và xác nhận mã OTP gửi qua tin nhắn",
        "image": "registration-2.png",
        "angle": "170.018deg",
        "description": "Mở ứng dụng và nhập số điện thoại bạn muốn đăng ký Viettel Money sau đó nhập mã xác thực OTP được gửi qua tin nhắn tới số thuê bao đăng ký"
      },
      {
        "label": "Tại màn hình trang chủ → chọn \"Xác thực thông tin\"",
        "image": "registration-3.png",
        "angle": "170.018deg",
        "description": "Vị trí góc trên bên trái màn hình"
      },
      {
        "label": "Chọn \"Xác thực ngay\"",
        "image": "registration-4.png",
        "angle": "170.018deg",
        "description": "Chọn \"Xem chi tiết\" để tìm hiểu thêm thông tin"
      },
      {
        "label": "Thực hiện eKYC (Cung cấp thông tin CCCD và ghi hình khuôn mặt)",
        "image": "registration-5.png",
        "angle": "171.517deg",
        "description": "Thực hiện Chụp ảnh, Quét chip CCCD và Chụp hình khuôn mặt"
      },
      {
        "label": "Xác thực thành công → Hoàn tất đăng ký",
        "image": "registration-6.png",
        "angle": "170.018deg",
        "description": "Cảm ơn bạn đã tin tưởng lựa chọn sử dụng Viettel Money"
      }
    ]
  },
  {
    "name": "Nạp tiền vào Viettel Money",
    "steps": [
      {
        "label": "Nạp tiền từ liên kết thẻ ATM ngân hàng",
        "image": "guide-Image26.png",
        "angle": "171.488deg",
        "description": "Bước 1: Tại màn hình chính chọn “Nạp tiền”\n​\nBước 2: Nhập số tiền và chọn Tài khoản cần nạp tiền\n​\nBước 3: Lựa chọn ngân hàng đã liên kết hoặc thêm mới\n​\nBước 4: Xác nhận thông tin nạp tiền\n​\nBước 5: Xác thực OTP để hoàn tất nạp tiền"
      },
      {
        "label": "Nạp tiền từ chuyển khoản ngân hàng vào Tài khoản ViettelPay",
        "image": "guide-Image25.png",
        "angle": "171.178deg",
        "description": "Bước 1: Tại màn hình chính chọn “Tổng tài sản”\n​\nBước 2: Nhấn vào Biểu tượng Sao chép để sao chép số tài khoản\n​\nBước 3: Vào App ngân hàng khác chọn chuyển khoản liên ngân hàng nhanh 24/7\n​\nBước 4: Chọn \"Ngân hàng Quân đội (MB)\", Nhập \"số tài khoản ViettelPay\"\n​\nBước 5: Kiểm tra thông tin chuyển khoản và xác nhận chuyển khoản"
      },
      {
        "label": "Nạp tiền từ chuyển khoản ngân hàng vào Tài khoản Tiền di động (Mobile Money)",
        "image": "guide-Image27.png",
        "angle": "164.898deg",
        "description": "Bước 1: Vào App ngân hàng khác chọn \"Chuyển tiền\"\n​\nBước 2: Chọn Ngân hàng thụ hưởng là \"Viettel Money\"\n​\nBước 3: Chọn số tài khoản là \"Số điện thoại\"\n​\nBước 4: Kiểm tra thông tin, nhập số tiền cần chuyển\n​\nBước 5: Nhập Mật khẩu và mã OTP để hoàn tất"
      },
      {
        "label": "Nạp tiền từ tài khoản Viettel Money khác",
        "image": "guide-Image28.png",
        "angle": "170.018deg",
        "description": "Bước 1: Tại màn hình chính chọn “Chuyển tiền”\n​\nBước 2: Chọn “Chuyển đến số điện thoại”\n​\nBước 3: Nhập \"Số điện thoại người nhận\"\n​\nBước 4: Nhập \"Số tiền\", chọn \"Tài khoản chuyển khoản và nội dung\"\n​\nBước 5: Nhập Mật khẩu và mã OTP để hoàn tất"
      },
      {
        "label": "Nạp tiền tại cửa hàng Viettel trên toàn quốc",
        "image": "guide-Image29.png",
        "angle": "170.018deg",
        "description": "Bước 1: Tại màn hình chính chọn “Ảnh cá nhân”\n​\nBước 2: Kéo xuống và chọn \"Tìm điểm giao dịch\"\n​\nBước 3: Chọn Tra cứu điểm giao dịch chuyển tiền Viettel\n​\nBước 4: Chọn “Điểm Nạp/ Rút Chuyển tiền” hoặc “Cửa hàng Viettel”\n​\nBước 5: Nhập khu vực tìm kiếm trên bản đồ để tìm điểm giao dịch gần nhất"
      }
    ]
  },
  {
    "name": "Kích hoạt Tiền di động",
    "steps": [
      {
        "label": "Tại màn hình trang chủ → nhấn vào Ảnh cá nhân",
        "image": "guide-Image30.png",
        "angle": "171.488deg",
        "description": ""
      },
      {
        "label": "Chọn “Quản lý nguồn tiền”",
        "image": "guide-Image32.png",
        "angle": "170.018deg",
        "description": ""
      },
      {
        "label": "Chọn “Tiền di động (Mobile Money) - Tìm hiểu thêm”",
        "image": "guide-Image33.png",
        "angle": "170.018deg",
        "description": ""
      },
      {
        "label": "Chọn “Đăng ký miễn phí”",
        "image": "guide-Image34.png",
        "angle": "170.018deg",
        "description": ""
      },
      {
        "label": "Thực hiện xác thực thông tin",
        "image": "guide-Image35.png",
        "angle": "170.018deg",
        "description": ""
      },
      {
        "label": "Xác thực thành công → Hoàn tất đăng ký",
        "image": "guide-Image31.png",
        "angle": "170.018deg",
        "description": ""
      }
    ]
  }
]

function RegistrationGuide({ support = false }) {
  const [active, setActive] = useState(1)
  const [tab, setTab] = useState(0)
  const compact = useMediaQuery(COMPACT_QUERY)
  const steps = guides[tab].steps
  const current = active || 1
  const selected = steps[current - 1]
  const openFlow = index => { if (index !== tab) { setTab(index); setActive(1) } }

  if (compact) return (
      <section className="container content-section guide guide--compact">
        {!support && <h2>Trở thành khách hàng của Viettel Money</h2>}
        <div className="guide-panel">
          {guides.map((guide, index) => {
            const open = index === tab
            return <div key={guide.name}>
              <button type="button" className="guide-flow-toggle" aria-expanded={open} aria-controls={`guide-flow-${index}`} onClick={() => openFlow(index)}>{guide.name}</button>
              {open && <div className="guide-step" id={`guide-flow-${index}`}>
                <ol className="guide-stepper" aria-label={`Các bước ${guide.name}`}>
                  {steps.map((step, i) => <li key={step.label}>
                    <button type="button" aria-current={current === i + 1 ? 'step' : undefined} aria-label={`Bước ${i + 1}: ${step.label}`} onClick={() => setActive(i + 1)}>{i + 1}</button>
                  </li>)}
                </ol>
                <h3 className="guide-step-title" aria-live="polite">{selected.label}</h3>
                <div className="guide-carousel">
                  <button type="button" className="guide-arrow guide-arrow--prev" aria-label="Bước trước" disabled={current === 1} onClick={() => setActive(current - 1)} />
                  <div className="guide-phone"><div className="guide-screen">
                    <img src={asset(selected.image)} alt={selected.label} loading="lazy" />
                  </div></div>
                  <button type="button" className="guide-arrow guide-arrow--next" aria-label="Bước tiếp theo" disabled={current === steps.length} onClick={() => setActive(current + 1)} />
                </div>
                {selected.description && <p className="guide-step-desc">{selected.description}</p>}
              </div>}
            </div>
          })}
        </div>
        {!support && <a className="guide-all" href="/ho-tro">Xem tất cả</a>}
      </section>
  )

  return (
      <section className="container content-section guide">
        {!support && <h2>Trở thành khách hàng của Viettel Money</h2>}
        <div className="guide-labels" role="group" aria-label="Chủ đề hướng dẫn">
          {guides.map((guide, index) => <button type="button" key={guide.name} aria-pressed={index === tab} onClick={() => openFlow(index)}>{guide.name}</button>)}
        </div>
        <div className="guide-body">
          <div className="guide-phone"><div className="guide-screen">
            <img src={asset(selected.image)} alt={selected.label} loading="lazy" />
          </div></div>
          <div className="guide-instructions"><ol>
            {steps.map(({ label, description, angle }, i) => <li key={label} style={{ "--guide-angle": angle }} className={active === i + 1 ? 'selected' : ''}>
              <button type="button" aria-pressed={active === i + 1} onClick={() => setActive(current => (current === i + 1 ? 0 : i + 1))}><span>{label}</span>{active === i + 1 && description && <small>{description}</small>}</button>
            </li>)}
          </ol><a className="guide-all" href={support ? '#faq' : '/ho-tro'}>Xem tất cả</a></div>
        </div>
      </section>
  )
}

function SupportPage() {
  return <main className="support-page">
    <header className="support-banner"><h1>Hướng dẫn dịch vụ</h1><p>Hệ thống hỗ trợ hoàn toàn miễn phí qua tổng đài và trực tuyến<br />Mạng lưới hơn 200.000 điểm giao dịch trên toàn quốc</p></header>
    <nav className="breadcrumb container" aria-label="Breadcrumb">
      <a href="/">Trang chủ</a><span aria-hidden="true">/</span><span aria-current="page">Hỗ trợ</span>
    </nav>
    <RegistrationGuide support />
    {/* Figma: Support FAQ — Giải đáp thường gặp (3081:34475). 6 câu đầu của trang Hỏi đáp (Kevin chọn 06/12/2026, có câu trả lời nguyên văn từ viettelmoney.vn) */}
    <section className="support-faq container" id="faq"><h2>Giải đáp thường gặp</h2>
      <FaqAccordion items={supportFaqs} />
      <Button className="support-faq-all" href={FAQ_PAGE_PATH}>Xem tất cả</Button>
    </section>
  </main>
}

const supportFaqs = commonFaqs.slice(0, 6).map((item, index) => ({ ...item, number: index + 1 }))

const securityNotes = [
  [
    "Sinh trắc học khuôn mặt tăng bảo mật cho giao dịch chuyển, nạp, rút tiền và thanh toán trực tuyến.",
    "Từ ngày 1/1/2025, theo Thông tư 18/2024/TT-NHNN, chủ tài khoản phải cập nhật sinh trắc học mới được phép giao dịch/thanh toán trực tuyến.",
    "Bảo hiểm An Ninh Mạng chỉ từ 3.000đ/tháng, quyền lợi bảo hiểm tới 50.000.000đ/năm."
  ],
  [
    "Đạt chứng nhận ISO 27001:2013 về hệ thống quản lý an toàn thông tin.",
    "Đạt chứng chỉ bảo mật quốc tế PCI DSS phiên bản 3.2.1, level 2 về bảo mật dữ liệu thẻ thanh toán."
  ]
]

function SecurityVisual({ biometric }) {
  return <svg className="security-visual" viewBox="0 0 520 340" role="img" aria-label={biometric ? 'Điện thoại quét khuôn mặt' : 'ISO 27001:2013 và PCI DSS 3.2.1 Level 2'}>
    {biometric ? <>
      <image href={asset('security-Blob1.svg')} x="70" y="20" width="300" height="300" />
      <image href={asset('security-Blob2.svg')} x="280" y="50" width="220" height="260" />
      <image href={asset('security-FaceScanPhone.png')} x="162.5" y="10" width="195" height="320" />
    </> : <>
      <image href={asset('security-Orbit.png')} x="110" y="20" width="300" height="300" />
      <image href={asset('security-Shield.png')} x="187" y="85" width="146" height="170" />
      <circle className="security-chip" cx="78" cy="248" r="58" fill="#ee0033" />
      <circle cx="444" cy="184" r="63" fill="white" stroke="#ee0033" strokeWidth="2" />
      <text x="78" y="245" fill="white">ISO<tspan x="78" dy="18">27001:2013</tspan></text>
      <text x="444" y="181" fill="#ee0033">PCI DSS 3.2.1<tspan x="444" dy="18">Level 2</tspan></text>
      <circle className="security-chip" cx="144" cy="44" r="24" fill="white" />
      <image href={asset('security-VuesaxLinearShieldTick.svg')} x="132" y="32" width="24" height="24" />
      <circle className="security-chip" cx="384" cy="64" r="24" fill="white" />
      <image href={asset('security-VuesaxLinearLock.svg')} x="372" y="52" width="24" height="24" />
    </>}
  </svg>
}

// Figma: component set "Security Bar" — State=Collapsed (1985:2486) ⇄ Tab 1/2/3 (2353:2552…).
// Mặc định thu gọn như instance trên Homepage; bấm thanh → mở Tab 1; "Thu gọn" → về thanh.
const securityBarItems = [
  ['security-VuesaxLinearLock.svg', 'An toàn thông tin', 'Sinh trắc học khuôn mặt tăng bảo mật cho giao dịch chuyển, nạp, rút tiền và thanh toán trực tuyến.'],
  ['security-VuesaxLinearShieldTick.svg', 'Tiêu chuẩn bảo mật', 'Đạt chứng nhận ISO 27001:2013 về an toàn thông tin và PCI DSS 3.2.1 level 2 về dữ liệu thẻ thanh toán.'],
]

function Security() {
  const topics = ['Liên kết ngân hàng', 'Bảo mật sinh trắc học', 'Đạt chuẩn quốc tế']
  const [active, setActive] = useState(null)
  const barRef = useRef(null)
  const tabsRef = useRef(null)
  const toggled = useRef(false)
  const expanded = active !== null

  // Chuyển focus theo trạng thái để người dùng bàn phím không bị "rơi" khỏi khối vừa đổi.
  useEffect(() => {
    if (!toggled.current) return
    toggled.current = false
    if (expanded) tabsRef.current?.querySelector('button')?.focus()
    else barRef.current?.focus()
  }, [expanded])

  const toggle = next => { toggled.current = true; setActive(next) }

  if (!expanded) return (
    <section className="security security-bar" id="an-toan-bao-mat">
      <button ref={barRef} type="button" className="security-bar-toggle" aria-expanded="false" aria-controls="security-panel" onClick={() => toggle(0)}>
        <span className="security-bar-items">
          {securityBarItems.map(([icon, title, text]) => (
            <span className="security-bar-item" key={title}>
              <span className="security-bar-icon"><img src={`/figma/${icon}`} alt="" /></span>
              <span><strong>{title}</strong><span>{text}</span></span>
            </span>
          ))}
        </span>
        <img className="security-bar-hint" src="/figma/security-ArrowDown.svg" alt="" />
      </button>
    </section>
  )

  return (
    <section className="security content-section" id="an-toan-bao-mat">
      <h2>An toàn bảo mật</h2>
      <div className="container panel security-panel security-expanded" id="security-panel">
        <div className="security-tabs" ref={tabsRef}>
          {topics.map((item, index) => (
            <button type="button" key={item} aria-pressed={active === index} onClick={() => setActive(index)}>
              <img src={numberedAsset('9-Artwork', index, 'svg')} alt="" loading="lazy" />{item}
            </button>
          ))}
        </div>
        {active === 0 ? (
          <div className="security-detail security-extra">
            <ul>
              <li>Nạp tiền vào ví từ tài khoản ngân hàng đã liên kết, xác thực bằng OTP.</li>
              <li>Chuyển, nhận tiền miễn phí qua tài khoản ngân hàng hoặc số điện thoại.</li>
              <li>Chưa liên kết? Chọn “Thêm ngân hàng” ngay trong ứng dụng để liên kết tài khoản mới.</li>
            </ul>
            <div className="security-bank-grid" role="img" aria-label="Logo các ngân hàng liên kết">
              {Array.from({ length: 40 }, (_, index) => (
                <span key={index} style={{ backgroundPosition: `${index % 5 * 25}% ${Math.floor(index / 5) * 100 / 7}%` }} />
              ))}
            </div>
          </div>
        ) : <div className="security-detail security-extra">
          <ul>{securityNotes[active - 1].map(note => <li key={note}>{note}</li>)}</ul>
          <SecurityVisual biometric={active === 1} />
        </div>}
        <button className="security-return" type="button" aria-expanded="true" aria-controls="security-panel" onClick={() => toggle(null)}>Thu gọn ↑</button>
      </div>
    </section>
  )
}

function MobileDownloadBar({ onDownload }) {
  const mobile = useMediaQuery(MOBILE_QUERY)
  const [open, setOpen] = useState(true)
  if (!mobile || !open) return null
  return (
    <aside className="download-bar" aria-label="Tải ứng dụng Viettel Money">
      <button type="button" className="download-bar-close" aria-label="Đóng thanh tải ứng dụng" onClick={() => setOpen(false)}>×</button>
      <img src={asset('0-HeaderIcon.png')} alt="Viettel Money" />
      <p>Thanh toán nhanh hơn, nhận thêm nhiều ưu đãi mỗi ngày.</p>
      <Button onClick={onDownload}>Tải ngay</Button>
    </aside>
  )
}

export default function HomePage() {
  const [paymentPath, setPaymentPath] = useState(location.pathname)
  const [routeSearch, setRouteSearch] = useState(location.search)
  useEffect(() => {
    const sync = () => {
      setPaymentPath(location.pathname)
      setRouteSearch(location.search)
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  const cleanPath = paymentPath.replace(/\/$/, '')
  const isHomePage = cleanPath === '' || cleanPath === '/index.html'
  const loginPage = cleanPath === '/dang-nhap'
  const registerPage = cleanPath === '/dang-ky'
  const loginSuccess = cleanPath === '/dang-nhap-thanh-cong'
  const detailRoutes = {
    '/tin-tuc/viettel-digital-hop-tac-visa': 'visa',
    '/tin-tuc/voba-2025': 'voba',
    '/khuyen-mai/xe-buyt-mien-phi-tphcm': 'bus',
    '/khuyen-mai/nhan-25k-tien-di-dong': 'promo-25k',
  }
  const detailSlug = detailRoutes[cleanPath]
  const telecomPage = cleanPath === '/dich-vu-vien-thong'
  const promotionPage = cleanPath === '/khuyen-mai' || detailSlug === 'bus' || detailSlug === 'promo-25k'
  const newsPage = cleanPath === '/tin-tuc' || detailSlug === 'visa' || detailSlug === 'voba'
  const faqPage = cleanPath === '/cau-hoi-thuong-gap'
  const aboutPage = cleanPath === '/gioi-thieu'
  const payment = paymentPath.startsWith('/thanh-toan')
  const paymentStatusPage = cleanPath === '/thanh-toan/thanh-cong' || cleanPath === '/thanh-toan/dang-xu-ly'
  const profilePage = window.location.pathname.startsWith('/ho-so')
  const dialog = useRef(null)
  const [dialogType, setDialogType] = useState('download')

  function openDialog(type) {
    setDialogType(type)
    dialog.current.showModal()
  }

  const onDownload = () => openDialog('download')
  const logoutDialog = useRef(null)
  const onLogout = () => logoutDialog.current.showModal()
  const onDemo = () => openDialog('demo')

  return (
    <>
      <Header onLogout={onLogout} onDownload={onDownload} loginPage={loginPage || registerPage} telecomPage={telecomPage} promotionPage={promotionPage} newsPage={newsPage} faqPage={faqPage} aboutPage={aboutPage} loginSuccess={loginSuccess} />
      {cleanPath === '/ho-tro' ? <SupportPage /> : telecomPage ? <TelecomServicePage search={routeSearch} onDemo={onDemo} /> : detailSlug ? <NewsDetailPage slug={detailSlug} onDemo={onDemo} onDownload={onDownload} /> : promotionPage ? <PromotionPage onDemo={onDemo} /> : newsPage ? <NewsPage onDemo={onDemo} /> : faqPage ? <FaqPage onDownload={onDownload} /> : aboutPage ? <AboutPage onDownload={onDownload} onDemo={onDemo} /> : payment ? <PaymentPage path={paymentPath} /> : profilePage ? <ProfilePage onLogout={onLogout} /> : loginSuccess ? <LoginSuccessPage /> : (loginPage || registerPage) ? <LoginPage initialMode={registerPage ? 'register' : 'login'} /> : <main>
        <Hero onDownload={onDownload} />
        <div className="home-main">
          <QuickServices onDownload={onDownload} onDemo={onDemo} />
          <Benefits />
          <Products onDemo={onDemo} />
          <StorySection title="Ưu đãi hôm nay" stories={promotions} imageGroup={5} filters={['Tất cả', 'Di chuyển', 'Mua sắm', 'Tài khoản']} id="khuyen-mai" moreHref="/khuyen-mai" cardLinks={{ 0: '/khuyen-mai/xe-buyt-mien-phi-tphcm', 1: '/khuyen-mai/nhan-25k-tien-di-dong' }} onDemo={onDemo} />
          <StorySection title="Hôm nay có gì ?" stories={news} imageGroup={6} moreHref="/tin-tuc" cardLinks={{ 0: '/tin-tuc/voba-2025' }} onDemo={onDemo} />
          <GettingStarted />
        </div>
        <Security />
        <MobileDownloadBar onDownload={onDownload} />
      </main>}
      {faqPage && <Security />}
      <Footer onDownload={onDownload} initiallyExpanded={!payment && !loginPage && !registerPage && !loginSuccess && !aboutPage} />
      {(isHomePage || paymentStatusPage) && <FloatingSupport />}
      {!loginPage && !registerPage && !loginSuccess && <a className="back-to-top icon-button" href="#top" aria-label="Về đầu trang"><img src={asset('13-SimpleLineIconsArrowUp.svg')} alt="" /></a>}
      <dialog ref={logoutDialog} className="logout-dialog" aria-labelledby="logout-title" aria-describedby="logout-message">
        <h2 id="logout-title">Thông báo !</h2>
        <button className="guide-close" type="button" aria-label="Đóng" onClick={() => logoutDialog.current.close()}>×</button>
        <p id="logout-message">Bạn chắc chắn muốn đăng xuất khỏi tài khoản này</p>
        <div className="logout-actions">
          <Button onClick={signOutDemo}>Đăng Xuất</Button>
          <Button variant="outline" onClick={() => logoutDialog.current.close()}>Hủy</Button>
        </div>
      </dialog>
      <dialog ref={dialog} className={dialogType === 'download' ? 'download-modal' : undefined} aria-labelledby="dialog-heading" onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        {dialogType === 'download'
          ? <DownloadGuide onClose={() => dialog.current.close()} />
          : <><h2 id="dialog-heading">Bản demo Viettel Money</h2><p>Bản demo sử dụng dữ liệu mẫu. Không có đăng nhập hoặc giao dịch thật.</p>
          <form method="dialog"><Button type="submit">Đóng</Button></form></>}
      </dialog>
    </>
  )
}
