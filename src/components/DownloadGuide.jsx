const steps = [
  ['VuesaxLinearCamera', 'Mở camera hoặc ứng dụng hỗ trợ quét mã QR trên điện thoại của bạn'],
  ['VuesaxLinearScanBarcode', 'Quét mã QR hiển thị bên cạnh'],
  ['VuesaxLinearImport', 'Tải ứng dụng Viettel Money và bắt đầu sử dụng'],
]

export default function DownloadGuide({ onClose }) {
  return <div className="download-guide">
    <section className="download-steps">
      <h2 id="dialog-heading">Hướng dẫn tải ứng dụng</h2>
      <ol>{steps.map(([icon, description], index) => <li key={icon}>
        <span className="step-phone"><img src={`/figma/access/${icon}.svg`} alt="" /></span>
        <div><strong>Bước {index + 1}:</strong><p>{description}</p></div>
      </li>)}</ol>
    </section>
    <section className="download-code">
      <h2>Tải ứng dụng Viettel Money</h2><p>Dùng điện thoại quét mã QR để tải ứng dụng</p>
      <div className="download-qr-tile">
        <img src="/figma/access/QrViettelmoneyVn.svg" alt="Mã QR tải ứng dụng Viettel Money" />
        <span className="download-scan" aria-hidden="true" />
      </div>
      <small>Dành cho điện thoại iOS và Android</small>
    </section>
    <button type="button" className="guide-close" onClick={onClose} aria-label="Đóng hướng dẫn">×</button>
  </div>
}
