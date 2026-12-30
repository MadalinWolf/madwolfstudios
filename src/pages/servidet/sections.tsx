import { Fragment, type ReactElement, type SVGProps } from 'react'
import { assetUrl } from '../../asset'
import {
  IconAgents,
  IconArrowRight,
  IconDatabase,
  IconDashboard,
  IconDownload,
  IconExternal,
  IconFile,
  IconHeartbeat,
  IconInfo,
  IconInventory,
  IconMonitor,
  IconRiskBars,
  IconShieldSearch,
} from './icons'

/* =========================================================
   Secciones de la página de entrega /servidet/.
   Contenido íntegramente en español; los datos de la sección
   de resultados son los reales de la demostración final
   (30/12/2026) y están etiquetados como tales: la página no
   simula ninguna conexión en directo con SecureWatch.
   ========================================================= */

const PDF_URL = assetUrl('/servidet/SecureWatch_14_Proyecto_Final_Entrega.pdf')
const PDF_NAME = 'SecureWatch_14_Proyecto_Final_Entrega.pdf'
const YOUTUBE_WATCH = 'https://youtu.be/3jLeSUov64k'
const YOUTUBE_EMBED = 'https://www.youtube-nocookie.com/embed/3jLeSUov64k'

/* ---------------------------------------------------------
   01 · Demostración técnica
   --------------------------------------------------------- */

export function DemoSection() {
  return (
    <section className="sw-section sw-section--white" aria-labelledby="sw-demo-title">
      <div className="sw-container">
        <header className="sw-head">
          <p className="sw-eyebrow">01 · Vídeo</p>
          <h2 className="sw-title" id="sw-demo-title">
            Demostración técnica del proyecto
          </h2>
          <p className="sw-lead">
            Grabación completa de la demostración final: registro de equipos,
            comunicación con los agentes, detección y clasificación de
            vulnerabilidades, y revisión del dashboard en funcionamiento.
          </p>
        </header>

        <figure className="sw-panel">
          <div className="sw-panel__bar">
            <span className="sw-panel__id">
              <span className="sw-panel__dot" aria-hidden="true" />
              <span className="sw-panel__name">SecureWatch — demostración final</span>
            </span>
            <span className="sw-panel__tags">
              <span className="sw-tag">12 min 16 s</span>
              <span className="sw-tag sw-tag--accent">30 dic 2026</span>
            </span>
          </div>

          <div className="sw-video">
            <iframe
              src={YOUTUBE_EMBED}
              title="Demostración técnica de SecureWatch — proyecto final FCT"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <figcaption className="sw-panel__foot">
            <span className="sw-panel__hint">
              Reproducción integrada en la página, sin reproducción automática y
              con opción de pantalla completa.
            </span>
            <a
              className="sw-btn sw-btn--ghost"
              href={YOUTUBE_WATCH}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver en YouTube
              <IconExternal />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   02 · Características principales
   --------------------------------------------------------- */

const FEATURES: {
  title: string
  text: string
  icon: (props: SVGProps<SVGSVGElement>) => ReactElement
}[] = [
  {
    title: 'Monitorización centralizada',
    text: 'Consulta del estado general de los equipos registrados desde una única interfaz web.',
    icon: IconMonitor,
  },
  {
    title: 'Agentes multiplataforma',
    text: 'Comunicación entre equipos Windows y Linux con un servidor central.',
    icon: IconAgents,
  },
  {
    title: 'Inventario de equipos',
    text: 'Recopilación de información de hardware, sistema operativo, almacenamiento y software instalado.',
    icon: IconInventory,
  },
  {
    title: 'Control de disponibilidad',
    text: 'Monitorización de los estados ONLINE y OFFLINE mediante comunicaciones heartbeat.',
    icon: IconHeartbeat,
  },
  {
    title: 'Detección de vulnerabilidades',
    text: 'Identificación y correlación de software vulnerable mediante CPE y CVE.',
    icon: IconShieldSearch,
  },
  {
    title: 'Clasificación de riesgos',
    text: 'Evaluación de vulnerabilidades mediante CVSS, CISA KEV y un motor propio de priorización.',
    icon: IconRiskBars,
  },
  {
    title: 'Persistencia de información',
    text: 'Almacenamiento, consolidación e historial de hallazgos mediante SQLite.',
    icon: IconDatabase,
  },
  {
    title: 'Dashboard web',
    text: 'Visualización de indicadores, tablas dinámicas, filtros y consultas a través de una API REST.',
    icon: IconDashboard,
  },
]

export function FeaturesSection() {
  return (
    <section className="sw-section" aria-labelledby="sw-features-title">
      <div className="sw-container">
        <header className="sw-head">
          <p className="sw-eyebrow">02 · Funcionalidades</p>
          <h2 className="sw-title" id="sw-features-title">
            Características principales de SecureWatch
          </h2>
          <p className="sw-lead">
            Ocho bloques funcionales desarrollados a lo largo de las 14 tareas
            de formación práctica que componen el proyecto.
          </p>
        </header>

        <ul className="sw-grid-features">
          {FEATURES.map((feature) => {
            const Glyph = feature.icon
            return (
              <li className="sw-feature" key={feature.title}>
                <span className="sw-icon">
                  <Glyph />
                </span>
                <h3 className="sw-feature__title">{feature.title}</h3>
                <p className="sw-feature__text">{feature.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   03 · Arquitectura y tecnologías
   --------------------------------------------------------- */

const FLOW: { title: string; sub: string }[] = [
  { title: 'Agentes', sub: 'Windows y Linux · inventario y heartbeat' },
  { title: 'Servidor central', sub: 'FastAPI servido con Uvicorn' },
  { title: 'Almacenamiento', sub: 'Archivos JSON y base SQLite' },
  { title: 'API REST', sub: 'Endpoints JSON consultables' },
  { title: 'Dashboard web', sub: 'Indicadores, tablas y filtros' },
]

const TECH: { mark: string; name: string }[] = [
  { mark: 'Py', name: 'Python' },
  { mark: 'Fa', name: 'FastAPI' },
  { mark: 'Uv', name: 'Uvicorn' },
  { mark: 'Sq', name: 'SQLite' },
  { mark: 'Ps', name: 'PowerShell' },
  { mark: 'H5', name: 'HTML5' },
  { mark: 'C3', name: 'CSS3' },
  { mark: 'JS', name: 'JavaScript' },
  { mark: 'Jsn', name: 'JSON' },
  { mark: 'API', name: 'REST API' },
  { mark: 'Win', name: 'Windows' },
  { mark: 'Lin', name: 'Linux' },
]

export function ArchitectureSection() {
  return (
    <section className="sw-section sw-section--white" aria-labelledby="sw-arch-title">
      <div className="sw-container">
        <header className="sw-head">
          <p className="sw-eyebrow">03 · Sistema</p>
          <h2 className="sw-title" id="sw-arch-title">
            Arquitectura y tecnologías
          </h2>
          <p className="sw-lead">
            Flujo general de datos: de la recogida en cada equipo hasta la
            visualización en el dashboard, pasando por el servidor central y el
            almacenamiento persistente.
          </p>
        </header>

        <ol className="sw-flow">
          {FLOW.map((node, index) => (
            <Fragment key={node.title}>
              <li className="sw-flow__node">
                <span className="sw-flow__step">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="sw-flow__title">{node.title}</span>
                <span className="sw-flow__sub">{node.sub}</span>
              </li>
              {index < FLOW.length - 1 && (
                <li className="sw-flow__arrow" aria-hidden="true">
                  <IconArrowRight />
                </li>
              )}
            </Fragment>
          ))}
        </ol>
        <p className="sw-flow__caption">
          Agentes Windows y Linux → servidor FastAPI → almacenamiento JSON y
          SQLite → API REST → dashboard web.
        </p>

        <h3 className="sw-subhead">Tecnologías utilizadas</h3>
        <ul className="sw-grid-tech">
          {TECH.map((tech) => (
            <li className="sw-chip" key={tech.name}>
              <span className="sw-chip__mark" aria-hidden="true">
                {tech.mark}
              </span>
              <span className="sw-chip__name">{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   04 · Resultados reales de la demostración
   --------------------------------------------------------- */

const KPIS: { label: string; value: string; tone: 'green' | 'amber' | 'neutral' | '' }[] = [
  { label: 'Equipos registrados', value: '2', tone: '' },
  { label: 'Equipos ONLINE al finalizar', value: '2', tone: 'green' },
  { label: 'Equipos OFFLINE al finalizar', value: '0', tone: 'neutral' },
  { label: 'Vulnerabilidades detectadas', value: '15', tone: 'amber' },
  { label: 'Hallazgos registrados', value: '15', tone: '' },
  { label: 'Integridad SQLite', value: 'OK', tone: 'green' },
]

const PRIORITIES: { name: string; level: 'critica' | 'alta' | 'media' | 'baja'; count: string }[] = [
  { name: 'Crítica', level: 'critica', count: '0' },
  { name: 'Alta', level: 'alta', count: '3' },
  { name: 'Media', level: 'media', count: '9' },
  { name: 'Baja', level: 'baja', count: '3' },
]

export function ResultsSection() {
  return (
    <section className="sw-section sw-section--dark" aria-labelledby="sw-results-title">
      <div className="sw-container">
        <header className="sw-head">
          <p className="sw-eyebrow">04 · Resultados</p>
          <h2 className="sw-title" id="sw-results-title">
            Resultados reales de la demostración
          </h2>
          <p className="sw-lead">
            Indicadores obtenidos durante la demostración final del 30 de
            diciembre de 2026 con dos equipos registrados y el motor de
            priorización activo.
          </p>
        </header>

        <p className="sw-banner">
          <IconInfo />
          <span>
            Datos reales de la demostración del 30 de diciembre de 2026. Esta
            página no se conecta en directo a SecureWatch.
          </span>
        </p>

        <div className="sw-results">
          <ul className="sw-grid-kpi">
            {KPIS.map((kpi) => (
              <li className="sw-kpi" key={kpi.label}>
                <span
                  className={`sw-kpi__value${kpi.tone ? ` sw-kpi__value--${kpi.tone}` : ''}`}
                >
                  {kpi.value}
                </span>
                <span className="sw-kpi__label">{kpi.label}</span>
              </li>
            ))}
          </ul>

          <div className="sw-pri">
            <h3 className="sw-pri__title">Distribución de prioridades</h3>
            <ul className="sw-pri__list">
              {PRIORITIES.map((priority) => (
                <li className="sw-pri__row" key={priority.name}>
                  <span className="sw-pri__name">{priority.name}</span>
                  <span className="sw-pri__track">
                    <span
                      className={`sw-pri__fill sw-pri__fill--${priority.level}`}
                    />
                  </span>
                  <span className="sw-pri__count">{priority.count}</span>
                </li>
              ))}
            </ul>
            <p className="sw-pri__legend">
              15 vulnerabilidades detectadas, correlacionadas y clasificadas
              mediante CVSS, CISA KEV y el motor propio de priorización.
            </p>
          </div>
        </div>

        <p className="sw-note">
          Estos datos corresponden a los resultados reales de la demostración
          realizada el 30 de diciembre de 2026. No representan una conexión en
          directo con SecureWatch.
        </p>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   05 · Documentación técnica (PDF)
   --------------------------------------------------------- */

const DOC_META: { key: string; value: string }[] = [
  { key: 'Título', value: 'SecureWatch — Proyecto final FCT' },
  { key: 'Formato', value: 'PDF · 7 páginas' },
  { key: 'Autor', value: 'Madalin Dinu' },
  { key: 'Fecha', value: '30 de diciembre de 2026' },
]

export function DocumentationSection() {
  return (
    <section className="sw-section" aria-labelledby="sw-doc-title">
      <div className="sw-container">
        <header className="sw-head">
          <p className="sw-eyebrow">05 · Documentación</p>
          <h2 className="sw-title" id="sw-doc-title">
            Memoria técnica del proyecto
          </h2>
          <p className="sw-lead">
            Documento final revisado y aprobado: portada, ficha de entrega,
            arquitectura, implantación, administración, gestión de
            vulnerabilidades, pruebas reales, conclusiones y referencias
            técnicas.
          </p>
        </header>

        <div className="sw-doc">
          <div className="sw-panel">
            <div className="sw-panel__bar">
              <span className="sw-panel__id">
                <span className="sw-panel__dot" aria-hidden="true" />
                <span className="sw-panel__name">{PDF_NAME}</span>
              </span>
              <span className="sw-panel__tags">
                <span className="sw-tag sw-tag--accent">PDF</span>
                <span className="sw-tag">7 páginas</span>
              </span>
            </div>

            <iframe
              className="sw-pdf"
              src={PDF_URL}
              title="SecureWatch — Proyecto final FCT (documento PDF)"
              loading="lazy"
            />

            <div className="sw-doc__actions">
              <a
                className="sw-btn sw-btn--primary"
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconFile />
                Abrir en pestaña nueva
              </a>
              <a className="sw-btn sw-btn--ghost" href={PDF_URL} download={PDF_NAME}>
                <IconDownload />
                Descargar PDF
              </a>
              <p className="sw-doc__fallback">
                ¿No se muestra el documento? Ábrelo en una pestaña nueva o
                descárgalo para consultarlo sin restricciones.
              </p>
            </div>
          </div>

          <aside className="sw-meta">
            <h3 className="sw-meta__title">Ficha del documento</h3>
            <dl>
              {DOC_META.map((row) => (
                <div className="sw-meta__row" key={row.key}>
                  <dt className="sw-meta__key">{row.key}</dt>
                  <dd className="sw-meta__val">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------
   06 · Conclusiones
   --------------------------------------------------------- */

export function ConclusionsSection() {
  return (
    <section
      className="sw-section sw-section--white"
      aria-labelledby="sw-closing-title"
    >
      <div className="sw-container">
        <header className="sw-head">
          <p className="sw-eyebrow">06 · Cierre</p>
          <h2 className="sw-title" id="sw-closing-title">
            Conclusiones
          </h2>
        </header>

        <div className="sw-closing">
          <p className="sw-closing__block">
            SecureWatch representa la integración de los conocimientos
            adquiridos durante las prácticas, combinando programación,
            administración de sistemas, comunicaciones de red, bases de datos,
            ciberseguridad y desarrollo web.
          </p>
          <p className="sw-closing__block">
            La demostración final permite comprobar el funcionamiento real de la
            infraestructura, la comunicación entre sus componentes y la
            coherencia de los datos visualizados en el dashboard.
          </p>
        </div>
      </div>
    </section>
  )
}
