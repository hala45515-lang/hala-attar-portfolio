import { useEffect, useRef } from 'react'
import { Counter } from './ui'
import * as C from '../data/content'

export function Numbers() {
  const items: [number, string, string][] = [
    [C.stats[0].value, C.stats[0].suffix, 'Systems delivered to clients'],
    [C.stats[1].value, C.stats[1].suffix, 'Projects built'],
    [C.stats[3].value, C.stats[3].suffix, 'Technologies used'],
    [C.stats[2].value, C.stats[2].suffix, 'Languages spoken'],
  ]
  return (
    <section className="numbers" aria-label="Numbers">
      <div className="wrap nums">
        {items.map(([v, s, l]) => (
          <div key={l}><b><Counter to={v} suffix={s} /></b><span className="mono">{l}</span></div>
        ))}
      </div>
    </section>
  )
}

export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ring.current!
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0
    const mv = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY
      el.classList.toggle('big', !!(e.target as Element)?.closest?.('a,button,.wc,.cred,select,label,input,textarea'))
      el.style.opacity = '1'
    }
    const lv = () => { el.style.opacity = '0' }
    const tick = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; el.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(tick) }
    window.addEventListener('mousemove', mv); document.addEventListener('mouseleave', lv)
    raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('mousemove', mv); document.removeEventListener('mouseleave', lv); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ring} className="cur" aria-hidden />
}

export function WaFloat({ hide }: { hide: boolean }) {
  return (
    <a className={'wa-fl' + (hide ? ' hide' : '')} href={C.links.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp me">
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.45 15.05L2 22l5.1-1.55A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.9-.42-4.1-1.15l-.3-.18-3 .9.92-2.93-.2-.32A8.1 8.1 0 1 1 12.04 20.1Zm4.45-6.05c-.24-.12-1.45-.72-1.68-.8-.22-.08-.38-.12-.54.12-.16.24-.62.8-.76.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.1 3.64.58.25 1.04.4 1.4.52.58.18 1.1.16 1.52.1.46-.07 1.45-.6 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.46-.28Z" /></svg>
    </a>
  )
}
