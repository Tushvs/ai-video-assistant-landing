import { useState, useEffect, useCallback } from 'react'

const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown']

export default function Footer() {
  const [clickCount, setClickCount] = useState(0)
  const [keyIndex, setKeyIndex] = useState(0)
  const [showOverlay, setShowOverlay] = useState(false)

  const triggerEasterEgg = useCallback(() => {
    setShowOverlay(true)
    setClickCount(0)
    setKeyIndex(0)
    
    // Auto-dismiss after 2 seconds
    setTimeout(() => {
      setShowOverlay(false)
    }, 2500)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === KONAMI_CODE[keyIndex]) {
        const nextIndex = keyIndex + 1
        if (nextIndex === KONAMI_CODE.length) {
          triggerEasterEgg()
        } else {
          setKeyIndex(nextIndex)
        }
      } else {
        setKeyIndex(0)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [keyIndex, triggerEasterEgg])

  const handleIconClick = () => {
    const newCount = clickCount + 1
    if (newCount >= 3) {
      triggerEasterEgg()
    } else {
      setClickCount(newCount)
    }
  }

  return (
    <>
      <footer className="border-t border-border mt-12">
        <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
          <p className="font-body text-sm text-inkSoft">
            © 2026 AI Video Assistant
          </p>
          <button
            onClick={handleIconClick}
            className="p-2 text-muted hover:text-teal transition-colors rounded-md focus-visible:outline-offset-2"
            aria-label="Secret interaction trigger"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M4 2v10l8-5-8-5z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </footer>

      {showOverlay && (
        <div
          className="fixed inset-0 z-[100] bg-surfaceDark/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setShowOverlay(false)}
        >
          <div
            className="bg-ink rounded-2xl p-8 shadow-2xl border border-white/10 text-center max-w-sm w-full animate-in fade-in zoom-in duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-mono text-amber text-sm mb-2">00:00:00 —</p>
            <p className="font-display text-bg text-xl font-bold">Timestamp found: you.</p>
          </div>
        </div>
      )}
    </>
  )
}
