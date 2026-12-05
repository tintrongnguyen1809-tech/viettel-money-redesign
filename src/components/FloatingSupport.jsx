import { useEffect, useRef, useState } from 'react'
import './floating-support.css'

const greetings = [
  'Chào mừng bạn đến với Viettel Money! Rất vui khi được hỗ trợ bạn.',
  'Viettel Money có thể tư vấn thông tin nào tới bạn hôm nay?',
]

function reply(message) {
  const topic = message.toLocaleLowerCase('vi')
  if (/data|gói|nạp/.test(topic)) return 'Ở mục Thanh toán tiện ích nhanh, chọn Điện thoại → Nạp data. Nhập 10 chữ số rồi nhấn Enter để xem các gói mẫu.'
  if (/tải|app|ứng dụng|qr/.test(topic)) return 'Bạn có thể quét mã ở mục Quét QR tải app để mở trang tải ứng dụng.'
  return 'Mình là trợ lý demo. Bạn muốn tìm hiểu cách nạp data hay tải ứng dụng Viettel Money?'
}

export default function FloatingSupport({ hideQr = false }) {
  const [qr, setQr] = useState(() => (typeof window !== 'undefined' ? window.innerWidth > 768 : true))
  const [chat, setChat] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState(() => greetings.map(text => ({ text, user: false })))
  const log = useRef(null)
  const launcher = useRef(null)
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, chat])
  function closeChat() {
    setChat(false)
    requestAnimationFrame(() => launcher.current?.focus())
  }
  function send(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setMessages(previous => [...previous, { text, user: true }, { text: reply(text), user: false }])
    setDraft('')
  }
  return <aside className="floating-support" aria-label="Tiện ích Viettel Money">
    {chat ? <section className="chat-window" aria-label="Hỗ trợ trực tuyến" onKeyDown={e => { if (e.key === 'Escape') closeChat() }}>
      <header><img src="/figma/assistant.png" alt="" /><strong>Hỗ trợ trực tuyến</strong><button onClick={closeChat} aria-label="Thu gọn chat">⌄</button></header>
      <div ref={log} className="chat-log" role="log">{messages.map(({ text, user }, index) =>
        <div key={index} className={user ? 'chat-line from-user' : 'chat-line'}>
          {!user && <img src="/figma/assistant.png" alt="" />}<p>{text}</p>
        </div>)}</div>
      <form onSubmit={send}><input autoFocus aria-label="Tin nhắn" placeholder="Nhập tin nhắn" value={draft} onChange={e => setDraft(e.target.value)} />
        <button disabled={!draft.trim()} aria-label="Gửi tin nhắn"><img src="/figma/chat-send.svg" alt="" /></button></form>
    </section> : <>
      {!hideQr && (qr ? <section className="qr-panel">
        <button className="qr-close" aria-label="Thu gọn mã QR" onClick={() => setQr(false)}>×</button>
        <strong>QUÉT MÃ TẢI APP NGAY</strong><h2>Trải nghiệm ứng dụng Viettel Money</h2>
        <p>Quét mã để tải ứng dụng, lưu danh bạ và nhận ưu đãi hấp dẫn.</p>
        <img src="/figma/11-QrViettelmoneyVn.svg" alt="Mã QR tải ứng dụng Viettel Money" />
        <small>Mở camera của bạn để quét mã</small>
      </section> : <button className="qr-chip" onClick={() => setQr(true)}><img src="/figma/qr-small.svg" alt="" />Quét QR tải app</button>)}
      <button ref={launcher} className={`chat-launcher ${hideQr ? 'chat-launcher--with-prompt' : ''}`} aria-label="Mở chat hỗ trợ" onClick={() => setChat(true)}>
        {hideQr && <span className="chat-prompt-bubble"><span>Bạn cần trợ giúp? Để<br />mình hỗ trợ ngay nhé!</span><img className="chat-prompt-tail" src="/figma/chat-tail.svg" alt="" /></span>}
        <img className="chat-mascot" src="/figma/assistant.png" alt="" />
      </button>
    </>}
  </aside>
}
