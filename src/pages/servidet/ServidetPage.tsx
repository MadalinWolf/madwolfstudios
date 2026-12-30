import { useEffect } from 'react'
import './servidet.css'
import {
  ArchitectureSection,
  ConclusionsSection,
  DemoSection,
  DocumentationSection,
  FeaturesSection,
  ResultsSection,
} from './sections'

/* =========================================================
   SECUREWATCH — página independiente de entrega
   https://madwolfstudios.com/servidet/
   ---------------------------------------------------------
   Página autónoma: no comparte cabecera, navegación ni pie con
   el resto del sitio, no enlaza desde ninguna otra ruta y se
   publica como noindex, nofollow fuera del sitemap (ver
   src/seo.ts). Su contenido se dirige exclusivamente a quien
   dispone del enlace directo.
   ========================================================= */

const ACADEMIC: { key: string; value: string }[] = [
  { key: 'Alumno', value: 'Madalin Dinu' },
  { key: 'Formación', value: 'Desarrollo de Aplicaciones Multiplataforma (DAM)' },
  { key: 'Centro educativo', value: 'UNIVERSAE' },
  { key: 'Empresa de prácticas', value: 'Servidet Soluciones Avanzadas S.L.' },
  { key: 'Fecha', value: '30 de diciembre de 2026' },
]

export function ServidetPage() {
  /* La página está escrita en español: se declara al documento mientras
     está visible y se restaura el valor anterior al salir de la ruta. */
  useEffect(() => {
    const previous = document.documentElement.lang
    document.documentElement.lang = 'es'
    return () => {
      document.documentElement.lang = previous
    }
  }, [])

  return (
    <div className="sw-page">
      <a className="sw-skip" href="#main">
        Saltar al contenido
      </a>

      {/* ---------- Cabecera ---------- */}
      <header className="sw-topbar">
        <div className="sw-container sw-topbar__inner">
          <span className="sw-brand">
            <span className="sw-wordmark">SERVIDET</span>
            <span className="sw-brand__sub">Soluciones Avanzadas S.L.</span>
          </span>
          <span className="sw-topbar__meta">Proyecto final FCT</span>
        </div>
      </header>

      {/* ---------- Presentación ---------- */}
      <section className="sw-hero" aria-labelledby="sw-title">
        <div className="sw-container sw-hero__inner">
          <div>
            <p className="sw-hero__kicker sw-rise sw-rise--1">
              Presentación y entrega final
            </p>

            <h1 className="sw-hero__title sw-rise sw-rise--2" id="sw-title">
              SECUREWATCH
            </h1>

            <span className="sw-hero__rule sw-rise sw-rise--2" aria-hidden="true" />

            <p className="sw-hero__subtitle sw-rise sw-rise--3">
              Proyecto final FCT — Implantación, administración y demostración
            </p>

            <div className="sw-hero__desc sw-rise sw-rise--4">
              <p>
                SecureWatch es una plataforma de monitorización centralizada,
                inventario de equipos y detección, clasificación y seguimiento
                de vulnerabilidades de seguridad.
              </p>
              <p>
                Desarrollada progresivamente durante 14 tareas de formación
                práctica, integra agentes Windows y Linux, un servidor central
                FastAPI, almacenamiento SQLite y un dashboard web interactivo
                que permite consultar información real sobre los equipos
                registrados y su estado de seguridad.
              </p>
            </div>
          </div>

          <aside className="sw-ficha sw-rise sw-rise--3">
            <h2 className="sw-ficha__title">Ficha académica</h2>
            <dl>
              {ACADEMIC.map((row) => (
                <div className="sw-ficha__row" key={row.key}>
                  <dt className="sw-ficha__key">{row.key}</dt>
                  <dd className="sw-ficha__val">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* ---------- Secciones ---------- */}
      <DemoSection />
      <FeaturesSection />
      <ArchitectureSection />
      <ResultsSection />
      <DocumentationSection />
      <ConclusionsSection />

      {/* ---------- Pie ---------- */}
      <footer className="sw-footer">
        <div className="sw-container sw-footer__inner">
          <div>
            <p className="sw-footer__line">
              Madalin Dinu — Proyecto final FCT 2026
            </p>
            <p className="sw-footer__line">
              Servidet Soluciones Avanzadas S.L. — UNIVERSAE
            </p>
          </div>
          <p className="sw-footer__legal">
            Proyecto desarrollado con fines formativos y de evaluación
            académica.
          </p>
        </div>
      </footer>
    </div>
  )
}
