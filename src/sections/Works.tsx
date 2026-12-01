import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react'
import { projects, type Project } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

interface WorksProps {
  scrollRef: React.MutableRefObject<{ y: number; speed: number }>
  onSelectRoom: (id: string) => void
}

export default function Works({ scrollRef: _scrollRef, onSelectRoom }: WorksProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeType, setActiveType] = useState<string>('Todos')
  const [activeId, setActiveId] = useState<string>(projects[0]?.id ?? '01')

  const types = ['Todos', ...Array.from(new Set(projects.map((p) => p.type)))]
  const filteredProjects =
    activeType === 'Todos' ? projects : projects.filter((p) => p.type === activeType)

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((p) => p.id === activeId)
  )
  const activeProject: Project | undefined = filteredProjects[activeIndex] ?? filteredProjects[0]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.works-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const handleStep = (delta: number) => {
    if (filteredProjects.length === 0) return
    const nextIdx = (activeIndex + delta + filteredProjects.length) % filteredProjects.length
    setActiveId(filteredProjects[nextIdx].id)
  }

  return (
    <section
      id="works"
      ref={sectionRef}
      style={{ scrollSnapAlign: 'start', scrollMarginTop: '64px' }}
      className="bg-[#f5f5f3] text-[#0b0b0b] lg:min-h-[calc(100vh-64px)] flex flex-col justify-center py-12 lg:py-8 px-[clamp(20px,4vw,60px)]"
    >
      <div className="max-w-[1560px] w-full mx-auto">
        {/* Compact Editorial Header */}
        <div className="works-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 mb-6 border-b border-black/15">
          <div>
            <span className="block text-[10px] tracking-[0.22em] uppercase text-neutral-500 mb-1.5">
              Estudios y Conceptos · Archivo Seleccionado
            </span>
            <h2 className="text-[clamp(28px,3.6vw,48px)] font-normal tracking-[-0.035em] leading-none text-neutral-950 m-0">
              Propuestas de Diseño
            </h2>
          </div>

          {/* Minimal Underline Typology Filter */}
          <div
            role="tablist"
            aria-label="Filtrar propuestas por tipología"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {types.map((type) => {
              const isActive = activeType === type
              const count =
                type === 'Todos'
                  ? projects.length
                  : projects.filter((p) => p.type === type).length
              return (
                <button
                  key={type}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveType(type)
                    const nextList =
                      type === 'Todos' ? projects : projects.filter((p) => p.type === type)
                    if (nextList[0]) setActiveId(nextList[0].id)
                  }}
                  className={`relative pb-1.5 text-[11px] tracking-[0.14em] uppercase transition-colors duration-300 cursor-pointer bg-transparent border-0 font-inherit ${
                    isActive
                      ? 'text-neutral-950 font-medium'
                      : 'text-neutral-400 hover:text-neutral-800'
                  }`}
                >
                  <span>{type}</span>
                  <span className="ml-1 text-[10px] opacity-60">
                    {String(count).padStart(2, '0')}
                  </span>
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-neutral-950 transition-all duration-300 ease-out ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Desktop Interactive Split-Stage Monograph (fits inside 1 viewport) */}
        {activeProject && (
          <div className="hidden lg:grid lg:grid-cols-12 gap-8 xl:gap-12 items-start">
            {/* Left Column: Compact Architectural Index List */}
            <div className="works-reveal lg:col-span-5 flex flex-col border-t border-black/15">
              {filteredProjects.map((project) => {
                const isSelected = project.id === activeProject.id
                return (
                  <button
                    key={project.id}
                    type="button"
                    onMouseEnter={() => setActiveId(project.id)}
                    onFocus={() => setActiveId(project.id)}
                    onClick={() => onSelectRoom(project.id)}
                    className={`group text-left w-full py-3.5 border-b border-black/15 transition-all duration-300 cursor-pointer bg-transparent ${
                      isSelected ? 'pl-3.5 border-l-2 border-l-neutral-950' : 'pl-0 hover:pl-2'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span
                          className={`text-[11px] font-mono tracking-[0.16em] transition-colors duration-300 ${
                            isSelected ? 'text-neutral-950 font-semibold' : 'text-neutral-400'
                          }`}
                        >
                          {project.id}
                        </span>
                        <h3
                          className={`text-[clamp(16px,1.35vw,21px)] font-normal tracking-[-0.02em] leading-snug truncate transition-colors duration-300 m-0 ${
                            isSelected
                              ? 'text-neutral-950'
                              : 'text-neutral-500 group-hover:text-neutral-900'
                          }`}
                        >
                          {project.title}
                        </h3>
                      </div>

                      <ArrowUpRight
                        className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                          isSelected
                            ? 'text-neutral-950 opacity-100 translate-x-0 translate-y-0'
                            : 'text-neutral-400 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-60'
                        }`}
                      />
                    </div>

                    <div className="flex items-center gap-2.5 mt-1 pl-7 text-[10px] tracking-[0.14em] uppercase text-neutral-500">
                      <span>{project.type}</span>
                      <span className="opacity-40">·</span>
                      <span>{project.area}</span>
                      <span className="opacity-40">·</span>
                      <span className="truncate">{project.location}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Right Column: Viewport-Fitted Visual Stage */}
            <div className="works-reveal lg:col-span-7 flex flex-col">
              <div
                onClick={() => onSelectRoom(activeProject.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectRoom(activeProject.id)
                  }
                }}
                aria-label={`Abrir propuesta ${activeProject.title}`}
                className="group relative w-full h-[clamp(260px,44vh,430px)] bg-neutral-900 overflow-hidden cursor-pointer shadow-sm"
              >
                {projects.map((project) => {
                  const isCurrent = project.id === activeProject.id
                  return (
                    <img
                      key={project.id}
                      src={project.img}
                      alt={project.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                        isCurrent
                          ? 'opacity-100 scale-100 group-hover:scale-[1.03]'
                          : 'opacity-0 scale-[1.04] pointer-events-none'
                      }`}
                    />
                  )
                })}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30 pointer-events-none" />

                {/* Top technical HUD */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-4 z-10">
                  <div className="flex items-center gap-2 px-3 py-1 bg-black/55 backdrop-blur-md text-white text-[10px] tracking-[0.18em] uppercase">
                    <span className="font-mono">{activeProject.id}</span>
                    <span className="opacity-40">/</span>
                    <span>{String(filteredProjects.length).padStart(2, '0')}</span>
                    <span className="opacity-40">·</span>
                    <span>{activeProject.client}</span>
                  </div>

                  <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Propuesta anterior"
                      className="w-8 h-8 flex items-center justify-center bg-black/55 hover:bg-black/85 backdrop-blur-md text-white transition-colors cursor-pointer border-0"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Siguiente propuesta"
                      className="w-8 h-8 flex items-center justify-center bg-black/55 hover:bg-black/85 backdrop-blur-md text-white transition-colors cursor-pointer border-0"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Bottom overlay caption & CTA */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 z-10">
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-white/75 mb-1">
                      {activeProject.location}
                    </p>
                    <h3 className="text-[clamp(20px,2vw,28px)] font-normal tracking-[-0.02em] leading-tight text-white m-0 truncate">
                      {activeProject.title}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-neutral-950 text-[10px] tracking-[0.16em] uppercase font-medium shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                    Explorar Estudio
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Compact Architectural Specs Strip */}
              <div className="mt-4 pt-3.5 border-t border-black/15 grid grid-cols-12 gap-5 items-start">
                <div className="col-span-5">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-400 mb-1">
                    Premisa de Diseño
                  </p>
                  <p className="text-[13px] leading-snug text-neutral-700 m-0">
                    {activeProject.tagline}
                  </p>
                </div>

                <div className="col-span-7">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-neutral-400 mb-1">
                    Criterios Clave
                  </p>
                  <ul className="space-y-1 m-0 p-0 list-none">
                    {activeProject.features.slice(0, 3).map((feat, idx) => (
                      <li
                        key={idx}
                        className="text-[12px] text-neutral-700 flex items-baseline gap-2"
                      >
                        <span className="text-[10px] font-mono text-neutral-400">
                          0{idx + 1}
                        </span>
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile / Tablet Editorial Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:hidden">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectRoom(project.id)}
              className="works-reveal group text-left bg-transparent border-0 border-b border-black/15 pb-6 p-0 cursor-pointer flex flex-col font-inherit"
            >
              <div className="relative w-full aspect-[16/10] bg-neutral-200 overflow-hidden mb-3.5">
                <img
                  src={project.img}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/70 backdrop-blur-sm text-white text-[10px] tracking-[0.16em] uppercase">
                  {project.id} · {project.type}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 mb-1.5">
                <h3 className="text-lg font-normal tracking-[-0.02em] text-neutral-950 m-0">
                  {project.title}
                </h3>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-neutral-900 mt-1" />
              </div>

              <p className="text-[13px] text-neutral-600 leading-relaxed mb-2.5 m-0">
                {project.tagline}
              </p>

              <div className="text-[10px] tracking-[0.14em] uppercase text-neutral-500">
                {project.location} · {project.area}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
