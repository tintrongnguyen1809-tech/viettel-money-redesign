import { useId } from 'react'

export default function Input({ label, id, ...props }) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <label className="field" htmlFor={inputId}>
      <span>{label}</span>
      <input id={inputId} {...props} />
    </label>
  )
}
