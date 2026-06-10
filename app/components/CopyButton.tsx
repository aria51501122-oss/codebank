'use client'

import { useState } from 'react'

const CODE = 'beWuA1b7'

export default function CopyButton() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CODE)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      const el = document.createElement('textarea')
      el.value = CODE
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="flex items-center justify-center gap-3 bg-white rounded-2xl px-8 py-5 border-2 border-dashed border-orange-300 w-full max-w-sm shadow-inner">
        <span className="text-4xl font-bold tracking-widest text-gray-800 font-mono select-all">
          {CODE}
        </span>
      </div>
      <button
        onClick={handleCopy}
        aria-label="招待コードをクリップボードにコピー"
        className={`w-full max-w-sm py-4 px-8 rounded-2xl text-white text-xl font-bold transition-all duration-200 shadow-lg active:scale-95 select-none ${
          copied
            ? 'bg-green-500 shadow-green-200 cursor-default'
            : 'bg-orange-500 hover:bg-orange-600 shadow-orange-200 hover:shadow-orange-300 hover:-translate-y-0.5'
        }`}
      >
        {copied ? '✓ コピーしました！' : 'コードをコピーする'}
      </button>
    </div>
  )
}
