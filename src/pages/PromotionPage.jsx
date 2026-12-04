import { useState } from 'react'
import Button from '../components/Button.jsx'
import './promotion.css'

const featuredPromotion = {
  eyebrow: 'Mới nhất',
  title: 'Đi xe buýt miễn phí tại TP.HCM cùng Viettel Money',
  date: '02/11/2026',
  image: '/figma/promotions/featured.png',
}

const promotionCards = [
  {
    title: 'Nhận ngay 25.000đ khi mở tài khoản Tiền di động trên Viettel Money',
    date: '30/10/2026',
    image: '/figma/promotions/card1.png',
    href: '/khuyen-mai/nhan-25k-tien-di-dong',
  },
  {
    title: 'Viettel Money x BOE: Chọn đúng gu, nhận ưu đãi đến 40%',
    date: '14/09/2026',
    image: '/figma/promotions/card2.png',
  },
  {
    title: 'Đi GreenSM – Thanh toán Viettel Money: Nhận loạt ưu đãi hấp dẫn đến 50K',
    date: '11/09/2026',
    image: '/figma/promotions/card3.png',
  },
  {
    title: 'Mua Vietmap Live Pro – Tặng thêm thời hạn sử dụng cho mỗi hành trình',
    date: '11/09/2026',
    image: '/figma/promotions/card4.png',
  },
  {
    title: 'Mua Samsung chính hãng trên website Viettel Money – Hoàn ngay 500K',
    date: '15/07/2026',
    image: '/figma/promotions/card5.png',
  },
  {
    title: 'Viettel Money x BOE: Sắc đẹp thăng hạng, ngập tràn ưu đãi tới 20%',
    date: '08/07/2026',
    image: '/figma/promotions/card6.png',
  },
]

export default function PromotionPage({ onDemo }) {
  const [page, setPage] = useState(1)

  function navigateTo(e, target) {
    e.preventDefault()
    history.pushState(null, '', target)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }

  return (
    <main className="promo-page container">
      <nav className="promo-breadcrumb" aria-label="Breadcrumb">
        <a href="/" onClick={e => navigateTo(e, '/')}>Trang chủ</a>
        <span aria-hidden="true">/</span>
        <span>Khuyến mãi</span>
      </nav>

      <header className="promo-heading">
        <h1>Khuyến Mãi</h1>
        <p>Cập nhật thông tin các khuyến mãi, chương trình ưu đãi mới nhất, hot nhất – Nhanh chóng &amp; tiện lợi cùng Viettel Money</p>
      </header>

      <section className="promo-featured" aria-label="Ưu đãi nổi bật">
        <div className="promo-featured-copy">
          <span className="promo-eyebrow">{featuredPromotion.eyebrow}</span>
          <h2>{featuredPromotion.title}</h2>
          <time>{featuredPromotion.date}</time>
          <Button href="/khuyen-mai/xe-buyt-mien-phi-tphcm" onClick={e => navigateTo(e, '/khuyen-mai/xe-buyt-mien-phi-tphcm')}>Xem chi tiết</Button>
        </div>
        <a href="/khuyen-mai/xe-buyt-mien-phi-tphcm" className="promo-featured-media" onClick={e => navigateTo(e, '/khuyen-mai/xe-buyt-mien-phi-tphcm')}>
          <img src={featuredPromotion.image} alt={featuredPromotion.title} />
        </a>
      </section>

      <section className="promo-grid" aria-label="Danh sách khuyến mãi">
        {promotionCards.map(card => (
          <article key={card.title} className="promo-card">
            <button type="button" className="promo-card-btn" onClick={e => (card.href ? navigateTo(e, card.href) : onDemo())}>
              <div className="promo-card-thumb">
                <img src={card.image} alt={card.title} loading="lazy" />
              </div>
              <div className="promo-card-body">
                <h3>{card.title}</h3>
                <time>{card.date}</time>
              </div>
            </button>
          </article>
        ))}
      </section>

      <nav className="promo-pagination" aria-label="Phân trang khuyến mãi">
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
        <span className="promo-ellipsis" aria-hidden="true">...</span>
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
