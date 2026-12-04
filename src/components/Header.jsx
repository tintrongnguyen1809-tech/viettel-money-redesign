import { useState } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'
import navigationItems from './navigationItems.js'
import './navigation.css'
import { isDemoSignedIn } from '../demoSession.js'

const navigation = [
  ['Trang chủ', '#top'],
  ['Dịch vụ', '#dich-vu'],
  ['Khuyến mãi', '#khuyen-mai'],
  ['Hỗ trợ', 'ho-tro'],
  ['Về Viettel Money', '#gioi-thieu'],
]

const dropdownRoutes = {
  'Dịch vụ — Mua data 4G/5G': '/dich-vu-vien-thong?tab=data',
  'Dịch vụ — Nạp tiền điện thoại': '/dich-vu-vien-thong?tab=topup',
  'Khuyến mãi — Khuyến mãi - Voucher': '/khuyen-mai',
  'Hỗ trợ — Câu hỏi thường gặp': '/cau-hoi-thuong-gap',
}

export default function Header({ onDownload, loginPage, telecomPage, promotionPage, faqPage, onLogout }) {
  const signedIn = isDemoSignedIn()
  const [openNav, setOpenNav] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const matches = navigation.filter(([label]) => label.toLowerCase().includes(query.trim().toLowerCase()))

  function navigateTo(e, target) {
    e.preventDefault()
    setOpenNav(null)
    history.pushState(null, '', target)
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0, 0)
  }

  return (
    <header className="site-header" id="top" onMouseLeave={() => setOpenNav(null)} onKeyDown={e => { if (e.key === 'Escape') setOpenNav(null) }}>
      <div className="container header-inner">
        <a href="/#top" aria-label="Viettel Money — Trang chủ">
          <img className="brand-logo" src="/figma/0-HeaderIcon.png" alt="Viettel Money" />
        </a>
        <nav aria-label="Điều hướng chính">
          {navigation.map(([label, href], index) => {
            const isActive = index === 0
              ? (!loginPage && !telecomPage && !promotionPage && !faqPage && location.pathname !== '/ho-tro')
              : (telecomPage && index === 1) || (promotionPage && index === 2) || ((faqPage || location.pathname === '/ho-tro') && index === 3)
            return (
              <div className="nav-dropdown-host" key={href} onMouseEnter={() => setOpenNav(index || null)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenNav(null) }}>
                {index === 0 ? (
                  <a href={'/' + href} aria-current={isActive ? 'page' : undefined}>{label}</a>
                ) : (
                  <span className="nav-trigger" tabIndex={0} aria-haspopup="true" aria-expanded={openNav === index} aria-current={isActive ? 'page' : undefined} onFocus={() => setOpenNav(index)}>{label}</span>
                )}
                {openNav === index && index > 0 && <div className={`nav-dropdown-panel nav-panel-${index}`}>{navigationItems.filter(item => item.name.startsWith(index === 4 ? 'Về VM' : label)).map(item => {
                  const targetRoute = dropdownRoutes[item.name]
                  return <a key={item.name} href={targetRoute || ('/' + href)} onClick={e => targetRoute ? navigateTo(e, targetRoute) : setOpenNav(null)}><span className={`nav-art ${item.icon === 'imgImage12' ? 'nav-data-art' : ''}`}>{item.icon === 'imgImage12' ? <span className="nav-data-frame"><img src={item.src} alt="" /></span> : <img src={item.src} alt="" />}</span><span><strong>{item.text[0]}</strong><small>{item.text[1]}</small></span></a>
                })}</div>}
              </div>
            )
          })}
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="Tìm kiếm" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}>
            <img src="/figma/0-VuesaxLinearSearchApple.svg" alt="" />
          </button>
          <Button onClick={onDownload}><img src="/figma/0-VuesaxLinearDownload.svg" alt="" /> Tải Viettel Money</Button>
          {signedIn ? <details className="account-dropdown" onKeyDown={e => { if (e.key === 'Escape') { e.currentTarget.open = false; e.currentTarget.querySelector('summary').focus() } }}>
            <summary className="header-demo-user"><span>NT</span>Xin chào, Tín</summary>
            <div className="account-links">
              <a href="/ho-so"><img src="/figma/navigation/imgArtwork14.svg" alt="" /><strong>Nguyễn Văn Tín <small>Thành viên</small></strong><span>0901 234 567</span></a>
              <a href="/ho-so#lich-su"><img src="/figma/navigation/imgArtwork15.svg" alt="" /><strong>Lịch sử giao dịch</strong><span>Tra cứu lại lịch sử mua hàng</span></a>
              <a href="/ho-so#danh-ba"><img src="/figma/navigation/imgArtwork16.svg" alt="" /><strong>Danh bạ nạp tiền</strong><span>Lưu thuê bao vào danh bạ nạp tiền</span></a>
              <button onClick={e => { e.currentTarget.closest('details').open = false; onDownload() }}><img src="/figma/navigation/imgArtwork17.svg" alt="" /><strong>Tải app Viettel Money</strong><span>Xem số dư & chuyển tiền miễn phí</span></button>
              <button onClick={onLogout}><img src="/figma/navigation/imgVuesaxLinearLogout.svg" alt="" />Đăng xuất</button>
            </div>
          </details> : <Button variant="outline" href="/dang-nhap" aria-current={loginPage ? 'page' : undefined}>Đăng nhập</Button>}
        </div>
        {searchOpen && (
          <div className="header-search">
            <Input label="Tìm kiếm" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
            <ul>
              {matches.map(([label, href]) => <li key={href}><a href={'/' + href} onClick={() => setSearchOpen(false)}>{label}</a></li>)}
            </ul>
            {matches.length === 0 && <p>Không tìm thấy mục phù hợp.</p>}
          </div>
        )}
      </div>
    </header>
  )
}
