// Help: a small "?" that shows a short explanation on hover or keyboard focus.
export default function Help({ text }) {
  return (
    <span className="help" tabIndex={0} role="note" aria-label={text}>
      ?<span className="help-tip" aria-hidden="true">{text}</span>
    </span>
  )
}
