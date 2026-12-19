import { useState } from 'react'

function CodeExample({ title, code, filename }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="overflow-hidden rounded-sm border border-charcoal/20 bg-charcoal text-cream">
      <div className="flex items-center justify-between border-b border-cream/10 bg-[#1F2321] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-cream/80">
          {filename && (
            <span className="rounded-sm bg-forest px-2 py-0.5 font-mono text-[11px] text-cream">
              {filename}
            </span>
          )}
          {title && <span className="font-medium text-cream/90">{title}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer rounded-sm border border-cream/20 px-2 py-0.5 text-[11px] text-cream/80 transition-colors hover:border-terracotta hover:text-cream"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-cream/95">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default CodeExample
