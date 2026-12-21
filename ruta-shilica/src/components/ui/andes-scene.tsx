/**
 * Ilustración editorial del paisaje andino de Celendín.
 * Es un dibujo propio (no una fotografía), por lo que nunca se presenta
 * como documento de un lugar concreto. Decorativa: se oculta a tecnología
 * de asistencia.
 */
export function AndesScene({ className }: { readonly className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 900 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfe8f5" />
          <stop offset="52%" stopColor="#e9f1ef" />
          <stop offset="100%" stopColor="#f8f1df" />
        </linearGradient>
        <linearGradient id="rs-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7c168" />
          <stop offset="100%" stopColor="#cf9f3f" />
        </linearGradient>
        <linearGradient id="rs-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f6a4c" />
          <stop offset="100%" stopColor="#2c4f38" />
        </linearGradient>
        <linearGradient id="rs-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9c188" />
          <stop offset="100%" stopColor="#c3a768" />
        </linearGradient>
      </defs>

      {/* Cielo */}
      <rect width="900" height="700" fill="url(#rs-sky)" />

      {/* Sol y halo */}
      <circle cx="700" cy="158" r="118" fill="#f4d68b" opacity="0.28" />
      <circle cx="700" cy="158" r="84" fill="#f4d68b" opacity="0.45" />
      <circle cx="700" cy="158" r="58" fill="url(#rs-sun)" />
      <circle cx="700" cy="158" r="58" fill="none" stroke="#f7f3e9" strokeOpacity="0.6" strokeWidth="1.5" />

      {/* Nubes largas */}
      <g fill="#ffffff" opacity="0.72">
        <path d="M60 150c18-26 56-32 78-12 10-16 38-20 54-4 22-6 44 6 46 28H54c-6-5-4-10 6-12Z" />
        <path d="M470 104c14-20 44-24 60-9 8-12 30-14 42-2 17-4 33 5 35 21H466c-5-4-3-8 4-10Z" opacity="0.8" />
        <path d="M300 236c10-14 32-17 44-6 6-8 22-9 30-1 13-3 24 4 25 16H295c-3-3-1-6 5-9Z" opacity="0.6" />
      </g>

      {/* Aves */}
      <g fill="none" stroke="#2f4d63" strokeWidth="2" strokeLinecap="round" opacity="0.55">
        <path d="M248 196c6-7 12-7 18 0" />
        <path d="M276 182c5-6 10-6 15 0" />
        <path d="M352 164c6-7 12-7 18 0" />
      </g>

      {/* Cordillera lejana con nieve */}
      <path
        d="M0 372 112 258l58 54 76-96 92 108 74-74 92 100 102-126 84 96 62-58 76 84 72-62v266H0Z"
        fill="#a9c6d8"
      />
      <path d="M0 372l112-114 58 54 76-96 92 108 74-74 92 100 102-126 84 96 38-35-8 35-30 26-84-96-102 126-92-100-74 74-92-108-76 96-58-54L0 400Z" fill="#f7f3e9" opacity="0.9" />
      <path d="M0 420l138-84 86 44 88-66 94 70 88-52 96 62 96-70 86 58 88-84 72 58v272H0Z" fill="#7fa3b8" />

      {/* Cordillera media */}
      <path
        d="M0 470 146 336l86 66 112-96 86 78 104-68 98 74 92-58 96 66 80-52v254H0Z"
        fill="#5b8399"
      />
      <path d="M0 470l146-134 86 66 112-96 86 78 104-68 98 74 92-58 96 66 80-52v30l-80 52-96-66-92 58-98-74-104 68-86-78-112 96-86-66L0 500Z" fill="#e9eef0" opacity="0.35" />

      {/* Cerro cercano: campiña */}
      <path d="M0 540 132 426l96 74 132-108 102 88 102-58 144 96 112-72 80 42v212H0Z" fill="url(#rs-hill)" />

      {/* Caserío andino */}
      <g transform="translate(150 370)">
        {/* Nave central */}
        <rect x="86" y="78" width="96" height="86" fill="#f4ecda" />
        <path d="M80 80 134 36l54 44Z" fill="#a65336" />
        <path d="M80 80h108" stroke="#7d3a24" strokeWidth="3" />
        {/* Torres */}
        <rect x="46" y="66" width="42" height="98" fill="#f7f3e9" />
        <path d="M42 68 67 34l25 34Z" fill="#a65336" />
        <circle cx="67" cy="94" r="7" fill="#3d6548" />
        <rect x="182" y="66" width="42" height="98" fill="#f7f3e9" />
        <path d="M178 68 203 34l25 34Z" fill="#a65336" />
        <circle cx="203" cy="94" r="7" fill="#3d6548" />
        {/* Cruz */}
        <path d="M133 34v-20M125 22h16" stroke="#513025" strokeWidth="3" strokeLinecap="round" />
        {/* Puerta y ventanas */}
        <path d="M120 164v-34a14 14 0 0 1 28 0v34Z" fill="#513025" />
        <rect x="96" y="96" width="14" height="20" rx="6" fill="#79bce2" />
        <rect x="158" y="96" width="14" height="20" rx="6" fill="#79bce2" />
      </g>

      {/* Laderas y andenes */}
      <path d="M0 556c118-24 236-18 348 8 132 30 258 26 386-8 62-17 112-22 166-16v160H0Z" fill="#356042" />
      <g stroke="#cbb68b" strokeWidth="3" opacity="0.5" fill="none">
        <path d="M0 590c150-26 292-20 438 8 146 28 306 20 462-14" />
        <path d="M0 622c160-24 310-18 462 10 152 28 292 20 438-12" />
        <path d="M0 654c170-22 326-16 480 12 154 28 276 18 420-10" />
      </g>

      {/* Campo dorado en primer plano */}
      <path d="M0 640c168-18 328-8 480 22 136 26 268 24 420-4v42H0Z" fill="url(#rs-field)" />
      <path d="M0 676c174-16 330-6 482 24 134 26 258 26 418 0v0H0Z" fill="#b79655" opacity="0.5" />

      {/* Caminito de toquilla */}
      <path
        d="M262 700c8-64 72-92 66-148-4-38-44-52-42-88 1-24 18-40 38-46"
        fill="none"
        stroke="#f7f3e9"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M262 700c8-64 72-92 66-148-4-38-44-52-42-88 1-24 18-40 38-46"
        fill="none"
        stroke="#cbb68b"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Orilla vegetal */}
      <g fill="#24432f" opacity="0.85">
        <circle cx="46" cy="636" r="16" />
        <circle cx="70" cy="648" r="12" />
        <circle cx="24" cy="654" r="10" />
        <circle cx="846" cy="632" r="18" />
        <circle cx="872" cy="648" r="12" />
        <circle cx="820" cy="652" r="10" />
      </g>

      {/* Marco interior */}
      <rect x="14" y="14" width="872" height="672" rx="18" fill="none" stroke="#f7f3e9" strokeOpacity="0.45" strokeWidth="2" />
    </svg>
  )
}
