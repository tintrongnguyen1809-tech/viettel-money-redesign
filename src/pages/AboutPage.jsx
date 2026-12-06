import { useEffect } from 'react'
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

export default function AboutPage({ onDownload, onDemo }) {
  // Trang dựng sau khi tải nên trình duyệt không tự cuộn tới #san-pham (link "Sản phẩm" ở footer).
  useEffect(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  }, [])

  return (
    <main className="about-page">
      <section className="about-hero" aria-label="Giới thiệu Viettel Money">
        <div className="about-hero-visual" aria-hidden="true">
          <img className="about-hero-cutout" src="/figma/about/hero-cutout.png" alt="" />
          <img className="about-cloud about-cloud--1" src="/figma/about/cloud.svg" alt="" />
          <img className="about-cloud about-cloud--2" src="/figma/about/cloud.svg" alt="" />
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
        <div className="about-stage">
          <img className="about-stage-glow" src="/figma/about/glow.svg" alt="" />
          <img className="about-stage-orb" src="/figma/about/orb.png" alt="" />
          <img className="about-stage-mascot" src="/figma/assistant.png" alt="Trợ lý ảo Viettel Money" />
          <img className="about-stage-sparkle" src="/figma/about/sparkle.svg" alt="" />
          {assistantChips.map((label, idx) => (
            <span key={label} className={`about-chip about-chip--${idx + 1}`}>
              {label}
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
        <div className="about-laurel-grid">
          {stats.map(([value, label]) => (
            <div key={label} className="about-laurel-item">
              <img src="/figma/about/laurel.png" alt="" loading="lazy" />
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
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
