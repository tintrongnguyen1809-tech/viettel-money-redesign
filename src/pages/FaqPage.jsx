import { useState } from 'react'
import Button from '../components/Button.jsx'
import './faq.css'

const topics = [
  'Câu hỏi thường gặp',
  'Gói ưu đãi',
  'Tài khoản Tiền Di Động',
  'Đăng ký, định danh',
  'Cập nhật sinh trắc học',
  'Liên kết ngân hàng',
  'Nạp, rút tiền',
  'Chuyển tiền',
  'Thanh toán Hóa đơn',
  'Tài chính',
  'Bảo hiểm',
  'Nộp học phí',
  'Viễn thông',
  'Mua sắm giải trí',
  'Thẻ ATM ViettelPay',
  'Quản lý ứng dụng và tài khoản',
  'Đi lại, du lịch',
  'An toàn và bảo mật',
  'Chương trình khuyến mại',
]

const defaultFaqs = [
  {
    q: '1. Viettel Money là gì?',
    a: 'Viettel Money là hệ sinh thái tài chính số với đa dạng tài khoản, cho phép người dùng thực hiện mọi giao dịch chuyển, nạp, rút tiền và mua bán trực tuyến nhanh chóng, dễ dàng. Viettel Money được sử dụng mọi lúc, mọi nơi, trên mọi thiết bị điện thoại di động mà không nhất thiết phải có tài khoản ngân hàng hay kết nối Internet (wifi/3G/4G).',
  },
  {
    q: '2. Làm thế nào để đăng ký Viettel Money?',
    a: 'Để đăng ký Viettel Money, bạn có thể thực hiện theo các bước đơn giản sau:\nBước 1: Tải ứng dụng Viettel Money trên kho ứng dụng (App Store / Google Play).\nBước 2: Mở ứng dụng Viettel Money, chọn Đăng ký và xác thực qua mã OTP.\nBước 3: Hoàn tất định danh trực tuyến theo hướng dẫn để trải nghiệm đầy đủ dịch vụ.',
  },
  {
    q: '3. Làm sao để nạp tiền vào Viettel Money?',
    a: 'Bạn có thể lựa chọn nhiều phương thức nạp tiền vào Viettel Money như nạp tiền mặt tại điểm giao dịch Viettel trên toàn quốc, chuyển tiền từ tài khoản ngân hàng đã liên kết, hoặc nạp qua Internet Banking / Mobile Banking của các ngân hàng nội địa.',
  },
  {
    q: '4. Tôi muốn đổi thông tin cá nhân trên Viettel Money được không?',
    a: 'Để đảm bảo an toàn tài khoản và tuân thủ quy định định danh, khi cần thay đổi thông tin cá nhân (CCCD/Hộ chiếu), bạn vui lòng mang giấy tờ tùy thân bản gốc đến cửa hàng Viettel gần nhất để được hỗ trợ cập nhật.',
  },
  {
    q: '5. Các cách rút tiền từ Viettel Money?',
    a: 'Bạn có thể rút tiền từ Viettel Money theo các cách sau: rút tiền mặt tại hệ thống cửa hàng/điểm giao dịch Viettel trên toàn quốc, rút tiền tại cây ATM bằng mã QR/thẻ, hoặc chuyển tiền về tài khoản ngân hàng liên kết.',
  },
  {
    q: '6. Làm thế nào để chuyển tiền từ ngân hàng khác tới Viettel Money?',
    a: 'Tại ứng dụng ngân hàng khác, chọn tính năng Chuyển tiền nhanh 24/7 tới số tài khoản hoặc số thẻ ViettelPay/Viettel Money, nhập số tài khoản/số điện thoại nhận và xác nhận giao dịch.',
  },
  {
    q: '7. Tài khoản Tiền Di Động là gì?',
    a: 'Tài khoản Tiền Di Động (Mobile Money) là tài khoản gắn liền với thuê bao di động Viettel, giúp khách hàng thanh toán các dịch vụ thiết yếu, nạp tiền điện thoại, mua data và chuyển tiền dễ dàng ngay cả khi chưa có tài khoản ngân hàng.',
  },
  {
    q: '8. Tài khoản Tiền Di Động dùng để làm gì?',
    a: 'Tài khoản Tiền Di Động cho phép thanh toán hóa đơn điện, nước, internet, nạp tiền điện thoại, mua gói data 4G/5G, thanh toán QR tại điểm chấp nhận và chuyển nhận tiền trong hệ sinh thái Viettel Money.',
  },
  {
    q: '9. Ưu điểm của tài khoản Tiền Di Động?',
    a: 'Không cần tài khoản ngân hàng, không yêu cầu smartphone cấu hình cao hay kết nối Internet liên tục (hỗ trợ cả USSD *998#), đăng ký nhanh gọn ngay trên thuê bao di động Viettel chính chủ.',
  },
  {
    q: '10. Ai có thể sử dụng tài khoản Tiền Di Động?',
    a: 'Khách hàng là công dân Việt Nam sử dụng thuê bao di động Viettel đã được đăng ký thông tin thuê bao chính chủ và hoạt động liên tục tối thiểu theo quy định hiện hành.',
  },
  {
    q: '11. Hướng dẫn cách tra cứu địa chỉ cửa hàng Viettel gần nhất?',
    a: 'Bạn có thể tra cứu trực tiếp trong mục Điểm giao dịch trên ứng dụng Viettel Money hoặc liên hệ tổng đài 1800 9000 (miễn phí) để được hướng dẫn địa điểm gần nhất.',
  },
  {
    q: '12. Tôi muốn đổi số thuê bao đăng ký Viettel Money?',
    a: 'Để đổi số điện thoại đăng ký, bạn vui lòng đến trực tiếp cửa hàng Viettel gần nhất và mang theo CCCD bản gốc để được nhân viên hỗ trợ chuyển đổi an toàn.',
  },
  {
    q: '13. Thời gian làm việc của cửa hàng Viettel?',
    a: 'Hệ thống cửa hàng Viettel làm việc tất cả các ngày trong tuần (kể cả thứ 7, Chủ nhật) từ 8h00 đến 20h00. Một số điểm giao dịch có thể điều chỉnh khung giờ theo khu vực.',
  },
  {
    q: '14. Đăng ký làm điểm bán, cộng tác viên Viettel?',
    a: 'Bạn có thể đăng ký trở thành điểm chấp nhận thanh toán hoặc cộng tác viên Viettel Money thông qua tổng đài hỗ trợ 1800 9000 hoặc tại các chi nhánh Viettel tỉnh/thành phố.',
  },
]

function getTopicFaqs(topic) {
  if (topic === 'Câu hỏi thường gặp') return defaultFaqs
  return [
    {
      q: `1. Hướng dẫn sử dụng dịch vụ ${topic} trên Viettel Money?`,
      a: `Bạn có thể mở mục ${topic} ngay trên màn hình chính của ứng dụng Viettel Money hoặc thực hiện trực tiếp các thao tác tra cứu, thanh toán theo hướng dẫn từng bước trên màn hình.`,
    },
    {
      q: `2. Phí giao dịch khi dùng ${topic} là bao nhiêu?`,
      a: `Hầu hết giao dịch thuộc nhóm ${topic} trên Viettel Money đều được miễn phí hoặc hưởng ưu đãi hoàn tiền/chiết khấu theo chương trình hiện hành.`,
    },
    {
      q: `3. Cần hỗ trợ thêm về ${topic} thì liên hệ ở đâu?`,
      a: `Nếu gặp sự cố trong quá trình sử dụng ${topic}, bạn có thể gọi tổng đài miễn phí 1800 9000 hoặc gửi email tới viettelmoney@viettel.com.vn để được hỗ trợ 24/7.`,
    },
  ]
}

export default function FaqPage({ onDownload }) {
  const [selectedTopic, setSelectedTopic] = useState(topics[0])
  const [query, setQuery] = useState('')
  const [openIndices, setOpenIndices] = useState(() => [0])
  const [copiedIdx, setCopiedIdx] = useState(null)

  const normalizedQuery = query.trim().toLowerCase()
  const baseFaqs = getTopicFaqs(selectedTopic)
  const visibleFaqs = normalizedQuery
    ? defaultFaqs.filter(item =>
        item.q.toLowerCase().includes(normalizedQuery) ||
        item.a.toLowerCase().includes(normalizedQuery),
      )
    : baseFaqs

  function toggleItem(index) {
    setOpenIndices(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index],
    )
  }

  function selectTopic(topic) {
    setSelectedTopic(topic)
    setOpenIndices([0])
    setCopiedIdx(null)
  }

  function copyLink(index) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {})
    }
    setCopiedIdx(index)
    setTimeout(() => setCopiedIdx(null), 2000)
  }

  function navigateTo(e, target) {
    e.preventDefault()
    history.pushState(null, '', target)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }

  return (
    <main className="faq-page container">
      <nav className="faq-breadcrumb" aria-label="Breadcrumb">
        <a href="/" onClick={e => navigateTo(e, '/')}>Trang chủ</a>
        <span aria-hidden="true">/</span>
        <a href="/ho-tro" onClick={e => navigateTo(e, '/ho-tro')}>Hỗ trợ</a>
        <span aria-hidden="true">/</span>
        <span>Hỏi đáp và tư vấn</span>
      </nav>

      <section className="faq-hero">
        <h1>Hỏi đáp và tư vấn</h1>
        <p>Giải đáp những thông tin thắc mắc về Viettel Money</p>
        <label className="faq-search">
          <img src="/figma/0-VuesaxLinearSearchApple.svg" alt="" />
          <input
            type="search"
            aria-label="Tìm câu hỏi"
            placeholder="Tìm câu hỏi, ví dụ: nạp tiền, rút tiền, liên kết ngân hàng..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>
      </section>

      <div className="faq-body">
        <aside className="faq-sidebar" aria-label="Chủ đề">
          {topics.map(topic => (
            <button
              key={topic}
              type="button"
              className={selectedTopic === topic && !normalizedQuery ? 'is-active' : ''}
              onClick={() => {
                setQuery('')
                selectTopic(topic)
              }}
            >
              {topic}
            </button>
          ))}
        </aside>

        <section className="faq-content" aria-label="Danh sách câu hỏi">
          <h2>{normalizedQuery ? `Kết quả tìm kiếm (${visibleFaqs.length})` : selectedTopic}</h2>
          <div className="faq-list">
            {visibleFaqs.length === 0 ? (
              <p className="faq-empty">Không tìm thấy câu hỏi phù hợp với từ khóa của bạn.</p>
            ) : (
              visibleFaqs.map((item, index) => {
                const isOpen = openIndices.includes(index)
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(index)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-caret" aria-hidden="true">{isOpen ? '▲' : '▼'}</span>
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <p>{item.a}</p>
                        <button type="button" className="faq-copy-link" onClick={() => copyLink(index)}>
                          {copiedIdx === index ? 'Đã sao chép đường dẫn' : 'Sao chép đường dẫn'}
                        </button>
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </section>
      </div>

      <section className="faq-support-card" aria-label="Hỗ trợ thêm">
        <h3>Chưa tìm thấy câu trả lời?</h3>
        <a href="/ho-tro" onClick={e => navigateTo(e, '/ho-tro')}>Về trang chủ Hỗ trợ – Hướng dẫn</a>
        <strong>Tổng đài: 1800 9000</strong>
        <small>Email: viettelmoney@viettel.com.vn</small>
      </section>

      <section className="faq-download-cta">
        <div className="faq-download-copy">
          <h2>Trải nghiệm cuộc sống dễ dàng, tiện lợi với Viettel Money</h2>
          <Button onClick={onDownload}>Tải ứng dụng Viettel Money miễn phí</Button>
        </div>
        <div className="faq-download-qr">
          <img src="/figma/11-QrViettelmoneyVn.svg" alt="Mã QR tải ứng dụng Viettel Money" />
          <span>Quét mã trên điện thoại của bạn để tải ngay</span>
        </div>
      </section>
    </main>
  )
}
