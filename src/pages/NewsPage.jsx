import { useState } from 'react'
import Button from '../components/Button.jsx'
import './news.css'

const categories = [
  'Thương hiệu',
  'Viettel Money',
  'Tài Chính',
  'Vay Online',
  'Bảo Hiểm',
  'Khuyến Mãi',
  'Du Lịch',
  'Có thể bạn chưa biết',
  'Nguyên liệu thực phẩm',
  'Blog',
]

const newsSections = [
  {
    title: 'Thương hiệu',
    cards: [
      {
        title: 'Viettel Money được vinh danh Fintech Tiêu biểu tại Giải thưởng Ngân hàng Việt Nam Tiêu biểu (VOBA) 2025',
        date: '13/10/2025',
        image: '/figma/news/brand-1.png',
        href: '/tin-tuc/voba-2025',
      },
      {
        title: 'Hướng dẫn liên kết Viettel Money với VNeID để nhận chi trả an sinh xã hội',
        date: '29/08/2025',
        image: '/figma/news/brand-2.png',
      },
      {
        title: 'Viettel Money là đại diện Việt Nam duy nhất ghi dấu tại Excellence Awards 2025 với trải nghiệm khách hàng xuất sắc',
        date: '07/07/2025',
        image: '/figma/news/brand-3.png',
      },
    ],
  },
  {
    title: 'Viettel Money',
    cards: [
      {
        title: 'Mở app là có quà – Nhận voucher thanh toán hóa đơn tới 50K',
        date: '10/11/2026',
        image: '/figma/news/vm-1.png',
      },
      {
        title: 'Top các ứng dụng gửi tiết kiệm trực tuyến lãi suất cao, uy tín hiện nay',
        date: '21/09/2026',
        image: '/figma/news/vm-2.png',
      },
      {
        title: 'Gửi tiết kiệm online ở đâu an toàn, tiện lợi vào năm 2026?',
        date: '21/09/2026',
        image: '/figma/news/vm-3.png',
      },
    ],
  },
  {
    title: 'Tài Chính',
    cards: [
      {
        title: 'Giải đáp: Làm thẻ tín dụng bằng bảo hiểm xã hội dễ hay khó?',
        date: '02/12/2025',
        image: '/figma/news/finance-1.png',
      },
      {
        title: 'Hướng dẫn làm thẻ tín dụng credit card chi tiết trong 5 phút',
        date: '02/12/2025',
        image: '/figma/news/finance-2.png',
      },
      {
        title: 'Làm thẻ tín dụng doanh nghiệp: Giải pháp quản lý dòng tiền',
        date: '02/12/2025',
        image: '/figma/news/finance-3.png',
      },
    ],
  },
]

export default function NewsPage({ onDemo }) {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [page, setPage] = useState(1)

  function navigateTo(e, target) {
    e.preventDefault()
    history.pushState(null, '', target)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }

  const visibleSections = selectedCategory
    ? newsSections.filter(s => s.title.toLowerCase() === selectedCategory.toLowerCase())
    : newsSections

  return (
    <main className="news-page container">
      <nav className="news-breadcrumb" aria-label="Breadcrumb">
        <a href="/" onClick={e => navigateTo(e, '/')}>Trang chủ</a>
        <span aria-hidden="true">/</span>
        <span>Tin tức</span>
      </nav>

      <header className="news-heading">
        <h1>Tin tức mới nhất</h1>
      </header>

      <section className="news-featured" aria-label="Tin tức nổi bật">
        <a
          href="/tin-tuc/viettel-digital-hop-tac-visa"
          className="news-featured-media"
          onClick={e => navigateTo(e, '/tin-tuc/viettel-digital-hop-tac-visa')}
        >
          <img
            src="/figma/news/featured.png"
            alt="Viettel Digital hợp tác với Visa mở rộng Hệ sinh thái tài chính số, thúc đẩy thanh toán không tiền mặt"
          />
        </a>
        <div className="news-featured-copy">
          <span className="news-eyebrow">Nổi bật</span>
          <h2>Viettel Digital hợp tác với Visa mở rộng Hệ sinh thái tài chính số, thúc đẩy thanh toán không tiền mặt</h2>
          <time>6/3/2025</time>
          <Button href="/tin-tuc/viettel-digital-hop-tac-visa" onClick={e => navigateTo(e, '/tin-tuc/viettel-digital-hop-tac-visa')}>
            Xem chi tiết
          </Button>
        </div>
      </section>

      <div className="news-categories" role="group" aria-label="Danh mục tin tức">
        {categories.map(cat => (
          <button
            key={cat}
            type="button"
            className={selectedCategory === cat ? 'is-active' : ''}
            aria-pressed={selectedCategory === cat}
            onClick={() => setSelectedCategory(prev => (prev === cat ? '' : cat))}
          >
            {cat}
          </button>
        ))}
      </div>

      {visibleSections.length === 0 ? (
        <div className="news-empty">
          <p>Chưa có bài viết trong chuyên mục <strong>{selectedCategory}</strong>.</p>
          <Button variant="outline" onClick={() => setSelectedCategory('')}>Xem tất cả chuyên mục</Button>
        </div>
      ) : (
        visibleSections.map(section => (
          <section key={section.title} className="news-section" aria-label={section.title}>
            <div className="news-section-header">
              <h2>{section.title}</h2>
              <a href="#xem-them" onClick={e => { e.preventDefault(); onDemo() }}>Xem thêm</a>
            </div>
            <div className="news-grid">
              {section.cards.map(card => (
                <article key={card.title} className="news-card">
                  <button type="button" className="news-card-btn" onClick={e => (card.href ? navigateTo(e, card.href) : onDemo())}>
                    <div className="news-card-thumb">
                      <img src={card.image} alt={card.title} loading="lazy" />
                    </div>
                    <div className="news-card-body">
                      <h3>{card.title}</h3>
                      <time>{card.date}</time>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))
      )}

      <nav className="news-pagination" aria-label="Phân trang tin tức">
        {[1, 2].map(num => (
          <button
            key={num}
            type="button"
            className={page === num ? 'is-active' : ''}
            aria-current={page === num ? 'page' : undefined}
            onClick={() => setPage(num)}
          >
            {num}
          </button>
        ))}
        <span className="news-ellipsis" aria-hidden="true">...</span>
        <button
          type="button"
          className={page === 51 ? 'is-active' : ''}
          aria-current={page === 51 ? 'page' : undefined}
          onClick={() => setPage(51)}
        >
          51
        </button>
        <button
          type="button"
          aria-label="Trang tiếp theo"
          onClick={() => setPage(p => (p === 1 ? 2 : p === 2 ? 51 : 1))}
        >
          ›
        </button>
      </nav>
    </main>
  )
}
