/* Iconografía de la página /servidet/.
   Trazos propios, geométricos y de una sola línea: coherentes entre sí,
   escalables y sin depender de setas de terceros ni de logotipos ajenos.
   Todos heredan `currentColor` para adaptarse a cada contexto. */

import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function Icon({ children, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

/* ---------- Funcionalidades ---------- */

export function IconMonitor(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 13a9 9 0 0 1 18 0" />
      <path d="m12 13 4.2-4.6" />
      <circle cx="12" cy="13" r="1.4" fill="currentColor" stroke="none" />
      <path d="M12 4v1.6" />
      <path d="M4.6 7.4 5.8 8.6" />
      <path d="M19.4 7.4 18.2 8.6" />
    </Icon>
  )
}

export function IconAgents(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.5" y="4.5" width="11.5" height="8.5" rx="1.5" />
      <path d="M6 17h4.5" />
      <path d="M8.25 13v4" />
      <rect x="16" y="9" width="5.5" height="10.5" rx="1.5" />
      <path d="M18.2 16.4h1.1" />
    </Icon>
  )
}

export function IconInventory(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.2 7.4 12 3l8.8 4.4v9.2L12 21l-8.8-4.4z" />
      <path d="M3.2 7.4 12 11.8l8.8-4.4" />
      <path d="M12 11.8V21" />
    </Icon>
  )
}

export function IconHeartbeat(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 12.5h3.6l2-5.4 3.6 11 2.4-5.6H21" />
    </Icon>
  )
}

export function IconShieldSearch(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M11 3.2 4.8 5.7v5.6c0 3.9 2.6 7.1 6.2 8.5 3.6-1.4 6.2-4.6 6.2-8.5V5.7z" />
      <path d="M9.4 10.6h3.2" />
      <path d="M11 9v3.2" />
    </Icon>
  )
}

export function IconRiskBars(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 20.5h17" />
      <rect x="4.5" y="12.5" width="4" height="6" rx="1" />
      <rect x="10" y="8" width="4" height="10.5" rx="1" />
      <rect x="15.5" y="4.5" width="4" height="14" rx="1" />
    </Icon>
  )
}

export function IconDatabase(props: IconProps) {
  return (
    <Icon {...props}>
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
      <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
    </Icon>
  )
}

export function IconDashboard(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3.5" width="7.5" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7.5" height="4.5" rx="1.5" />
      <rect x="13.5" y="10.5" width="7.5" height="10" rx="1.5" />
      <rect x="3" y="13" width="7.5" height="7.5" rx="1.5" />
    </Icon>
  )
}

/* ---------- Utilidades ---------- */

export function IconArrowRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Icon>
  )
}

export function IconExternal(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10 5H5v14h14v-5" />
      <path d="M14 4h6v6" />
      <path d="M20 4 11.5 12.5" />
    </Icon>
  )
}

export function IconDownload(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 4v10.5" />
      <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </Icon>
  )
}

export function IconFile(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14 3.5H7.5A2 2 0 0 0 5.5 5.5v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" />
      <path d="M14 3.5V8h4.5" />
      <path d="M8.5 13h7" />
      <path d="M8.5 16.5h4.5" />
    </Icon>
  )
}

export function IconInfo(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11.5v5" />
      <circle cx="12" cy="8" r="0.9" fill="currentColor" stroke="none" />
    </Icon>
  )
}

export function IconPlay(props: IconProps) {
  return (
    <Icon {...props} fill="currentColor" stroke="none">
      <path d="M8.5 5.6v12.8L19 12z" />
    </Icon>
  )
}
