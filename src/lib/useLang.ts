import { useEffect } from 'react'
import { dict, norm, type Lang } from './i18n'

const idx = { ar: 0, tr: 1 } as const
type S = { o: string; s: string }
const txt = new WeakMap<Node, S>()
const ATTRS = ['placeholder', 'aria-label']

export function useLang(lang: Lang) {
  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('lang', lang)
    const tr = (o: string): string => {
      if (lang === 'en') return o
      const k = norm(o.replace(/^@/, ''))
      const e = dict[k]
      return e ? e[idx[lang]] : o
    }
    let busy = false
    const doText = (n: Node) => {
      const cur = n.nodeValue ?? ''
      const st = txt.get(n)
      const o = st && st.s === cur ? st.o : cur
      if (!o.trim()) return
      const lead = o.match(/^\s*/)![0], trail = o.match(/\s*$/)![0]
      const t = lang === 'en' ? o : (() => { const r = tr(o.trim()); return r === o.trim() ? o : lead + r + trail })()
      if (t !== cur) n.nodeValue = t
      txt.set(n, { o, s: t })
    }
    const doAttr = (el: Element) => {
      for (const a of ATTRS) {
        const v = el.getAttribute(a); if (v === null) continue
        const ok = 'data-o-' + a, os = el.getAttribute(ok)
        const o = os !== null && el.getAttribute('data-s-' + a) === v ? os : v
        const t = lang === 'en' ? o : tr('@' + o)
        if (t !== v) el.setAttribute(a, t)
        el.setAttribute(ok, o); el.setAttribute('data-s-' + a, t)
      }
    }
    const run = (r: Node) => {
      busy = true
      if (r.nodeType === 3) doText(r)
      else {
        const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT)
        let n: Node | null
        while ((n = w.nextNode())) { const p = n.parentElement; if (p && !['SCRIPT', 'STYLE'].includes(p.tagName)) doText(n) }
        if (r.nodeType === 1) { doAttr(r as Element); (r as Element).querySelectorAll('[placeholder],[aria-label]').forEach(doAttr) }
      }
      busy = false
    }
    run(document.body)
    const mo = new MutationObserver((ms) => {
      if (busy) return
      for (const m of ms) {
        if (m.type === 'characterData') run(m.target)
        else m.addedNodes.forEach(run)
      }
    })
    mo.observe(document.body, { childList: true, characterData: true, subtree: true })
    return () => mo.disconnect()
  }, [lang])
}
