interface PlaceArtProps {
  readonly categorySlug: string
  readonly className?: string
  readonly seed?: string
}

interface Palette {
  readonly sky: string
  readonly far: string
  readonly mid: string
  readonly near: string
  readonly accent: string
  readonly ink: string
}

const PALETTES: Record<string, Palette> = {
  patrimonio: { sky: '#f1e6cf', far: '#dcc9a6', mid: '#b98a5e', near: '#8a5a3c', accent: '#d6ad54', ink: '#5b3423' },
  naturaleza: { sky: '#e0efe3', far: '#b9d4c1', mid: '#6e9b7c', near: '#3d6548', accent: '#d6ad54', ink: '#254431' },
  mirador: { sky: '#dbeaf5', far: '#aecbe0', mid: '#6f9cbb', near: '#3f6d8c', accent: '#d6ad54', ink: '#24455c' },
  arqueologia: { sky: '#efe5d1', far: '#dccbaa', mid: '#b39a72', near: '#87694a', accent: '#a65336', ink: '#4b3524' },
  geologia: { sky: '#e8e5db', far: '#d2ccbc', mid: '#a89d87', near: '#7c7160', accent: '#cbb68b', ink: '#3f3a2e' },
  valle: { sky: '#e6efd9', far: '#c8dcb0', mid: '#8fb070', near: '#5b8148', accent: '#d6ad54', ink: '#33502a' },
  cultura: { sky: '#f5e3d8', far: '#e8c7b1', mid: '#c98764', near: '#a65336', accent: '#d6ad54', ink: '#5c2d1c' },
  artesania: { sky: '#f4ead2', far: '#e4d3ac', mid: '#cbb68b', near: '#a78e5f', accent: '#a65336', ink: '#57451f' },
  gastronomia: { sky: '#f0e1d4', far: '#dfc4ac', mid: '#b98a68', near: '#87412f', accent: '#d6ad54', ink: '#4e2518' },
  paisaje: { sky: '#e4efd6', far: '#c6dbae', mid: '#94b072', near: '#5d8546', accent: '#d6ad54', ink: '#33502a' },
}

const FALLBACK = PALETTES.paisaje!

function Motif({ slug, palette }: { readonly slug: string; readonly palette: Palette }) {
  const { accent, ink } = palette
  const stroke = ink

  switch (slug) {
    case 'patrimonio':
      return (
        <g transform="translate(108 84)">
          <path d="M0 96 66 24l66 72Z" fill="#f7f3e9" opacity="0.9" />
          <rect x="18" y="66" width="34" height="58" fill="#fbf5e7" stroke={stroke} strokeWidth="2" />
          <path d="M14 66 35 44l21 22Z" fill={accent} stroke={stroke} strokeWidth="2" />
          <rect x="80" y="66" width="34" height="58" fill="#fbf5e7" stroke={stroke} strokeWidth="2" />
          <path d="M76 66 97 44l21 22Z" fill={accent} stroke={stroke} strokeWidth="2" />
          <rect x="52" y="80" width="28" height="44" fill="#fbf5e7" stroke={stroke} strokeWidth="2" />
          <path d="M49 80 66 62l17 18Z" fill={accent} stroke={stroke} strokeWidth="2" />
          <path d="M66 62V48M59 54h14" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <circle cx="35" cy="84" r="5" fill="#79bce2" />
          <circle cx="97" cy="84" r="5" fill="#79bce2" />
          <path d="M59 124v-18a7 7 0 0 1 14 0v18Z" fill={stroke} />
        </g>
      )
    case 'naturaleza':
      return (
        <g transform="translate(196 48)">
          <path d="M34 -8c14 10 16 34 4 48-8 10-8 54 6 68 16 16 2 34-14 24-14-9-18-34-13-56 4-18 2-40-9-56-9-13 12-38 26-28Z" fill="#f7f3e9" opacity="0.85" />
          <path d="M26 32c8 8 8 26 0 38-5 8-5 30 3 44" fill="none" stroke="#bcd6e4" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="38" cy="140" rx="52" ry="14" fill="#7fb1c9" opacity="0.7" />
          <g fill="#254431">
            <path d="M-38 152c0-22 14-38 34-38 0 24-12 38-34 38Z" />
            <path d="M74 152c0-20 12-34 30-34 0 22-10 34-30 34Z" />
            <path d="M-8 160c2-18 12-30 28-30-2 20-10 30-28 30Z" opacity="0.8" />
          </g>
        </g>
      )
    case 'mirador':
      return (
        <g transform="translate(112 74)">
          <path d="M0 132 66 8l66 124Z" fill={palette.near} opacity="0.85" />
          <path d="M53 33 66 8l13 25-13-8Z" fill="#fbf5e7" />
          <path d="M66 8v-10" stroke={stroke} strokeWidth="3" />
          <path d="M66 -2h24l-7 7 7 7H66Z" fill={accent} />
          <g fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round">
            <path d="M10 132h124" />
            <path d="M22 132v-16M110 132v-16" />
            <path d="M16 120h100" />
          </g>
          <circle cx="66" cy="4" r="3" fill={accent} />
        </g>
      )
    case 'arqueologia':
      return (
        <g transform="translate(110 74)">
          <g fill="#e7d6b6" stroke={stroke} strokeWidth="2.5">
            <path d="M8 138V64c0-10 8-18 18-18s18 8 18 18v74Z" />
            <path d="M66 138V40c0-12 10-22 22-22s22 10 22 22v98Z" />
            <path d="M130 138V74c0-9 7-16 16-16s16 7 16 16v64Z" />
          </g>
          <g fill={stroke} opacity="0.6">
            <path d="M22 74h14v4H22zM22 94h14v4H22zM84 52h16v4H84zM84 76h16v4H84zM82 100h16v4H82zM144 86h12v4h-12z" />
          </g>
          <path d="M0 138h184" stroke={stroke} strokeWidth="3" />
          <path d="M14 138c8-8 18-10 28-6M120 138c10-8 22-8 32 0" stroke={accent} strokeWidth="3" fill="none" />
        </g>
      )
    case 'geologia':
      return (
        <g transform="translate(112 72)">
          <g stroke={stroke} strokeWidth="2.5">
            <path d="M8 138V76l22-16 22 16v62Z" fill="#cfc6b1" />
            <path d="M62 138V52l26-14 26 14v86Z" fill="#b8ad96" />
            <path d="M122 138V84l20-12 20 12v54Z" fill="#d8cfbb" />
          </g>
          <g fill="none" stroke={stroke} strokeWidth="2" opacity="0.5">
            <path d="M8 92l44-12M8 110l44-12M62 70l52-14M62 92l52-16M62 114l52-14M122 100l40-10M122 118l40-10" />
          </g>
          <path d="M0 138h182" stroke={stroke} strokeWidth="3" />
          <circle cx="148" cy="54" r="9" fill={accent} opacity="0.8" />
        </g>
      )
    case 'valle':
      return (
        <g transform="translate(34 78)">
          <path d="M0 132c34-26 62-22 92-6 34 18 64 16 96-6 32-22 62-22 96-4" fill="none" stroke="#7fb1c9" strokeWidth="12" strokeLinecap="round" opacity="0.75" />
          <g fill="none" stroke={accent} strokeWidth="3" opacity="0.9">
            <path d="M0 108c56-22 112-18 168 6 50 22 100 18 150-4" />
            <path d="M0 86c58-20 116-16 172 8 48 20 96 18 146-2" />
            <path d="M0 64c60-18 118-12 176 10 46 18 92 16 142-2" />
          </g>
          <g fill="#33502a">
            <circle cx="304" cy="58" r="13" />
            <path d="M300 58h8v46h-8Z" />
            <circle cx="42" cy="44" r="10" />
            <path d="M39 44h6v36h-6Z" />
          </g>
        </g>
      )
    case 'cultura':
      return (
        <g transform="translate(104 60)">
          <path d="M20 0v88M140 0v88" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <path d="M20 0h120v42H20Z" fill={accent} opacity="0.9" />
          <path d="M20 42h120v14H20Z" fill={palette.near} />
          <path d="M40 56l12 20 12-20M80 56l12 20 12-20M120 56l12 20 12-20" stroke={accent} strokeWidth="4" fill="none" />
          <g transform="translate(34 92)">
            <ellipse cx="56" cy="34" rx="46" ry="12" fill="#fbf5e7" />
            <path d="M16 34c0-20 18-36 40-36s40 16 40 36" fill="#e0cfa8" stroke={stroke} strokeWidth="2.5" />
            <path d="M16 34v18c0 8 18 14 40 14s40-6 40-14V34" fill="#cbb68b" stroke={stroke} strokeWidth="2.5" />
            <path d="M24 44c10 6 54 6 64 0" stroke={stroke} strokeWidth="2" fill="none" />
          </g>
        </g>
      )
    case 'artesania':
      return (
        <g transform="translate(104 66)">
          <ellipse cx="108" cy="104" rx="104" ry="30" fill="#cbb68b" stroke={stroke} strokeWidth="3" />
          <path d="M52 104c0-38 24-62 56-62s56 24 56 62" fill="#e4d3ac" stroke={stroke} strokeWidth="3" />
          <path d="M66 104c0-28 18-46 42-46s42 18 42 46" fill="#f4ead2" stroke={stroke} strokeWidth="2" />
          <g stroke={stroke} strokeWidth="2" opacity="0.55" fill="none">
            <path d="M22 104c22-8 46-10 86-8M40 116c26-8 50-8 74-2M76 128c20-4 38-4 58 0" />
            <path d="M74 84c14-8 32-10 52-4M92 68c10-4 22-4 32 0" />
          </g>
          <path d="M86 42c10 8 32 8 42 0" stroke={accent} strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      )
    case 'gastronomia':
      return (
        <g transform="translate(112 70)">
          <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity="0.5">
            <path d="M54 44c-8-10 8-14 0-26M78 40c-8-10 8-14 0-26M102 44c-8-10 8-14 0-26" />
          </g>
          <path d="M18 80c0-12 22-20 72-20s72 8 72 20" fill="#cbb68b" stroke={stroke} strokeWidth="3" />
          <path d="M18 80c0 30 24 52 72 52s72-22 72-52" fill="#a65336" stroke={stroke} strokeWidth="3" />
          <path d="M40 86c12 18 30 26 50 26s38-8 50-26" fill="none" stroke={accent} strokeWidth="4" />
          <path d="M30 150h120" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(126 10) rotate(18)">
            <ellipse cx="0" cy="0" rx="16" ry="24" fill={accent} stroke={stroke} strokeWidth="2.5" />
            <path d="M0-24c0-8 8-12 8-12" stroke={stroke} strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        </g>
      )
    case 'paisaje':
    default:
      return (
        <g transform="translate(112 78)">
          <g stroke={stroke} strokeWidth="2.5">
            <path d="M16 132V92l26-18 26 18v40Z" fill="#fbf5e7" />
            <path d="M14 92 42 70l28 22Z" fill="#a65336" />
            <path d="M42 132v-22a8 8 0 0 1 16 0v22Z" fill={stroke} />
            <rect x="30" y="96" width="10" height="12" fill="#79bce2" />
            <rect x="50" y="96" width="10" height="12" fill="#79bce2" />
          </g>
          <g fill="#33502a">
            <circle cx="128" cy="72" r="26" />
            <circle cx="112" cy="86" r="16" opacity="0.85" />
            <path d="M125 96h7v38h-7Z" />
            <circle cx="166" cy="98" r="14" />
            <path d="M163 108h6v24h-6Z" />
          </g>
          <path d="M0 132h182" stroke={stroke} strokeWidth="3" opacity="0.4" />
        </g>
      )
  }
}

/**
 * Ilustración por categoría: paisaje propio, nunca una fotografía.
 * Decorativa; el texto de la tarjeta ya describe el contenido.
 */
export function PlaceArt({ categorySlug, className, seed = '' }: PlaceArtProps) {
  const palette = PALETTES[categorySlug] ?? FALLBACK
  const hash = Array.from(`${categorySlug}${seed}`).reduce((sum, char) => sum + char.charCodeAt(0), 0)
  const sunX = 296 + (hash % 4) * 16

  return (
    <svg
      className={className}
      viewBox="0 0 420 260"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="420" height="260" fill={palette.sky} />
      <circle cx={sunX} cy="58" r="46" fill={palette.accent} opacity="0.18" />
      <circle cx={sunX} cy="58" r="27" fill={palette.accent} opacity="0.9" />

      <path
        d="M0 150 66 92l40 36 52-48 46 42 54-58 50 50 44-32 48 42 20-8v124H0Z"
        fill={palette.far}
      />
      <path d="M0 178 82 122l52 40 60-46 54 44 56-38 60 42 56-32v168H0Z" fill={palette.mid} />
      <path d="M0 214c62-22 120-20 180-2 66 20 132 18 240-10v58H0Z" fill={palette.near} />

      <Motif slug={categorySlug} palette={palette} />

      <rect x="8" y="8" width="404" height="244" rx="12" fill="none" stroke="#f7f3e9" strokeOpacity="0.4" strokeWidth="1.5" />
    </svg>
  )
}
