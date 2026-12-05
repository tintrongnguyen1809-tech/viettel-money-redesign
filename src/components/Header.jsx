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
  'Khuyến mãi — Tin tức': '/tin-tuc',
  'Hỗ trợ — Hướng dẫn dịch vụ': '/ho-tro',
  'Hỗ trợ — Câu hỏi thường gặp': '/cau-hoi-thuong-gap',
  'Về VM — Giới thiệu về Viettel Money - Sản phẩm': '/gioi-thieu',
}

export default function Header({ onDownload, loginPage, telecomPage, promotionPage, newsPage, faqPage, aboutPage, onLogout }) {
  const signedIn = isDemoSignedIn()
  const [openNav, setOpenNav] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchHistory, setSearchHistory] = useState([
    'Gói cước data 30 ngày',
    'Thẻ game 20k',
    'Thanh toán internet',
  ])
  const trimmedQuery = query.trim().toLowerCase()
  const matches = trimmedQuery
    ? navigation.filter(([label]) => label.toLowerCase().includes(trimmedQuery))
    : []

  function navigateTo(e, target) {
    e.preventDefault()
    setOpenNav(null)
    setMobileMenuOpen(false)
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
              ? (!loginPage && !telecomPage && !promotionPage && !newsPage && !faqPage && !aboutPage && location.pathname !== '/ho-tro')
              : (telecomPage && index === 1) || ((promotionPage || newsPage) && index === 2) || ((faqPage || location.pathname === '/ho-tro') && index === 3) || (aboutPage && index === 4)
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
          <button className="icon-button" type="button" aria-label="Tìm kiếm" aria-expanded={searchOpen} onClick={() => { setMobileMenuOpen(false); setSearchOpen(!searchOpen) }}>
            <img src="/figma/0-VuesaxLinearSearchApple.svg" alt="" />
          </button>
          <button
            className="icon-button mobile-menu-btn"
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => { setSearchOpen(false); setMobileMenuOpen(open => !open) }}
          >
            {mobileMenuOpen ? <span aria-hidden="true">×</span> : <img src="/figma/navigation/mobile-menu.svg" alt="" />}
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
          <div className="header-search" role="dialog" aria-label="Tìm kiếm">
            <div className="header-search-top">
              <button
                type="button"
                className="header-search-close"
                aria-label="Đóng tìm kiếm"
                onClick={() => setSearchOpen(false)}
              >
                <img src="/figma/navigation/close-circle.svg" alt="" />
              </button>
            </div>
            <form
              className="header-search-input"
              onSubmit={e => {
                e.preventDefault()
                const val = query.trim()
                if (!val) return
                setSearchHistory(prev => [val, ...prev.filter(item => item !== val)].slice(0, 5))
              }}
            >
              <img src="/figma/navigation/search-normal.svg" alt="" />
              <input
                type="search"
                placeholder="Tìm kiếm"
                aria-label="Tìm kiếm"
                value={query}
                autoFocus
                onChange={event => setQuery(event.target.value)}
              />
            </form>
            {trimmedQuery ? (
              <div className="header-search-results">
                {matches.length > 0 ? (
                  <ul>
                    {matches.map(([label, href]) => (
                      <li key={href}>
                        <a href={'/' + href} onClick={() => setSearchOpen(false)}>{label}</a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>Không tìm thấy mục phù hợp.</p>
                )}
              </div>
            ) : (
              <div className="header-search-history">
                <div className="header-search-history-head">
                  <strong>Lịch sử tìm kiếm</strong>
                  {searchHistory.length > 0 && (
                    <button type="button" onClick={() => setSearchHistory([])}>
                      Xóa lịch sử
                    </button>
                  )}
                </div>
                {searchHistory.length > 0 ? (
                  <div className="header-search-history-list">
                    {searchHistory.map(item => (
                      <div className="header-search-history-item" key={item}>
                        <button
                          type="button"
                          className="header-search-history-label"
                          onClick={() => setQuery(item)}
                        >
                          {item}
                        </button>
                        <button
                          type="button"
                          className="header-search-history-remove"
                          aria-label={`Xóa "${item}"`}
                          onClick={() => setSearchHistory(prev => prev.filter(x => x !== item))}
                        >
                          <img src="/figma/telecom/cross-circle.svg" alt="" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="header-search-empty">Chưa có lịch sử tìm kiếm.</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      {mobileMenuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Menu điều hướng">
          <div className="mobile-drawer-top">
            <a href="/#top" aria-label="Viettel Money — Trang chủ" onClick={() => setMobileMenuOpen(false)}>
              <img className="brand-logo" src="/figma/0-HeaderIcon.png" alt="Viettel Money" />
            </a>
            <button type="button" className="icon-button mobile-menu-btn" aria-label="Đóng menu" onClick={() => setMobileMenuOpen(false)}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="mobile-drawer-list">
            {navigation.map(([label, href], index) => {
              const hasChildren = index > 0
              const isOpen = mobileExpanded === index
              const items = hasChildren
                ? navigationItems.filter(item => item.name.startsWith(index === 4 ? 'Về VM' : label))
                : []
              return (
                <div className="mobile-accordion" key={href}>
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        className={`mobile-accordion-row ${isOpen ? 'is-open' : ''}`}
                        aria-expanded={isOpen}
                        onClick={() => setMobileExpanded(cur => (cur === index ? null : index))}
                      >
                        <span>{label}</span>
                        <img src="/figma/navigation/mobile-arrow-down.svg" alt="" />
                      </button>
                      {isOpen && (
                        <div className="mobile-accordion-panel">
                          {items.map(item => {
                            const targetRoute = dropdownRoutes[item.name]
                            return (
                              <a
                                key={item.name}
                                href={targetRoute || ('/' + href)}
                                onClick={e => targetRoute ? navigateTo(e, targetRoute) : setMobileMenuOpen(false)}
                              >
                                <strong>{item.text[0]}</strong>
                                <small>{item.text[1]}</small>
                              </a>
                            )
                          })}
                        </div>
                      )}
                    </>
                  ) : (
                    <a className="mobile-accordion-row" href={'/' + href} onClick={() => setMobileMenuOpen(false)}>
                      <span>{label}</span>
                    </a>
                  )}
                </div>
              )
            })}
          </div>
          <div className="mobile-drawer-actions">
            {signedIn ? (
              <Button variant="outline" href="/ho-so" onClick={() => setMobileMenuOpen(false)}>Tài khoản (Tín)</Button>
            ) : (
              <Button variant="outline" href="/dang-nhap" onClick={() => setMobileMenuOpen(false)}>Đăng nhập</Button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
