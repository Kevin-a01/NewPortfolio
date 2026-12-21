import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'

export function Modal({ title, children, onClose, closeLabel }: { title: string; children: ReactNode; onClose: () => void; closeLabel: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const current = dialog.current
    const previouslyFocused = document.activeElement as HTMLElement | null
    if (!current?.open) current?.showModal()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      if (current?.open) current.close()
      document.body.style.overflow = oldOverflow
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={dialog} className="detail-dialog" aria-label={title} data-lenis-prevent
    onCancel={e => { e.preventDefault(); onClose() }}
    onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <div className="dialog-content">
      <div className="dialog-top"><span>{title}</span><button autoFocus className="icon-btn" onClick={onClose} aria-label={closeLabel}><X size={21}/></button></div>
      {children}
    </div>
  </dialog>
}
