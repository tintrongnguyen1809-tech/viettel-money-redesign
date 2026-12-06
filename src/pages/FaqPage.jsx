import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import FaqAccordion, { plainText } from '../components/FaqAccordion.jsx'
import { commonFaqs, faqTopics, FAQ_PAGE_PATH, OFFICIAL_FAQ_URL } from '../faqData.js'
import './faq.css'

// Figma: Support - FAQ (Hỏi đáp và tư vấn) — 3081:34583
const numberedFaqs = commonFaqs.map((item, index) => ({ ...item, number: index + 1 }))
const faqLink = item => `${FAQ_PAGE_PATH}?cau=${item.number}`

// ?cau=N (từ nút "Sao chép đường dẫn") mở sẵn câu N và cuộn tới đó.
function linkedQuestion() {
  const number = Number(new URLSearchParams(location.search).get('cau'))
  return numberedFaqs.some(item => item.number === number) ? number : null
}

export default function FaqPage({ onDownload }) {
  const [topic, setTopic] = useState(0)
  const [query, setQuery] = useState('')
  const [linked] = useState(linkedQuestion)

  useEffect(() => {
    if (linked) document.getElementById(`cau-${linked}`)?.scrollIntoView({ block: 'center' })
  }, [linked])

  const keyword = query.trim().toLowerCase()
  const results = keyword
    ? numberedFaqs.filter(item => `${item.q} ${plainText(item.a)}`.toLowerCase().includes(keyword))
    : numberedFaqs
  const showCommon = keyword || topic === 0

  return (
    <main className="faq-page container">
      <nav className="breadcrumb faq-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Trang chủ</a><span aria-hidden="true">/</span>
        <a href="/ho-tro">Hỗ trợ</a><span aria-hidden="true">/</span>
        <span aria-current="page">Hỏi đáp và tư vấn</span>
      </nav>

      <section className="faq-hero">
        <div className="faq-hero-copy">
          <h1>Hỏi đáp và tư vấn</h1>
          <p>Giải đáp những thông tin thắc mắc về Viettel Money</p>
        </div>
        <label className="faq-search">
          <img src="/figma/0-VuesaxLinearSearchApple.svg" alt="" />
          <input type="search" aria-label="Tìm câu hỏi" placeholder="Tìm câu hỏi, ví dụ: nạp tiền, rút tiền, liên kết ngân hàng…" value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </section>

      <div className="faq-body">
        <nav className="faq-sidebar" aria-label="Chủ đề">
          {faqTopics.map((name, index) => (
            <button type="button" key={name} aria-pressed={!keyword && topic === index} onClick={() => { setQuery(''); setTopic(index) }}>{name}</button>
          ))}
        </nav>

        <section className="faq-content" aria-live="polite">
          <h2>{keyword ? `Kết quả tìm kiếm (${results.length})` : faqTopics[topic]}</h2>
          {showCommon ? (
            results.length
              ? <FaqAccordion key={keyword || 'common'} items={results} defaultOpen={keyword ? null : linked ?? 1} getLink={faqLink} />
              : <p className="faq-note">Không tìm thấy câu hỏi phù hợp trong mục Câu hỏi thường gặp. Bạn thử từ khóa khác, hoặc xem đầy đủ các chủ đề trên <a href={OFFICIAL_FAQ_URL} target="_blank" rel="noopener noreferrer">viettelmoney.vn</a>.</p>
          ) : (
            // Figma mới có nội dung cho chủ đề đầu; các chủ đề khác dẫn tới đúng tab trên trang chính thức thay vì tự viết câu trả lời.
            <p className="faq-note">Câu hỏi về <strong>{faqTopics[topic]}</strong> đang được cập nhật trên trang mới. Bạn xem đầy đủ câu trả lời trên{' '}
              <a href={`${OFFICIAL_FAQ_URL}?tab=${topic}`} target="_blank" rel="noopener noreferrer">trang Hỏi đáp của Viettel Money</a>.</p>
          )}
        </section>
      </div>

      <section className="faq-contact" aria-labelledby="faq-contact-title">
        <h2 id="faq-contact-title">Chưa tìm thấy câu trả lời?</h2>
        <p className="faq-contact-online">Hỗ trợ trực tuyến: Avatar → Hỗ trợ trực tuyến</p>
        <a className="faq-contact-fanpage" href="https://m.me/ViettelMoney" target="_blank" rel="noopener noreferrer">Fanpage: m.me/ViettelMoney</a>
        <a className="faq-contact-email" href="mailto:viettelmoney@viettel.com.vn">Email: viettelmoney@viettel.com.vn</a>
      </section>

      <section className="faq-download">
        <div className="faq-download-copy">
          <h2>Trải nghiệm cuộc sống dễ dàng, tiện lợi với Viettel Money</h2>
          <Button onClick={onDownload}>Tải ứng dụng Viettel Money miễn phí</Button>
        </div>
        <div className="faq-download-card">
          <img src="/figma/11-QrViettelmoneyVn.svg" alt="Mã QR tải ứng dụng Viettel Money" />
          <span>Quét mã trên điện thoại của bạn để tải ngay</span>
        </div>
      </section>
    </main>
  )
}
