import './news.css'

const newsRelated = [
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
]

const promoRelated = [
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
]

const articles = {
  visa: {
    parentLabel: 'Thương hiệu',
    parentHref: '/tin-tuc',
    relatedTitle: 'Tin tức khác',
    relatedHref: '/tin-tuc',
    related: newsRelated,
    title: 'Viettel Digital hợp tác với Visa mở rộng Hệ sinh thái tài chính số, thúc đẩy thanh toán không tiền mặt',
    blocks: [
      { type: 'lead', text: 'Barcelona, Tây Ban Nha – Tại Hội nghị Di động Thế giới MWC 2025, Tổng Công ty Dịch vụ số Viettel (Viettel Digital) – đơn vị thành viên của Tập đoàn Công nghiệp – Viễn thông Quân đội (Viettel) và Visa – công ty công nghệ thanh toán hàng đầu thế giới, đã ký kết thỏa thuận hợp tác nhằm thúc đẩy thanh toán số và nâng tầm trải nghiệm tài chính số tại Việt Nam.' },
      { type: 'image', src: '/figma/news/article-1.png', alt: 'Lễ ký kết hợp tác giữa Viettel Digital và Visa tại MWC 2025' },
      { type: 'p', text: 'Cộng hưởng giá trị từ thoả thuận hợp tác, Viettel Digital và Visa sẽ phối hợp khai thác các lĩnh vực chiến lược nhằm nâng cao cơ sở hạ tầng tài chính số Việt Nam, tối ưu hóa mạng lưới thanh toán và hỗ trợ các quá trình số hoá dịch vụ cho đa đối tượng (người dân, doanh nghiệp nhỏ và vừa, chính quyền địa phương, chính phủ…). Thỏa thuận này đồng thời đánh dấu bước tiến quan trọng của Viettel Digital trong việc mở rộng hệ sinh thái tài chính số, góp phần đẩy mạnh tài chính toàn diện và tạo động lực cho tăng trưởng bền vững.' },
      { type: 'p', text: 'Các hợp tác tiềm năng giữa hai bên tập trung vào bốn trụ cột chính:' },
      { type: 'strong-p', label: 'Đẩy mạnh thanh toán không tiền mặt quy mô quốc tế:', text: 'Tích hợp thẻ Visa vào nền tảng Viettel Money – sản phẩm chủ lực của Viettel Digital, đồng thời áp dụng các giải pháp thanh toán số tiên tiến như mã hoá số thẻ (tokenization), thêm thẻ tự động (push provisioning), thanh toán không tiếp xúc (Xpays)…' },
      { type: 'strong-p', label: 'Nâng cao hạ tầng thanh toán và mức độ bảo mật:', text: 'Mở rộng mạng lưới chấp nhận thanh toán bằng thẻ Visa tại các điểm giao dịch của Viettel trên toàn quốc, ứng dụng công nghệ thanh toán Visa Accept, Visa Token Service cùng AI và Big Data.' },
      { type: 'strong-p', label: 'Phát triển tài chính số cho cá nhân và doanh nghiệp:', text: 'Thúc đẩy phổ cập tài chính toàn diện thông qua các sản phẩm tài chính vi mô trên nền tảng số, hỗ trợ trả góp linh hoạt và gói giải pháp cho doanh nghiệp vừa và nhỏ (SMB).' },
      { type: 'strong-p', label: 'Hỗ trợ chuyển đổi số thanh toán dịch vụ công:', text: 'Viettel Digital và Visa phối hợp cung cấp các mô hình thanh toán mới (X2G, G2C, G2B) hỗ trợ Chiến lược Hạ tầng số Quốc gia đến năm 2030.' },
      { type: 'image', src: '/figma/news/article-2.png', alt: 'Đại diện Viettel Digital và Visa trao đổi tại sự kiện', variant: 'second' },
      { type: 'p', text: 'Chia sẻ về thoả thuận hợp tác thương mại với Visa, Phó Tổng Giám đốc Viettel Digital Võ Anh Tâm cho biết: “Bằng việc kết hợp sáng tạo lợi thế về hạ tầng số và công nghệ đôi bên, Viettel Digital và Visa cùng chia sẻ tầm nhìn về một nền tài chính số mở, dễ tiếp cận và an toàn.”' },
      { type: 'p', text: 'Thỏa thuận hợp tác với Visa là bước đi quan trọng của Viettel Digital trong việc hoàn thiện hệ sinh thái tài chính số, khẳng định cam kết kiến tạo xã hội số và đưa Việt Nam tiệm cận với các tiêu chuẩn thanh toán toàn cầu.' },
    ],
  },
  voba: {
    parentLabel: 'Thương hiệu',
    parentHref: '/tin-tuc',
    relatedTitle: 'Tin tức khác',
    relatedHref: '/tin-tuc',
    related: newsRelated,
    title: 'Viettel Money được vinh danh Fintech Tiêu biểu tại Giải thưởng Ngân hàng Việt Nam Tiêu biểu (VOBA) 2025',
    blocks: [
      { type: 'p', text: 'Giải thưởng khẳng định vị thế Fintech tiên phong của Viettel Money trong tiến trình số hóa ngành tài chính ngân hàng Việt Nam.' },
      { type: 'p', text: 'Giải thưởng Ngân hàng Việt Nam Tiêu biểu 2025 do IDG Vietnam phối hợp cùng Hiệp hội Ngân hàng Việt Nam tổ chức thường niên. Với quy trình bình chọn dựa trên khảo sát hơn 23.000 khách hàng, giải thưởng được đánh giá là một trong những chương trình vinh danh uy tín nhất của ngành tài chính ngân hàng, phản ánh sự nhìn nhận khách quan từ thị trường và cộng đồng chuyên môn.' },
      { type: 'image', src: '/figma/news/voba-article.png', alt: 'Chứng nhận Công ty Fintech Tiêu biểu VOBA 2025 của Viettel Money', variant: 'square' },
      { type: 'p', text: 'Trong danh sách năm nay, bên cạnh những ngân hàng thương mại chủ lực như VietinBank, Agribank…, Viettel Money được ghi nhận là đại diện Fintech tiên phong, minh chứng cho sức mạnh của công nghệ trong việc tái định hình dịch vụ tài chính tại Việt Nam và mang đến nhiều lựa chọn thanh toán cho người dân, doanh nghiệp.' },
      { type: 'p', text: 'Trải qua hành trình 5 năm phát triển, Viettel Money đã xây dựng hệ sinh thái tài chính số toàn diện với các dịch vụ tiêu biểu như tiết kiệm, đầu tư, bảo hiểm, thanh toán dịch vụ công cùng các giải pháp hỗ trợ tiêu dùng và kinh doanh, giúp hàng chục triệu người dùng tiếp cận thuận tiện hơn với dịch vụ tài chính số.' },
      { type: 'p', text: 'Tầm nhìn đến năm 2030, Viettel Money định hướng hệ sinh thái sản phẩm và dịch vụ tài chính số lấy người dân làm trung tâm, đặc biệt chú trọng nhóm yếu thế và thu nhập thấp – những đối tượng thường gặp nhiều rào cản khi tiếp cận dịch vụ ngân hàng truyền thống.' },
      { type: 'p', text: 'Danh hiệu Công ty Fintech Tiêu biểu là cột mốc để Viettel Money tiếp tục đầu tư công nghệ, đa dạng dịch vụ và nâng cao chất lượng trải nghiệm, đồng hành cùng Việt Nam trên hành trình vươn mình thành nền kinh tế số.' },
    ],
  },
  bus: {
    parentLabel: 'Khuyến mãi',
    parentHref: '/khuyen-mai',
    relatedTitle: 'Ưu đãi khác',
    relatedHref: '/khuyen-mai',
    related: promoRelated,
    title: 'Đi xe buýt miễn phí tại TP.HCM cùng Viettel Money',
    blocks: [
      { type: 'lead', text: 'Đi xe buýt không tốn tiền vé, quét mã QR tiện lợi cùng Viettel Money! Từ ngày 01/07 đến hết ngày 31/12/2026, TP.HCM triển khai chính sách hỗ trợ 100% giá vé trên 134 tuyến xe buýt nội tỉnh. Hành khách có thể sử dụng Viettel Money để quét mã QR, xác thực lượt đi ngay trên xe mà không cần thanh toán tiền vé đối với các tuyến thuộc chương trình.' },
      { type: 'p', text: 'Cùng Viettel Money tìm hiểu chính sách xe buýt miễn phí tại TP.HCM, danh sách tuyến áp dụng và cách sử dụng ứng dụng để mỗi chuyến đi thêm thuận tiện!' },
      { type: 'image', src: '/figma/promotions/promo-bus.png', alt: 'Đi xe buýt miễn phí tại TP.HCM cùng Viettel Money' },
      { type: 'h2', text: '1. TP.HCM miễn phí 100% giá vé trên 134 tuyến xe buýt' },
      { type: 'p', text: 'Nhằm khuyến khích người dân sử dụng phương tiện giao thông công cộng, TP.HCM triển khai chính sách hỗ trợ toàn bộ giá vé trên 134 tuyến xe buýt nội tỉnh từ ngày 01/07 đến hết ngày 31/12/2026. Chính sách áp dụng cho tất cả hành khách đi trên các tuyến thuộc danh mục, không phân biệt độ tuổi, nghề nghiệp hay nơi cư trú.' },
      { type: 'ul', items: [
        'Giai đoạn 1 (01/07–30/09/2026): Hành khách được miễn phí 100% giá vé, chưa bắt buộc xác thực hoặc định danh khi lên xe.',
        'Giai đoạn 2 (01/10–31/12/2026): Tiếp tục miễn phí 100% giá vé, đồng thời yêu cầu hành khách xác thực lượt đi thông qua căn cước, VNeID, thẻ ngân hàng hoặc ví điện tử Viettel Money.',
      ] },
      { type: 'h2', text: '2. Hướng dẫn xác thực lượt đi bằng Viettel Money' },
      { type: 'image', src: '/figma/promotions/promo-bus-guide.png', alt: 'Hướng dẫn quét QR Viettel Money trên xe buýt' },
      { type: 'ol', items: [
        'Mở ứng dụng Viettel Money trên điện thoại.',
        'Chọn tính năng Quét mã QR trên màn hình chính.',
        'Quét mã QR đặt tại cửa lên xe buýt để xác thực lượt đi 0 đồng.',
      ] },
    ],
  },
  'promo-25k': {
    parentLabel: 'Khuyến mãi',
    parentHref: '/khuyen-mai',
    relatedTitle: 'Ưu đãi khác',
    relatedHref: '/khuyen-mai',
    related: promoRelated,
    title: 'Nhận ngay 25.000đ khi mở tài khoản Tiền di động trên Viettel Money',
    blocks: [
      { type: 'p', text: 'Từ ngày 01/11/2026 đến hết ngày 31/12/2026, Viettel Money triển khai chương trình ưu đãi dành cho khách hàng mở tài khoản Tiền di động lần đầu. Khách hàng đáp ứng đầy đủ điều kiện chương trình sẽ có cơ hội nhận 25.000 đồng để đăng ký gói Smart Gift, tận hưởng nhiều quyền lợi thiết thực khi chuyển tiền, sử dụng dịch vụ viễn thông và thanh toán hóa đơn.' },
      { type: 'image', src: '/figma/promotions/promo-25k.png', alt: 'Nhận ngay 25.000đ khi mở tài khoản Tiền di động trên Viettel Money' },
      { type: 'h2', text: 'Nhận ưu đãi 25.000đ khi mở tài khoản Tiền di động trên Viettel Money' },
      { type: 'strong-p', label: 'Thời gian triển khai:', text: 'Từ ngày 01/11/2026 đến hết ngày 31/12/2026 hoặc đến khi hết ngân sách chương trình.' },
      { type: 'strong-p', label: 'Phạm vi triển khai:', text: 'Toàn quốc.' },
      { type: 'strong-p', label: 'Đối tượng áp dụng:', text: 'Khách hàng là thuê bao di động Viettel đáp ứng đầy đủ các điều kiện sau:' },
      { type: 'ol', items: [
        'Đăng ký mở thành công tài khoản Tiền di động lần đầu trong tháng triển khai chương trình.',
        'Đã có tài khoản ViettelPay trước thời điểm mở tài khoản Tiền di động.',
        'Đăng nhập ứng dụng Viettel Money ít nhất một lần kể từ thời điểm đăng ký mở tài khoản Tiền di động trong cùng tháng triển khai chương trình.',
      ] },
      { type: 'h3', text: 'Nội dung ưu đãi:' },
      { type: 'ul', items: [
        'Tặng 25.000 đồng vào tài khoản Tiền di động cho mỗi khách hàng đủ điều kiện.',
        'Mỗi khách hàng được nhận ưu đãi tối đa 01 lần trong suốt thời gian triển khai chương trình.',
        'Khách hàng chủ động thực hiện thao tác nhận tiền để mua gói Smart Gift trên ứng dụng Viettel Money.',
      ] },
      { type: 'h3', text: 'Chi tiết gói ưu đãi Smart Gift:' },
      { type: 'ul', items: [
        'Giao dịch chuyển tiền liên ngân hàng: Nhận SMS thông báo biến động số dư; miễn phí thêm 30 giao dịch chuyển tiền liên ngân hàng.',
        'Nạp điện thoại Viettel hoặc thanh toán cước di động trả sau: Ưu đãi 20% giá trị giao dịch, tối đa 20.000đ/thuê bao.',
        'Mua gói data Viettel: Ưu đãi 15% giá trị giao dịch, tối đa 25.000đ/thuê bao.',
        'Thanh toán hóa đơn điện/nước: Ưu đãi 5% giá trị giao dịch, tối đa 5.000đ/thuê bao.',
      ] },
      { type: 'h2', text: 'Lưu ý:' },
      { type: 'ul', items: [
        'Không áp dụng cho khách hàng đang sử dụng các gói Plus, Premium, Start, Smart hoặc Super tại thời điểm triển khai.',
        'Gói Smart Gift có thời hạn sử dụng 30 ngày kể từ thời điểm kích hoạt thành công, không tự động gia hạn.',
        'Viettel Money có quyền điều chỉnh hoặc thu hồi ưu đãi nếu phát hiện hành vi gian lận.',
      ] },
    ],
  },
}

export default function NewsDetailPage({ slug = 'visa', onDemo, onDownload }) {
  const article = articles[slug] || articles.visa

  function navigateTo(e, target) {
    e.preventDefault()
    history.pushState(null, '', target)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }

  return (
    <main className="news-page container">
      <nav className="news-breadcrumb" aria-label="Breadcrumb">
        <a href="/" onClick={e => navigateTo(e, '/')}>Trang chủ</a>
        <span aria-hidden="true">/</span>
        <a href={article.parentHref} onClick={e => navigateTo(e, article.parentHref)}>{article.parentLabel}</a>
        <span aria-hidden="true">/</span>
        <span>{article.title}</span>
      </nav>

      <article className="news-article">
        <div className="news-reading-col">
          <h1>{article.title}</h1>

          {article.blocks.map((block, index) => {
            if (block.type === 'lead') return <p key={index} className="news-lead">{block.text}</p>
            if (block.type === 'h2') return <h2 key={index} className="news-subheading">{block.text}</h2>
            if (block.type === 'h3') return <h3 key={index} className="news-subheading-sm">{block.text}</h3>
            if (block.type === 'strong-p') return <p key={index}><strong>{block.label}</strong> {block.text}</p>
            if (block.type === 'ul') return <ul key={index} className="news-list">{block.items.map(item => <li key={item}>{item}</li>)}</ul>
            if (block.type === 'ol') return <ol key={index} className="news-list">{block.items.map(item => <li key={item}>{item}</li>)}</ol>
            if (block.type === 'image') {
              return (
                <figure key={index} className={`news-article-figure ${block.variant ? 'news-article-figure--' + block.variant : ''}`}>
                  <img src={block.src} alt={block.alt} loading={index > 3 ? 'lazy' : undefined} />
                </figure>
              )
            }
            return <p key={index}>{block.text}</p>
          })}

          <aside className="news-app-cta">
            <div className="news-app-cta-copy">
              <h2>Mở App Viettel Money để xem số dư ví &amp; chuyển tiền miễn phí</h2>
              <div className="news-store-badges">
                <a className="news-store-badge" href="https://apps.apple.com/us/app/viettel-money/id1344204781" target="_blank" rel="noopener noreferrer">
                  <img src="/figma/10-IconChPlay.png" alt="" />
                  <span>Google Play</span>
                </a>
                <a className="news-store-badge" href="https://apps.apple.com/us/app/viettel-money/id1344204781" target="_blank" rel="noopener noreferrer">
                  <img src="/figma/10-IconAppStore.png" alt="" />
                  <span>App Store</span>
                </a>
              </div>
            </div>
            <div className="news-qr-tile">
              <img src="/figma/11-QrViettelmoneyVn.svg" alt="Mã QR tải ứng dụng Viettel Money" />
            </div>
          </aside>
        </div>
      </article>

      <section className="news-section news-related" aria-label={article.relatedTitle}>
        <div className="news-section-header">
          <h2>{article.relatedTitle}</h2>
          <a href={article.relatedHref} onClick={e => navigateTo(e, article.relatedHref)}>Xem thêm</a>
        </div>
        <div className="news-grid">
          {article.related.map(card => (
            <article key={card.title} className="news-card">
              <button
                type="button"
                className="news-card-btn"
                onClick={e => (card.href ? navigateTo(e, card.href) : onDemo())}
              >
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
    </main>
  )
}
