import Button from '../components/Button.jsx'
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

// Trang chính thức có bảng 134 tuyến (đã kiểm tra 06/12/2026)
const BUS_ROUTES_URL = 'https://viettelmoney.vn/mua-ve-xe-buyt/'

// Hướng dẫn trong bài xe buýt — Figma "Guide / Thanh toán mua vé xe buýt" (3081:34311)
const busGuideTabs = [
  ['Đăng ký/Đăng nhập', '/ho-tro'],
  ['5 cách nạp tiền vào Viettel Money', '/ho-tro'],
  ['Thanh toán mua vé xe buýt', null],
]
const busGuideSteps = [
  'Khách hàng lên chuyến xe buýt phù hợp với lộ trình di chuyển',
  'Mở ứng dụng Viettel Money → Chọn icon “QR thanh toán”',
  'Nhập mật khẩu để lấy mã QR thanh toán',
  'Hướng mã QR vào đầu đọc thiết bị trên xe buýt',
  'Khách hàng nhận vé giấy từ máy in và bắt đầu chuyến đi.',
]

function BusGuide({ navigateTo }) {
  return (
    <section className="bus-guide" aria-labelledby="bus-guide-title">
      <h2 id="bus-guide-title">Hướng dẫn thanh toán mua vé xe buýt tại TP.HCM</h2>
      {/* Dùng lại tab mũi tên của khối hướng dẫn trang chủ (cùng component Step Tab trong Figma); 2 tab đầu mở trang Hỗ trợ */}
      <div className="guide-labels" role="group" aria-label="Chủ đề hướng dẫn">
        {busGuideTabs.map(([label, href]) => href
          ? <button type="button" key={label} aria-pressed="false" onClick={e => navigateTo(e, href)}>{label}</button>
          : <button type="button" key={label} aria-pressed="true">{label}</button>)}
      </div>
      <div className="bus-guide-row">
        <img className="bus-guide-mockup" src="/figma/promotions/bus-guide-mockup.png" alt="Quét mã QR Viettel Money trên thiết bị xe buýt — Thanh toán quét mã QR nhanh chóng, tiện lợi" loading="lazy" />
        <ol className="bus-guide-steps">
          {busGuideSteps.map((step, index) => <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>)}
        </ol>
      </div>
    </section>
  )
}

// Đoạn chữ có in đậm / đường dẫn: chuỗi thường, { b } in đậm, { href, label } link đỏ (b: true để vừa đậm vừa link)
function Rich({ parts }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return part
    if (part.href) {
      const link = <a key={index} className="news-inline-link" href={part.href} target="_blank" rel="noopener noreferrer">{part.label}</a>
      return part.b ? <strong key={index}>{link}</strong> : link
    }
    return <strong key={index}>{part.b}</strong>
  })
}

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
  // Figma: Promotion Detail — Xe buýt (3081:34274). Chữ lấy đúng từ Figma.
  bus: {
    parentLabel: 'Khuyến mãi',
    parentHref: '/khuyen-mai',
    relatedTitle: 'Tin tức khác',
    relatedHref: '/khuyen-mai',
    related: promoRelated,
    title: 'Đi xe buýt miễn phí tại TP.HCM cùng Viettel Money',
    blocks: [
      { type: 'lead', text: 'Đi xe buýt không tốn tiền vé, quét mã QR tiện lợi cùng Viettel Money! Từ ngày 01/07 đến hết ngày 31/12/2026, TP.HCM triển khai chính sách hỗ trợ 100% giá vé trên 134 tuyến xe buýt nội tỉnh. Hành khách có thể sử dụng Viettel Money để quét mã QR, xác thực lượt đi ngay trên xe mà không cần thanh toán tiền vé đối với các tuyến thuộc chương trình.' },
      { type: 'p', text: 'Cùng Viettel Money tìm hiểu chính sách xe buýt miễn phí tại TP.HCM, danh sách tuyến áp dụng và cách sử dụng ứng dụng để mỗi chuyến đi thêm thuận tiện!' },
      { type: 'image', src: '/figma/promotions/promo-bus.png', alt: 'Đi xe buýt miễn phí tại TP.HCM cùng Viettel Money', variant: 'wide' },
      { type: 'button', label: 'Khám phá ngay' },
      { type: 'hr' },
      { type: 'h2', text: '1. TP.HCM miễn phí 100% giá vé trên 134 tuyến xe buýt' },
      { type: 'p', text: 'Nhằm khuyến khích người dân sử dụng phương tiện giao thông công cộng, TP.HCM triển khai chính sách hỗ trợ toàn bộ giá vé trên 134 tuyến xe buýt nội tỉnh từ ngày 01/07 đến hết ngày 31/12/2026.' },
      { type: 'p', text: 'Chính sách áp dụng cho tất cả hành khách đi trên các tuyến thuộc danh mục, không phân biệt độ tuổi, nghề nghiệp hay nơi cư trú.' },
      { type: 'p', text: 'Chương trình được triển khai theo hai giai đoạn:' },
      { type: 'ul', items: [
        [{ b: 'Giai đoạn 1 (01/07–30/09/2026):' }, ' Hành khách được miễn phí 100% giá vé, chưa bắt buộc xác thực hoặc định danh khi lên xe.'],
        [{ b: 'Giai đoạn 2 (01/10–31/12/2026):' }, ' Tiếp tục miễn phí 100% giá vé, đồng thời yêu cầu hành khách xác thực lượt đi thông qua căn cước, VNeID, thẻ ngân hàng, ví điện tử như ', { b: 'Viettel Money' }, ' hoặc các phương thức được chấp nhận khác.'],
      ] },
      { type: 'p', text: 'Như vậy, từ ngày 01/10/2026, hành khách vẫn được đi xe buýt miễn phí trên các tuyến đủ điều kiện nhưng cần thực hiện xác thực khi lên xe theo hướng dẫn của đơn vị vận hành.' },
      { type: 'hr' },
      { type: 'h3', text: 'Những tuyến xe buýt nào tại TP.HCM được miễn phí?' },
      { type: 'p', text: 'Chính sách áp dụng cho 134 tuyến xe buýt nội tỉnh, gồm 109 tuyến được ngân sách hỗ trợ kinh phí hoạt động và 25 tuyến không được trợ giá.' },
      { type: 'p', text: 'Lưu ý, chính sách không áp dụng với một số loại hình như xe buýt liên tỉnh, xe buýt thoáng nóc phục vụ khách du lịch và các tuyến kết nối trung tâm đô thị, khu du lịch với cảng hàng không.' },
      { type: 'p', parts: [{ b: 'Xem danh sách đầy đủ 134 tuyến xe buýt miễn phí tại:' }, ' ', { href: BUS_ROUTES_URL, label: 'viettelmoney.vn/mua-ve-xe-buyt' }] },
      { type: 'hr' },
      { type: 'h2', text: '2. Đi xe buýt miễn phí bằng Viettel Money có gì tiện lợi?' },
      { type: 'p', text: 'Bên cạnh các phương thức xác thực được chấp nhận khác, hành khách có thể sử dụng ứng dụng Viettel Money để ghi nhận lượt đi khi sử dụng dịch vụ xe buýt tại TP.HCM.' },
      { type: 'h3', text: 'Quét QR nhanh chóng ngay trên xe' },
      { type: 'p', text: 'Thay vì chuẩn bị vé giấy trước chuyến đi, hành khách có thể mở ứng dụng Viettel Money, lấy mã QR và đưa đến thiết bị đọc mã trên xe buýt.' },
      { type: 'p', text: 'Thao tác quét mã giúp ghi nhận lượt sử dụng dịch vụ theo quy trình của đơn vị vận hành.' },
      { type: 'h3', text: 'Không cần thanh toán tiền vé trên tuyến được hỗ trợ' },
      { type: 'p', text: 'Trong thời gian triển khai chính sách, hành khách sử dụng các tuyến xe buýt thuộc danh mục được hỗ trợ 100% giá vé.' },
      { type: 'p', text: 'Việc quét mã QR bằng Viettel Money nhằm phục vụ xác thực và ghi nhận lượt đi, không làm phát sinh tiền vé đối với chuyến đi đủ điều kiện miễn phí.' },
      { type: 'h3', text: 'Thuận tiện cho hành trình hằng ngày' },
      { type: 'p', text: 'Đối với học sinh, sinh viên, người đi làm hoặc hành khách thường xuyên sử dụng xe buýt, Viettel Money mang đến thêm một lựa chọn xác thực bằng điện thoại, giúp việc di chuyển trở nên chủ động và thuận tiện hơn.' },
      { type: 'hr' },
      { type: 'h2', text: '3. Hướng dẫn đi xe buýt miễn phí bằng Viettel Money' },
      { type: 'bus-guide' },
      { type: 'p', text: 'Bạn có thể sử dụng Viettel Money để quét mã QR trên thiết bị xe buýt theo các bước sau:' },
      { type: 'h3', text: 'Bước 1: Tải và đăng nhập Viettel Money' },
      { type: 'p', text: 'Tải ứng dụng Viettel Money trên App Store hoặc Google Play. Nếu chưa có tài khoản, hãy đăng ký bằng số điện thoại, xác thực OTP và hoàn tất xác thực thông tin theo hướng dẫn.' },
      { type: 'h3', text: 'Bước 2: Lựa chọn tuyến xe buýt phù hợp' },
      { type: 'p', text: 'Tra cứu tuyến xe, điểm đón và hành trình di chuyển. Kiểm tra tuyến xe có thuộc danh sách 134 tuyến đang được hỗ trợ 100% giá vé hay không.' },
      { type: 'h3', text: 'Bước 3: Mở tính năng QR thanh toán' },
      { type: 'p', text: 'Khi lên xe, mở ứng dụng Viettel Money và chọn biểu tượng “QR thanh toán” tại màn hình chính.' },
      { type: 'h3', text: 'Bước 4: Lấy mã QR và quét trên xe' },
      { type: 'p', text: 'Nhập mật khẩu ứng dụng để hiển thị mã QR, sau đó hướng mã QR đến đầu đọc của thiết bị trên xe buýt theo hướng dẫn của nhân viên phục vụ.' },
      { type: 'h3', text: 'Bước 5: Hoàn tất xác thực và bắt đầu chuyến đi' },
      { type: 'p', text: 'Sau khi thiết bị ghi nhận thành công, nhận vé giấy từ máy in nếu hệ thống cung cấp và bắt đầu hành trình.' },
      { type: 'p', text: 'Với các tuyến thuộc chính sách hỗ trợ 100% giá vé, hành khách không phải trả tiền vé cho lượt đi đủ điều kiện.' },
      { type: 'p', parts: [{ b: 'Lưu ý:' }, ' Quy trình thao tác có thể được điều chỉnh theo thiết bị và hướng dẫn vận hành thực tế trên từng tuyến. Hãy làm theo chỉ dẫn của nhân viên phục vụ nếu gặp khó khăn trong quá trình quét mã.'] },
      { type: 'hr' },
      { type: 'h2', text: '4. Những lưu ý khi đi xe buýt miễn phí tại TP.HCM' },
      { type: 'p', text: 'Để sử dụng dịch vụ thuận tiện, hành khách cần lưu ý một số thông tin:' },
      { type: 'h3', text: 'Kiểm tra tuyến xe trước khi di chuyển' },
      { type: 'p', text: 'Không phải tất cả các tuyến xe buýt tại TP.HCM đều thuộc chương trình. Hành khách nên tra cứu danh sách tuyến áp dụng trước chuyến đi.' },
      { type: 'h3', text: 'Thực hiện xác thực khi lên xe' },
      { type: 'p', text: 'Từ ngày 01/10/2026, hành khách cần xác thực lượt sử dụng dịch vụ bằng một trong các phương thức được chấp nhận để hưởng chính sách miễn phí.' },
      { type: 'h3', text: 'Chuẩn bị ứng dụng trước chuyến đi' },
      { type: 'p', text: 'Nếu lựa chọn Viettel Money, hành khách nên đăng nhập và kiểm tra tính năng QR thanh toán trước khi lên xe nhằm hạn chế gián đoạn thao tác.' },
      { type: 'h3', text: 'Tuân thủ quy định trên phương tiện' },
      { type: 'p', text: 'Hành khách cần xếp hàng, lên xuống xe đúng quy định, giữ gìn vệ sinh chung và ưu tiên chỗ ngồi cho người cao tuổi, người khuyết tật, phụ nữ mang thai và trẻ nhỏ.' },
      { type: 'button', label: 'Vào Viettel Money ngay' },
      { type: 'hr' },
      { type: 'h2', text: '5. Câu hỏi thường gặp về đi xe buýt miễn phí cùng Viettel Money' },
      { type: 'h3', text: 'Đi xe buýt tại TP.HCM có được miễn phí hoàn toàn không?' },
      { type: 'p', text: 'Có. Từ ngày 01/07 đến hết ngày 31/12/2026, TP.HCM hỗ trợ 100% giá vé đối với hành khách trên 134 tuyến xe buýt nội tỉnh thuộc danh mục áp dụng. Hành khách không phải trả tiền vé khi đáp ứng điều kiện của chính sách.' },
      { type: 'h3', text: 'Quét mã QR bằng Viettel Money có bị trừ tiền không?' },
      { type: 'p', text: 'Đối với lượt đi trên tuyến thuộc chương trình hỗ trợ 100% giá vé, thao tác quét mã để ghi nhận lượt đi không làm phát sinh tiền vé theo chính sách áp dụng.' },
      { type: 'h3', text: 'Làm sao biết tuyến xe buýt nào được miễn phí?' },
      { type: 'p', parts: ['Hành khách có thể xem danh sách 134 tuyến xe buýt tại trang ', { href: BUS_ROUTES_URL, label: 'Mua vé xe buýt – Viettel Money' }, ', sử dụng ứng dụng MultiGo hoặc tra cứu thông tin từ Trung tâm Quản lý Giao thông công cộng TP.HCM.'] },
      { type: 'h3', text: 'Không có tài khoản ngân hàng có đi xe buýt miễn phí được không?' },
      { type: 'p', text: 'Có. Chính sách hỗ trợ giá vé không yêu cầu hành khách bắt buộc có tài khoản ngân hàng. Bạn có thể lựa chọn phương thức xác thực phù hợp theo hướng dẫn của đơn vị vận hành.' },
      { type: 'h3', text: 'Nếu không xác thực được lượt đi, tôi cần làm gì?' },
      { type: 'p', text: 'Hành khách nên thông báo ngay cho nhân viên phục vụ hoặc lái xe để được hướng dẫn. Ngoài ra, có thể liên hệ Tổng đài 1022, nhấn phím 9, để được hỗ trợ các vấn đề liên quan đến hoạt động xe buýt tại TP.HCM.' },
      { type: 'hr' },
      { type: 'h2', text: '6. Viettel Money đồng hành cùng những chuyến xe xanh' },
      { type: 'p', text: 'Việc TP.HCM triển khai miễn phí vé xe buýt là một bước tiến trong nỗ lực khuyến khích người dân lựa chọn phương tiện giao thông công cộng, hướng đến giảm ùn tắc và xây dựng đô thị xanh.' },
      { type: 'p', text: 'Đồng hành cùng chính sách này, Viettel Money góp phần mang đến trải nghiệm xác thực điện tử thuận tiện, giúp hành khách tiếp cận phương thức thanh toán và sử dụng dịch vụ giao thông hiện đại.' },
      { type: 'p', parts: [{ b: 'Đi xe buýt không tốn tiền – Thêm kết nối, thêm trải nghiệm cùng Viettel Money!' }] },
      { type: 'p', text: 'Tải hoặc mở ứng dụng Viettel Money, chuẩn bị mã QR và trải nghiệm những chuyến xe buýt miễn phí tại TP.HCM ngay hôm nay.' },
      { type: 'button', label: 'Vào Viettel Money ngay' },
      { type: 'p', parts: [{ href: BUS_ROUTES_URL, label: 'Xem hướng dẫn và danh sách tuyến xe buýt tại Viettel Money', b: true }] },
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
            if (block.type === 'hr') return <hr key={index} className="news-divider" />
            if (block.type === 'button') return <div key={index} className="news-button-row"><Button className="news-button" onClick={onDownload}>{block.label}</Button></div>
            if (block.type === 'bus-guide') return <BusGuide key={index} navigateTo={navigateTo} />
            if (block.type === 'ul') return <ul key={index} className="news-list">{block.items.map((item, i) => <li key={i}>{Array.isArray(item) ? <Rich parts={item} /> : item}</li>)}</ul>
            if (block.type === 'ol') return <ol key={index} className="news-list">{block.items.map(item => <li key={item}>{item}</li>)}</ol>
            if (block.type === 'image') {
              return (
                <figure key={index} className={`news-article-figure ${block.variant ? 'news-article-figure--' + block.variant : ''}`}>
                  <img src={block.src} alt={block.alt} loading={index > 3 ? 'lazy' : undefined} />
                </figure>
              )
            }
            return <p key={index}>{block.parts ? <Rich parts={block.parts} /> : block.text}</p>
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
