'use client'

import { useState, useEffect, useRef } from 'react'

const LANGUAGES = [
  { code: '', label: 'Français',   flag: '🇫🇷' },
  { code: 'en', label: 'English',  flag: '🇬🇧' },
  { code: 'ar', label: 'العربية',   flag: '🇸🇦' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'es', label: 'Español',   flag: '🇪🇸' },
  { code: 'sw', label: 'Kiswahili', flag: '🇰🇪' },
  { code: 'ha', label: 'Hausa',     flag: '🇳🇬' },
  { code: 'yo', label: 'Yorùbá',    flag: '🇳🇬' },
  { code: 'zu', label: 'isiZulu',   flag: '🇿🇦' },
  { code: 'am', label: 'አማርኛ',     flag: '🇪🇹' },
  { code: 'de', label: 'Deutsch',   flag: '🇩🇪' },
  { code: 'it', label: 'Italiano',  flag: '🇮🇹' },
  { code: 'zh-CN', label: '中文',   flag: '🇨🇳' },
]

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(LANGUAGES[0])
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  // Restore selected language from cookie on mount
  useEffect(() => {
    const cookie = document.cookie.split('; ').find((c) => c.startsWith('googtrans='))
    if (cookie) {
      const parts = cookie.split('/')
      const langCode = parts[parts.length - 1]
      const found = LANGUAGES.find((l) => l.code === langCode)
      if (found) setCurrent(found)
    }
  }, [])

  const changeLang = (lang: typeof LANGUAGES[number]) => {
    setCurrent(lang)
    setOpen(false)

    // Set the Google Translate cookie that the widget reads
    if (lang.code === '') {
      // Reset to original
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`
    } else {
      document.cookie = `googtrans=/fr/${lang.code}; path=/`
      document.cookie = `googtrans=/fr/${lang.code}; path=/; domain=${window.location.hostname}`
    }
    window.location.reload()
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0A1628] hover:bg-slate-50 transition-colors"
        aria-label="Choisir la langue"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden sm:inline">{current.label}</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-slate-100 py-1.5 max-h-96 overflow-y-auto z-50">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code || 'fr'}
              onClick={() => changeLang(lang)}
              className={`w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${
                current.code === lang.code ? 'bg-blue-50 text-[#2563EB] font-semibold' : 'text-slate-700'
              }`}
            >
              <span className="text-base leading-none">{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
