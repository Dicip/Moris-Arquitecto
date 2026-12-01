import { useEffect, useState } from 'react'

export interface SectionItem {
  id: string
  index: string
  label: string
  dark: boolean
}

export const PAGE_SECTIONS: SectionItem[] = [
  { id: 'spatial', index: '01', label: 'Inicio', dark: true },
  { id: 'philosophy', index: '02', label: 'Filosofía', dark: false },
  { id: 'works', index: '03', label: 'Propuestas', dark: false },
  { id: 'capabilities', index: '04', label: 'Servicios', dark: true },
  { id: 'hero', index: '05', label: 'Proyecto', dark: true },
  { id: 'footer', index: '06', label: 'Estudio', dark: false },
]

export default function SectionNav() {
  const [activeId, setActiveId] = useState<string>('spatial')
  const [progress, setProgress] = useState<number>(0)

  useEffect(() => {
    const update = () => {
      const scrollY = window.scrollY
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setProgress(Math.min(1, Math.max(0, scrollY / maxScroll)))

      const viewportMid = scrollY + window.innerHeight * 0.42
      let current = PAGE_SECTIONS[0].id

      for (const sec of PAGE_SECTIONS) {
        const el = document.getElementById(sec.id)
        if (!el) continue
        if (el.offsetTop <= viewportMid) {
          current = sec.id
        }
      }
      setActiveId(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const activeSection = PAGE_SECTIONS.find((s) => s.id === activeId) ?? PAGE_SECTIONS[0]
  const isDark = activeSection.dark

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <aside
      aria-label="Navegación por secciones"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-4 select-none pointer-events-auto"
    >
      {/* Vertical progress hairline */}
      <div
        className={`relative w-[1px] h-20 mr-2 overflow-hidden transition-colors duration-300 ${
          isDark ? 'bg-white/20' : 'bg-black/15'
        }`}
      >
        <div
          className={`w-full origin-top transition-colors duration-300 ${
            isDark ? 'bg-white' : 'bg-black'
          }`}
          style={{ height: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <nav className="flex flex-col items-end gap-2">
        {PAGE_SECTIONS.map((sec) => {
          const isActive = sec.id === activeId
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="group flex items-center gap-3 py-1 bg-transparent border-0 cursor-pointer font-inherit"
              aria-label={`Ir a ${sec.label}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <span
                className={`text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
                  isActive
                    ? isDark
                      ? 'opacity-100 text-white translate-x-0'
                      : 'opacity-100 text-black translate-x-0'
                    : isDark
                      ? 'opacity-0 translate-x-2 text-white/75 group-hover:opacity-100 group-hover:translate-x-0'
                      : 'opacity-0 translate-x-2 text-black/75 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {sec.label}
              </span>

              <span
                className={`font-mono text-[10px] tracking-[0.14em] px-1.5 py-0.5 transition-all duration-300 ${
                  isActive
                    ? isDark
                      ? 'bg-white text-black font-semibold'
                      : 'bg-black text-white font-semibold'
                    : isDark
                      ? 'text-white/45 group-hover:text-white'
                      : 'text-black/45 group-hover:text-black'
                }`}
              >
                {sec.index}
              </span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
