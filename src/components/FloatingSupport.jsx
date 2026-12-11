import { useEffect, useRef, useState } from 'react'
import './floating-support.css'

const greetings = [
  'Chào mừng bạn đến với Viettel Money! Rất vui khi được hỗ trợ bạn.',
  'Viettel Money có thể tư vấn thông tin nào tới bạn hôm nay?',
]

function reply(message) {
  const topic = message.toLocaleLowerCase('vi')
  if (/giúp|làm được gì|tính năng|chức năng|dịch vụ|hỗ trợ gì/.test(topic)) {
    return 'Bạn có thể nạp điện thoại, mua data hoàn tiền, thanh toán hóa đơn, chuyển và nhận tiền miễn phí, đổi voucher bằng điểm Viettel ++.'
  }
  if (/data|gói|nạp/.test(topic)) {
    return 'Ở mục Thanh toán tiện ích nhanh, chọn Điện thoại → Nạp data. Nhập 10 chữ số rồi nhấn Enter để xem các gói mẫu.'
  }
  if (/tải|app|ứng dụng|qr/.test(topic)) {
    return 'Bạn có thể nhấn nút "Tải Viettel Money" trên thanh điều hướng để mở mã QR tải ứng dụng.'
  }
  if (/thanh toán|hóa đơn|điện|nước/.test(topic)) {
    return 'Viettel Money hỗ trợ thanh toán hóa đơn điện, nước, internet, truyền hình và nhiều dịch vụ thiết yếu khác.'
  }
  return 'Cảm ơn bạn đã nhắn tin! Bạn có thể hỏi về nạp điện thoại, mua data, thanh toán hóa đơn hoặc tải ứng dụng Viettel Money.'
}

function formatTime(date) {
  return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false })
}

export default function FloatingSupport() {
  const [chat, setChat] = useState(false)
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const [openedAt, setOpenedAt] = useState(() => formatTime(new Date()))
  const [messages, setMessages] = useState(() => greetings.map(text => ({ text, user: false })))
  const log = useRef(null)
  const launcher = useRef(null)
  const fileInput = useRef(null)
  const replyTimer = useRef(null)

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, chat, typing])

  useEffect(() => () => {
    if (replyTimer.current) clearTimeout(replyTimer.current)
  }, [])

  function openChat() {
    setOpenedAt(formatTime(new Date()))
    setChat(true)
  }

  function closeChat() {
    setChat(false)
    requestAnimationFrame(() => launcher.current?.focus())
  }

  function post(text, answer) {
    setMessages(previous => [...previous, { text, user: true }])
    setTyping(true)
    clearTimeout(replyTimer.current)
    replyTimer.current = setTimeout(() => {
      setMessages(previous => [...previous, { text: answer, user: false }])
      setTyping(false)
    }, 550)
  }

  function send(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || typing) return
    post(text, reply(text))
    setDraft('')
  }

  function sendImage(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file && !typing) {
      post(`Đã gửi ảnh: ${file.name}`, 'Mình là trợ lý demo nên chưa xem được ảnh. Bạn mô tả giúp mình nội dung cần hỗ trợ nhé!')
    }
  }

  return (
    <aside className="floating-support" aria-label="Tiện ích Viettel Money">
      {chat ? (
        <section
          className="chat-window"
          aria-label="Hỗ trợ trực tuyến"
          onKeyDown={e => { if (e.key === 'Escape') closeChat() }}
        >
          <header>
            <strong>Hỗ trợ trực tuyến</strong>
            <button type="button" onClick={closeChat} aria-label="Thu gọn trợ lý">
              <img src="/figma/chat-chevron-down.svg" alt="" width="24" height="24" />
            </button>
          </header>
          <div ref={log} className="chat-log" role="log" aria-live="polite">
            <p className="chat-timestamp">{openedAt}</p>
            {messages.map(({ text, user }, index) => (
              <div key={index} className={user ? 'chat-line from-user' : 'chat-line'}>
                <p>{text}</p>
                {!user && (
                  <span className="chat-avatar" aria-hidden="true">
                    <img src="/figma/assistant.png" alt="" />
                  </span>
                )}
              </div>
            ))}
            {typing && (
              <div className="chat-line" aria-label="Trợ lý đang nhập">
                <div className="chat-typing-bubble">
                  <img src="/figma/chat-typing-dots.svg" alt="" width="36" height="8" />
                </div>
                <span className="chat-avatar" aria-hidden="true">
                  <img src="/figma/assistant.png" alt="" />
                </span>
              </div>
            )}
          </div>
          <form className="chat-form" onSubmit={send}>
            <button
              type="button"
              className="chat-icon-btn"
              aria-label="Gửi ảnh"
              onClick={() => fileInput.current?.click()}
            >
              <img src="/figma/chat-image.svg" alt="" width="24" height="24" />
            </button>
            <input ref={fileInput} type="file" accept="image/*" hidden onChange={sendImage} />
            <input
              autoFocus
              aria-label="Tin nhắn"
              placeholder="Nhập tin nhắn"
              value={draft}
              onChange={e => setDraft(e.target.value)}
            />
            <button
              type="submit"
              className="chat-icon-btn"
              disabled={!draft.trim() || typing}
              aria-label="Gửi tin nhắn"
            >
              <img
                src={typing ? '/figma/chat-send-muted.svg' : '/figma/chat-send-active.svg'}
                alt=""
                width="24"
                height="24"
              />
            </button>
          </form>
        </section>
      ) : (
        <button
          ref={launcher}
          type="button"
          className="chat-launcher chat-launcher--with-prompt"
          aria-label="Mở chat hỗ trợ"
          onClick={openChat}
        >
          <span className="chat-prompt-bubble">
            <span>Bạn cần trợ giúp? Để<br />mình hỗ trợ ngay nhé!</span>
            <img className="chat-prompt-tail" src="/figma/chat-tail.svg" alt="" width="12" height="16" />
          </span>
          <img className="chat-mascot" src="/figma/assistant.png" alt="" width="64" height="64" />
        </button>
      )}
    </aside>
  )
}
