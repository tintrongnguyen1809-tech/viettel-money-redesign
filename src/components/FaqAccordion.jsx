import { useId, useState } from 'react'
import './faq-accordion.css'

// Figma Molecules: "Support FAQ — from Drop down question" (State=Default 2304:10118 / State=Dropdown 2304:10124)
// + "FAQ Answer" (2815:2787). Mở một câu mỗi lúc, giống accordion trên viettelmoney.vn.

function AnswerText({ parts }) {
  return <p className="faq-acc-text">{parts.map((part, index) => typeof part === 'string'
    ? part
    : <a key={index} href={part.href} target="_blank" rel="noopener noreferrer">{part.label}</a>)}</p>
}

function plainText(parts) {
  return parts.map(part => (typeof part === 'string' ? part : part.label)).join('')
}

// items: [{ q, a, number }]. getLink(item) có thì hiện "Sao chép đường dẫn".
export default function FaqAccordion({ items, defaultOpen = null, getLink }) {
  const [open, setOpen] = useState(defaultOpen)
  const [copied, setCopied] = useState(null)
  const baseId = useId()

  const copy = async item => {
    try { await navigator.clipboard.writeText(new URL(getLink(item), location.origin).href) } catch { /* trình duyệt chặn clipboard */ }
    setCopied(item.number)
    setTimeout(() => setCopied(current => (current === item.number ? null : current)), 2000)
  }

  return (
    <div className="faq-acc">
      {items.map(item => {
        const isOpen = open === item.number
        const panelId = `${baseId}-${item.number}`
        return (
          <div className={`faq-acc-item${isOpen ? ' is-open' : ''}`} key={item.number} id={`cau-${item.number}`}>
            <button type="button" className="faq-acc-question" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : item.number)}>
              <span>{item.number}. {item.q}</span>
              <img src={`/figma/faq-arrow-${isOpen ? 'up' : 'down'}.svg`} alt="" />
            </button>
            {isOpen && (
              <div className="faq-acc-answer" id={panelId} role="region" aria-label={`Trả lời: ${item.q}`}>
                <AnswerText parts={item.a} />
                {getLink && (
                  <button type="button" className="faq-acc-copy" onClick={() => copy(item)}>
                    {copied === item.number ? 'Đã sao chép đường dẫn' : 'Sao chép đường dẫn'}
                  </button>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export { plainText }
