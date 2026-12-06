import { useEffect, useRef, useState } from 'react'
import './floating-support.css'

// Figma (Floating Assistant, State=Prompt → Closed): lời nhắc tự thu gọn, chỉ còn mascot 64px
const PROMPT_VISIBLE_MS = 3000
const PROMPT_FADE_MS = 300

const greetings = [
  'Chào mừng bạn đến với Viettel Money! Rất vui khi được hỗ trợ bạn.',
  'Viettel Money có thể tư vấn thông tin nào tới bạn hôm nay?',
]

function reply(message) {
  const topic = message.toLocaleLowerCase('vi')
  // Câu trả lời mẫu lấy đúng chữ trong Figma (Chat Window, Phase=Result)
  if (/giúp được gì|làm được gì|có những dịch vụ|dịch vụ gì/.test(topic)) return 'Bạn có thể nạp điện thoại, mua data hoàn tiền, thanh toán hóa đơn, chuyển và nhận tiền miễn phí, đổi voucher bằng điểm Viettel ++.'
  if (/data|gói|nạp/.test(topic)) return 'Ở mục Thanh toán tiện ích nhanh, chọn Điện thoại → Nạp data. Nhập 10 chữ số rồi nhấn Enter để xem các gói mẫu.'
  if (/tải|app|ứng dụng|qr/.test(topic)) return 'Bạn có thể quét mã ở mục Quét QR tải app để mở trang tải ứng dụng.'
  return 'Mình là trợ lý demo. Bạn muốn tìm hiểu cách nạp data hay tải ứng dụng Viettel Money?'
}

// Figma Molecules: "Assistant / Chat Window" (2322:2690, Phase=Greeting/Typing/Responding/Result)
const TYPING_MS = 900
const clock = () => new Date().toLocaleTimeString('vi-VN', { hour: 'numeric', minute: '2-digit' })

function Avatar() {
  return <span className="chat-avatar" aria-hidden="true"><img src="/figma/assistant.png" alt="" /></span>
}

export default function FloatingSupport({ hideQr = false }) {
  const [qr, setQr] = useState(() => (typeof window !== 'undefined' ? window.innerWidth > 768 : true))
  const [chat, setChat] = useState(false)
  const [prompt, setPrompt] = useState('shown') // shown → leaving (mờ dần) → hidden
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState(() => greetings.map(text => ({ text, user: false })))
  const [typing, setTyping] = useState(false)
  const [openedAt, setOpenedAt] = useState('')
  const log = useRef(null)
  const launcher = useRef(null)
  const fileInput = useRef(null)
  const typingTimer = useRef(null)
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, chat, typing])
  useEffect(() => () => clearTimeout(typingTimer.current), [])
  useEffect(() => {
    if (!hideQr) return
    const fade = setTimeout(() => setPrompt('leaving'), PROMPT_VISIBLE_MS)
    const hide = setTimeout(() => setPrompt('hidden'), PROMPT_VISIBLE_MS + PROMPT_FADE_MS)
    return () => { clearTimeout(fade); clearTimeout(hide) }
  }, [hideQr])
  const showPrompt = hideQr && prompt !== 'hidden'
  function closeChat() {
    setChat(false)
    requestAnimationFrame(() => launcher.current?.focus())
  }
  function openChat() {
    setOpenedAt(clock())
    setChat(true)
  }
  // Như Figma: tin người dùng (bong bóng đỏ) → trợ lý "đang gõ" (3 chấm) → câu trả lời
  function post(text, answer) {
    setMessages(previous => [...previous, { text, user: true }])
    setTyping(true)
    clearTimeout(typingTimer.current)
    typingTimer.current = setTimeout(() => {
      setTyping(false)
      setMessages(previous => [...previous, { text: answer, user: false }])
    }, TYPING_MS)
  }
  function send(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    post(text, reply(text))
    setDraft('')
  }
  function sendImage(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) post(`Đã gửi ảnh: ${file.name}`, 'Mình là trợ lý demo nên chưa xem được ảnh. Bạn mô tả giúp mình nội dung cần hỗ trợ nhé!')
  }
  return <aside className="floating-support" aria-label="Tiện ích Viettel Money">
    {chat ? <section className="chat-window" aria-label="Hỗ trợ trực tuyến" onKeyDown={e => { if (e.key === 'Escape') closeChat() }}>
      <header><strong>Hỗ trợ trực tuyến</strong><button type="button" onClick={closeChat} aria-label="Thu gọn chat"><img src="/figma/chat-chevron-down.svg" alt="" /></button></header>
      <div ref={log} className="chat-log" role="log" aria-live="polite">
        <time className="chat-time">{openedAt}</time>
        {messages.map(({ text, user }, index) => user
          ? <div key={index} className="chat-line from-user"><p>{text}</p></div>
          : <div key={index} className="chat-line"><p>{text}</p><Avatar /></div>)}
        {typing && <div className="chat-line"><p className="chat-typing" aria-label="Trợ lý đang trả lời"><i /><i /><i /></p><Avatar /></div>}
      </div>
      <form onSubmit={send}>
        <button type="button" className="chat-attach" aria-label="Gửi ảnh" onClick={() => fileInput.current?.click()}><img src="/figma/chat-image.svg" alt="" /></button>
        <input ref={fileInput} type="file" accept="image/*" hidden onChange={sendImage} />
        <input autoFocus aria-label="Tin nhắn" placeholder="Nhập tin nhắn" value={draft} onChange={e => setDraft(e.target.value)} />
        <button type="submit" disabled={!draft.trim()} aria-label="Gửi tin nhắn"><img src={`/figma/chat-send-${draft.trim() ? 'active' : 'disabled'}.svg`} alt="" /></button>
      </form>
    </section> : <>
      {!hideQr && (qr ? <section className="qr-panel">
        <button className="qr-close" aria-label="Thu gọn mã QR" onClick={() => setQr(false)}>×</button>
        <strong>QUÉT MÃ TẢI APP NGAY</strong><h2>Trải nghiệm ứng dụng Viettel Money</h2>
        <p>Quét mã để tải ứng dụng, lưu danh bạ và nhận ưu đãi hấp dẫn.</p>
        <img src="/figma/11-QrViettelmoneyVn.svg" alt="Mã QR tải ứng dụng Viettel Money" />
        <small>Mở camera của bạn để quét mã</small>
      </section> : <button className="qr-chip" onClick={() => setQr(true)}><img src="/figma/qr-small.svg" alt="" />Quét QR tải app</button>)}
      <button ref={launcher} className={`chat-launcher ${showPrompt ? 'chat-launcher--with-prompt' : ''}`} aria-label="Mở chat hỗ trợ" onClick={openChat}>
        {showPrompt && <span className={`chat-prompt-bubble ${prompt === 'leaving' ? 'is-leaving' : ''}`}><span>Bạn cần trợ giúp? Để<br />mình hỗ trợ ngay nhé!</span><img className="chat-prompt-tail" src="/figma/chat-tail.svg" alt="" /></span>}
        <img className="chat-mascot" src="/figma/assistant.png" alt="" />
      </button>
    </>}
  </aside>
}
