import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Briefcase,
  Eye,
  FileText,
  Heart,
  Home,
  Layers,
  Lock,
  Mail,
  Map,
  MapPin,
  Search,
  SlidersHorizontal,
  User,
} from 'lucide-react'
import {
  AFFORDANCES,
  CONSISTENCY,
  CONTRAST_PAIRS,
  GESTALT,
  HEURISTICS,
  METAPHORS,
  PALETTE,
  PATTERNS,
  PROJECT,
  TEAM,
} from '../data/project'
import { LogoLockup, LogoMark } from '../components/brand/Logo'

const ICONS = { Home, Search, Heart, FileText, User, Bell, MapPin, SlidersHorizontal, Mail, Lock, Eye, Briefcase }

const SECTIONS = [
  ['resumen', 'Resumen'],
  ['patrones', 'Patrones de interacción'],
  ['calcado', 'Calcado y grids'],
  ['affordance', 'Affordance'],
  ['tipografia', 'Tipografía'],
  ['gestalt', 'Leyes de Gestalt'],
  ['color', 'Teoría del color'],
  ['consistencia', 'Consistencia'],
  ['metaforas', 'Metáforas'],
  ['heuristicas', 'Otros principios'],
]

const TYPE_TINT = {
  Interacción: 'bg-amber-400/15 text-amber-400',
  Sistema: 'bg-[#7ea3e0]/15 text-[#9fbcea]',
  Usuario: 'bg-pine-300/15 text-pine-200',
}

/** Razón de contraste WCAG 2 entre dos colores hexadecimales. */
function contrast(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function Section({ id, number, title, intro, children }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-white/10 pt-10">
      <p className="font-mono text-[12px] font-semibold text-amber-400">{String(number).padStart(2, '0')}</p>
      <h2 className="mt-1 font-display text-[24px] font-bold tracking-tight text-white">{title}</h2>
      {intro ? <p className="mt-2 max-w-[68ch] text-[14.5px] leading-relaxed text-white/60">{intro}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Card({ title, children, where }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
      <p className="text-[14px] font-semibold text-white">{title}</p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{children}</p>
      {where ? <p className="mt-2.5 font-mono text-[11.5px] text-amber-400/90">{where}</p> : null}
    </div>
  )
}

/** UI-021 — Información del proyecto (pantalla de documentación, fuera del teléfono). */
export default function ProjectInfoPage() {
  return (
    <div className="desk desk-grid min-h-[100dvh] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-10">
        {/* Índice */}
        <nav aria-label="Secciones" className="lg:sticky lg:top-10 lg:self-start">
          <Link
            to="/app/inicio"
            className="mb-8 inline-flex items-center gap-2 text-[13.5px] font-semibold text-white/70 transition-colors hover:text-amber-400"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al prototipo
          </Link>
          <ol className="hidden space-y-1 lg:block">
            {SECTIONS.map(([id, label], i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex gap-2.5 rounded-md px-2 py-1.5 text-[13px] text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  <span className="font-mono text-[11.5px] text-white/30">{String(i + 1).padStart(2, '0')}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <main className="min-w-0 space-y-14">
          {/* Resumen */}
          <section id="resumen" className="scroll-mt-8">
            <LogoLockup size="md" tone="light" />
            <h1 className="mt-6 font-display text-[34px] font-bold leading-tight tracking-tight">Información del proyecto</h1>
            <p className="mt-1 text-[16px] text-amber-400">
              {PROJECT.name}: {PROJECT.tagline}
            </p>
            <p className="mt-4 max-w-[68ch] text-[14.5px] leading-relaxed text-white/60">{PROJECT.summary}</p>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {TEAM.map((m) => (
                <div key={m.email} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amber-400 font-display text-[13px] font-bold text-ink">
                    {m.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-semibold leading-snug">{m.name}</span>
                    <span className="block truncate text-[12px] text-white/50">{m.email}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12.5px] text-white/40">
              {PROJECT.course} · {PROJECT.lab}
            </p>
          </section>

          <Section
            id="patrones"
            number={1}
            title="Patrones de interacción"
            intro="Los tres patrones modelados en la sección 4 del documento, paso a paso. Cada paso abre la pantalla del prototipo que lo implementa, así que el recorrido completo se puede navegar desde aquí."
          >
            <div className="space-y-5">
              {PATTERNS.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/15 bg-white/[0.04] p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-[17px] font-semibold">{p.title}</p>
                    <span className="rounded-full border border-white/20 px-2.5 py-0.5 font-mono text-[11px] text-white/60">
                      Notación {p.notation}
                    </span>
                  </div>
                  <ol className="mt-4 space-y-1.5">
                    {p.steps.map((s, i) => (
                      <li key={s.task}>
                        <Link
                          to={s.to}
                          className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.06]"
                        >
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10 font-mono text-[11px] text-white/70">
                            {i + 1}
                          </span>
                          <span className="min-w-0 flex-1 text-[13.5px] text-white/85">{s.task}</span>
                          <span className={`hidden rounded px-1.5 py-0.5 text-[10.5px] font-semibold sm:inline ${TYPE_TINT[s.type]}`}>
                            {s.type}
                          </span>
                          <span className="w-[54px] font-mono text-[11.5px] text-amber-400">{s.code}</span>
                          <ArrowRight
                            size={15}
                            className="text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-400"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <Link
              to="/mapa-navegacion"
              className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-white/70 transition-colors hover:text-amber-400"
            >
              <Map size={15} aria-hidden="true" />
              Ver el mapa de navegación completo
            </Link>
          </Section>

          <Section
            id="calcado"
            number={2}
            title="Técnica de calcado y grids"
            intro="Cada pantalla se construyó encima de su boceto en papel. En la vista de calcado se superponen ambas capas y se puede activar la grid para comprobar la alineación."
          >
            <div className="grid gap-3 md:grid-cols-3">
              <Card title="Grid gruesa" where="4 columnas · márgenes 16 px · medianiles 16 px">
                Define la estructura: márgenes laterales, ancho de tarjetas y campos, y la división de los contadores de Inicio en dos
                columnas.
              </Card>
              <Card title="Grid fina" where="Retícula de 8 px">
                Fija las separaciones en múltiplos de 4 y 8 px (8, 16, 24) para alinear etiquetas, campos y botones.
              </Card>
              <Card title="Calcado" where="10 pantallas superpuestas">
                El boceto queda debajo y la pantalla implementada encima, con opacidad, cortina o vista lado a lado.
              </Card>
            </div>
            <Link
              to="/calcado"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-amber-500"
            >
              <Layers size={16} aria-hidden="true" />
              Abrir la vista de calcado
            </Link>
          </Section>

          <Section
            id="affordance"
            number={3}
            title="Affordance"
            intro="Cada control muestra, por su forma, cómo se usa. La persona no necesita instrucciones para saber qué se puede tocar, escribir o desplazar."
          >
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {AFFORDANCES.map((a) => (
                <Card key={a.title} title={a.title} where={a.where}>
                  {a.detail}
                </Card>
              ))}
            </div>
          </Section>

          <Section
            id="tipografia"
            number={4}
            title="Tipografía"
            intro="Dos familias con papeles distintos. La jerarquía se marca con peso y familia más que con tamaños extremos."
          >
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-xl bg-paper p-5 text-ink">
                <p className="font-mono text-[11px] font-semibold text-ink-mute">SORA · TÍTULOS, CARGOS Y CIFRAS</p>
                <p className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight">Hola, Felipe</p>
                <p className="mt-1 font-display text-[19px] font-semibold">Ingeniero de Software</p>
                <p className="mt-1 font-display text-[16px] font-semibold text-pine-600">$ 3.500.000 - $ 4.500.000</p>
                <p className="mt-3 text-[12.5px] text-ink-mute">Geométrica y con personalidad: da identidad a la marca.</p>
              </div>
              <div className="rounded-xl bg-paper p-5 text-ink">
                <p className="font-mono text-[11px] font-semibold text-ink-mute">INTER · CUERPO, ETIQUETAS Y DATOS</p>
                <p className="mt-3 text-[14.5px] font-semibold">Correo electrónico</p>
                <p className="mt-1 text-[14.5px] leading-relaxed">
                  Escribe el correo con el que creaste tu cuenta y te enviamos un enlace para restablecer la contraseña.
                </p>
                <p className="mt-1 text-[12.5px] text-ink-mute">Armenia, Quindío · Híbrido · Hace 3 días</p>
                <p className="mt-3 text-[12.5px] text-ink-mute">Diseñada para pantalla: legible en tamaños pequeños.</p>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-white/15 bg-white/[0.04] p-4">
              <p className="text-[13px] font-semibold">Escala tipográfica</p>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                {[11, 12.5, 13.5, 14.5, 16, 19, 23, 27].map((size) => (
                  <span key={size} className="font-display font-semibold text-white/85" style={{ fontSize: size }}>
                    {size}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-white/55">
                El cuerpo nunca baja de 13 px y la información crítica (cargo, salario) usa 14.5 px o más.
              </p>
            </div>
          </Section>

          <Section
            id="gestalt"
            number={5}
            title="Leyes de Gestalt"
            intro="La organización visual hace que la persona agrupe y relacione la información sin pensarlo."
          >
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {GESTALT.map((g) => (
                <Card key={g.law} title={g.law} where={g.where}>
                  {g.detail}
                </Card>
              ))}
            </div>
          </Section>

          <Section
            id="color"
            number={6}
            title="Teoría del color"
            intro="El verde pino transmite crecimiento, estabilidad y confianza, y aleja a DreamJob del azul corporativo de LinkedIn, Indeed o Computrabajo. El ámbar es el complemento cálido y se reserva para señalar: cuando aparece, algo pide atención."
          >
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {PALETTE.map((c) => (
                <div key={c.token} className="overflow-hidden rounded-xl border border-white/15 bg-white/[0.04]">
                  <div className="h-16" style={{ background: c.hex }} />
                  <div className="p-3">
                    <p className="font-mono text-[12px] font-semibold text-white">{c.token}</p>
                    <p className="font-mono text-[11px] text-white/45">{c.hex}</p>
                    <p className="mt-1.5 text-[12px] leading-snug text-white/60">{c.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
                <p className="text-[13px] font-semibold">Proporción 60 · 30 · 10</p>
                <div className="mt-3 flex h-8 overflow-hidden rounded-md">
                  <div className="w-[60%] bg-paper" title="Fondo paper" />
                  <div className="w-[30%] bg-white" title="Tarjetas blancas y texto" />
                  <div className="w-[7%] bg-pine-600" title="Verde pino" />
                  <div className="w-[3%] bg-amber-400" title="Ámbar" />
                </div>
                <p className="mt-3 text-[12.5px] leading-relaxed text-white/55">
                  60 % fondo neutro, 30 % superficies y texto, 10 % color de marca: verde pino para acciones y ámbar solo para
                  señales.
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
                <p className="text-[13px] font-semibold">Contraste (WCAG, calculado en vivo)</p>
                <ul className="mt-3 space-y-2">
                  {CONTRAST_PAIRS.map((p) => {
                    const ratio = contrast(p.fg, p.bg)
                    return (
                      <li key={p.label} className="flex items-center gap-3">
                        <span
                          className="grid h-8 w-12 shrink-0 place-items-center rounded-md text-[13px] font-semibold"
                          style={{ color: p.fg, background: p.bg }}
                        >
                          Aa
                        </span>
                        <span className="min-w-0 flex-1 text-[12.5px] text-white/65">{p.label}</span>
                        <span className="font-mono text-[12px] text-white">{ratio.toFixed(1)}:1</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10.5px] font-bold ${ratio >= 7 ? 'bg-pine-300/20 text-pine-200' : 'bg-amber-400/20 text-amber-400'}`}
                        >
                          {ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'Bajo'}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-white/45">
              Ningún estado depende solo del color: el estado de una postulación tiene color, punto, etiqueta y barra de pasos.
            </p>
          </Section>

          <Section
            id="consistencia"
            number={7}
            title="Consistencia"
            intro="Lo que se aprende en una pantalla sirve en todas las demás."
          >
            <ul className="grid gap-2.5 md:grid-cols-2">
              {CONSISTENCY.map((c) => (
                <li key={c} className="flex gap-3 rounded-xl border border-white/15 bg-white/[0.04] p-4 text-[13px] leading-relaxed text-white/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </Section>

          <Section
            id="metaforas"
            number={8}
            title="Metáforas"
            intro="Los iconos traen objetos del mundo físico que la persona ya conoce, para que el significado se entienda sin leer."
          >
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {METAPHORS.map((m) => {
                const Icon = ICONS[m.icon]
                return (
                  <div key={m.label} className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/[0.04] p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper text-pine-600">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[13.5px] font-semibold">{m.label}</span>
                      <span className="block text-[12px] leading-snug text-white/55">{m.meaning}</span>
                    </span>
                  </div>
                )
              })}
            </div>
            <div className="mt-3 flex items-start gap-4 rounded-xl border border-white/15 bg-white/[0.04] p-4">
              <span className="shrink-0 rounded-lg bg-paper p-1.5">
                <LogoMark size={40} />
              </span>
              <p className="text-[13px] leading-relaxed text-white/65">
                <span className="font-semibold text-white">Logotipo.</span> Una burbuja de conversación (la comunicación entre
                empresa y persona) con una flecha ascendente (crecimiento profesional). El historial de cada postulación usa
                además la metáfora de una línea de tiempo: un recorrido con paradas.
              </p>
            </div>
          </Section>

          <Section
            id="heuristicas"
            number={9}
            title="Otros principios aplicados"
            intro="Heurísticas de usabilidad que complementan lo anterior."
          >
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {HEURISTICS.map((h) => (
                <Card key={h.title} title={h.title}>
                  {h.detail}
                </Card>
              ))}
            </div>
          </Section>
        </main>
      </div>
    </div>
  )
}
