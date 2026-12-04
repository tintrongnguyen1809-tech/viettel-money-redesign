import Button from '../components/Button.jsx'

export default function LoginSuccessPage() {
  return <main className="login-success-page">
    <div className="success-navigation">
      <img className="brand-logo" src="/figma/0-HeaderIcon.png" alt="Viettel Money" />
      <a href="/">← Về trang chủ</a>
    </div>
    <section className="login-success-content" aria-labelledby="success-title">
      <span className="success-badge" aria-hidden="true">✓</span>
      <div>
        <h1 id="success-title">Đăng nhập thành công</h1>
        <p>Bạn đã đăng nhập thành công vào Viettel Money. Tiếp tục trải nghiệm các dịch vụ của bạn.</p>
      </div>
      <Button href="/">Quay về trang chủ</Button>
    </section>
    <p className="success-privacy">Thông tin của bạn được bảo mật theo chính sách Viettel Money.</p>
  </main>
}
