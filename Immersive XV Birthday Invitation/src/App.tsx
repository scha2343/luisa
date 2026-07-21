'use client'

import Image from 'next/image'
import { createPortal } from 'react-dom'
import { useState, useEffect, useRef, type CSSProperties, type MouseEvent, type RefObject } from 'react'

// ─── Config ────────────────────────────────────────────────────────────────
// 12 de septiembre de 2026, 19:00 (hora local Colombia)
const EVENT_DATE = new Date(2026, 8, 12, 19, 0, 0)
const MAPS_URL = 'https://maps.app.goo.gl/uVYMgwytHvdZPzsR7'
const WA_NUMBER = '573103778689'
const WA_MSG = encodeURIComponent(
  'Estimados anfitriones,\n\nCon el mayor de los placeres, confirmo mi asistencia a la celebración de los XV años de Luisa Fernanda.\n\nQuedo a la espera de esta noche tan especial.\n\nAtentamente.'
)

// ─── Stable particle positions (generated once) ───────────────────────────
const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id:       i,
  left:     (i * 37.3 + 5) % 100,
  delay:    (i * 1.17) % 9,
  dur:      9 + (i * 0.7) % 8,
  size:     1 + (i * 0.3) % 2.2,
  opacity:  0.25 + (i * 0.05) % 0.55,
}))

// ─── Album entries ─────────────────────────────────────────────────────────
type FrameStyle = 'ornate' | 'polaroid' | 'oval'

const ALBUM = [
  {
    src: '/PRIMERAFOTOBEBE.jpeg',
    year: '2011',
    caption: 'El primer suspiro...',
    label: 'El Comienzo',
    frame: 'ornate' as FrameStyle,
    tilt: -3,
    w: 480,
    h: 560,
  },
  {
    src: '/SEGUNDAFOTO.jpeg',
    year: '2014',
    caption: 'Corona de flores y mirada dulce.',
    label: 'Primeros Años',
    frame: 'polaroid' as FrameStyle,
    tilt: 4,
    w: 480,
    h: 520,
  },
  {
    src: '/TERCERAFOTO.jpeg',
    year: '2018',
    caption: 'Alas de mariposa y magia rosa.',
    label: 'La Infancia',
    frame: 'ornate' as FrameStyle,
    tilt: -2,
    w: 480,
    h: 560,
  },
  {
    src: '/CUARTAFOTO.jpeg',
    year: '2022',
    caption: 'Elegancia en rojo, lista para brillar.',
    label: 'Los Años',
    frame: 'polaroid' as FrameStyle,
    tilt: 3,
    w: 480,
    h: 520,
  },
  {
    src: '/ULTIMAFOTO.png',
    year: '2026',
    caption: 'Hoy, en todo su esplendor.',
    label: 'Quince Años',
    frame: 'oval' as FrameStyle,
    tilt: 0,
    w: 480,
    h: 600,
  },
]

// ─── Hooks ─────────────────────────────────────────────────────────────────
function useReveal(threshold = 0.18) {
  const ref     = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el  = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, vis }
}

function getRemainingTime(now = Date.now()) {
  const diff = EVENT_DATE.getTime() - now
  if (!Number.isFinite(diff) || diff <= 0) {
    return { d: 0, h: 0, m: 0, s: 0 }
  }
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff % 86_400_000) / 3_600_000),
    m: Math.floor((diff % 3_600_000) / 60_000),
    s: Math.floor((diff % 60_000) / 1_000),
  }
}

function useCountdown() {
  const [t, set] = useState(getRemainingTime)

  useEffect(() => {
    set(getRemainingTime())
    const id = window.setInterval(() => {
      set(getRemainingTime())
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  return t
}

// ─── SVG Shared ────────────────────────────────────────────────────────────
const GOLD   = '#B38A2E'
const BRONZE = '#7C5A27'
const NAVY   = '#1D243B'
const IVORY  = '#EFE3C8'
const INK    = '#221B16'

function FloralDivider({ color = GOLD }: { color?: string }) {
  return (
    <svg viewBox="0 0 440 44" width="100%" height="44" preserveAspectRatio="xMidYMid meet">
      <g stroke={color} strokeWidth="0.9" fill="none" opacity="0.8">
        <line x1="0" y1="22" x2="170" y2="22" />
        <line x1="270" y1="22" x2="440" y2="22" />
        <circle cx="220" cy="22" r="7" />
        <circle cx="220" cy="22" r="3.5" fill={color} stroke="none" />
        <circle cx="196" cy="22" r="3.2" />
        <circle cx="244" cy="22" r="3.2" />
        <path d="M177 22 l7-6 l7 6 l-7 6Z" fill={color} />
        <path d="M249 22 l7-6 l7 6 l-7 6Z" fill={color} />
        <path d="M170 22 Q158 14 146 22 Q158 30 170 22" />
        <path d="M270 22 Q282 14 294 22 Q282 30 270 22" />
        <path d="M146 22 Q134 16 122 22" />
        <path d="M294 22 Q306 16 318 22" />
      </g>
    </svg>
  )
}

function FloralBorder({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 800 90"
      width="100%"
      height="90"
      preserveAspectRatio="xMidYMid meet"
      style={{ display: 'block', transform: flip ? 'scaleY(-1)' : undefined }}
    >
      <g fill={GOLD} opacity="0.72">
        {/* Vine */}
        <path d="M0 45 Q80 28 160 45 Q240 62 320 45 Q400 28 440 45"
          fill="none" stroke={GOLD} strokeWidth="1.2" />
        <path d="M440 45 Q480 28 560 45 Q640 62 720 45 Q790 28 800 45"
          fill="none" stroke={GOLD} strokeWidth="1.2" />
        {/* Centre bloom */}
        <circle cx="440" cy="45" r="9" />
        <circle cx="440" cy="45" r="5" fill={IVORY} />
        {[0,45,90,135,180,225,270,315].map((a,i) => {
          const r  = (a * Math.PI) / 180
          const cx = Number((440 + Math.cos(r) * 16).toFixed(4))
          const cy = Number((45 + Math.sin(r) * 16).toFixed(4))
          return <ellipse key={i} cx={cx} cy={cy} rx="5.5" ry="2.8"
            transform={`rotate(${a},${cx},${cy})`} />
        })}
        {/* Side blooms */}
        {[130, 210, 310, 570, 670, 750].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="45" r="5.5" />
            {[0,60,120,180,240,300].map((a, j) => {
              const r  = (a * Math.PI) / 180
              const cx = Number((x + Math.cos(r) * 10).toFixed(4))
              const cy = Number((45 + Math.sin(r) * 10).toFixed(4))
              return <ellipse key={j} cx={cx} cy={cy} rx="4" ry="2"
                transform={`rotate(${a},${cx},${cy})`} />
            })}
          </g>
        ))}
        {/* Leaves */}
        {[70, 170, 250, 390, 500, 630, 720].map((x, i) => (
          <ellipse key={i} cx={x} cy={i % 2 === 0 ? 36 : 54} rx="9" ry="4.5" opacity="0.55" />
        ))}
      </g>
    </svg>
  )
}

function WaxSeal({
  size = 120, initials = 'LF', cracked = false,
  color = NAVY, onClick,
}: {
  size?: number; initials?: string; cracked?: boolean;
  color?: string; onClick?: () => void;
}) {
  return (
    <svg
      viewBox="0 0 120 130"
      width={size}
      height={size * 130 / 120}
      onPointerDown={
        onClick
          ? (e) => {
              e.preventDefault()
              onClick()
            }
          : undefined
      }
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick()
              }
            }
          : undefined
      }
      style={{ cursor: onClick ? 'pointer' : 'default', filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.7))', touchAction: 'manipulation' }}
    >
      <defs>
        <radialGradient id={`sg-${initials}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%"   stopColor="#334070" />
          <stop offset="55%"  stopColor={color} />
          <stop offset="100%" stopColor="#080d18" />
        </radialGradient>
        <radialGradient id={`gg-${initials}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#f0d060" />
          <stop offset="100%" stopColor={GOLD} />
        </radialGradient>
      </defs>
      {/* Wax drips */}
      <ellipse cx="60" cy="112" rx="18" ry="11" fill={color} opacity="0.55" />
      <ellipse cx="52" cy="119" rx="10" ry="7"  fill={color} opacity="0.38" />
      <ellipse cx="70" cy="117" rx="8"  ry="6"  fill={color} opacity="0.30" />
      {/* Body */}
      <circle cx="60" cy="60" r="52" fill={`url(#sg-${initials})`} />
      {/* Rosette teeth — fixed decimals avoid SSR/client float mismatch */}
      {Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2
        const c = Math.cos(a)
        const s = Math.sin(a)
        const r = (n: number) => Number(n.toFixed(4))
        return (
          <line
            key={i}
            x1={r(60 + c * 46)}
            y1={r(60 + s * 46)}
            x2={r(60 + c * 52)}
            y2={r(60 + s * 52)}
            stroke={GOLD}
            strokeWidth="1.1"
          />
        )
      })}
      <circle cx="60" cy="60" r="43" fill="none" stroke={GOLD} strokeWidth="1"   opacity="0.5" />
      <circle cx="60" cy="60" r="38" fill="none" stroke={GOLD} strokeWidth="1.4" opacity="0.85" />
      {/* Monogram */}
      <text x="60" y="68" textAnchor="middle"
        fontFamily="Cormorant Garamond, serif"
        fontSize={initials.length > 2 ? '20' : '24'}
        fontWeight="600"
        fill={`url(#gg-${initials})`}
        letterSpacing="3"
      >
        {initials}
      </text>
      {/* Crack lines */}
      {cracked && (
        <g stroke={IVORY} strokeWidth="1.5" opacity="0.9">
          <line x1="58"  y1="18" x2="42"  y2="58" />
          <line x1="58"  y1="18" x2="78"  y2="52" />
          <line x1="42"  y1="58" x2="28"  y2="82" />
          <line x1="78"  y1="52" x2="94"  y2="78" />
          <line x1="48"  y1="88" x2="72"  y2="105" />
          <line x1="35"  y1="70" x2="20"  y2="85" />
          <line x1="88"  y1="65" x2="102" y2="75" />
        </g>
      )}
    </svg>
  )
}

// ─── Scene 1 ───────────────────────────────────────────────────────────────
type Phase = 'idle' | 'breaking' | 'opening' | 'expanding' | 'done'

function Scene1({
  onComplete,
  onStartMusic,
}: {
  onComplete: () => void
  onStartMusic: () => void
}) {
  const [phase, setPhase] = useState<Phase>('idle')

  const handleSeal = () => {
    if (phase !== 'idle') return
    // Must run in the same user gesture so mobile browsers allow audio.
    onStartMusic()
    setPhase('breaking')
    setTimeout(() => setPhase('opening'),   700)
    setTimeout(() => setPhase('expanding'), 1700)
    setTimeout(() => {
      setPhase('done')
      onComplete()
    }, 3000)
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: '#000',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
      animation: phase === 'expanding' ? 'overlay-fade-out 1.3s 0.2s ease forwards' : undefined,
      pointerEvents: phase === 'done' ? 'none' : 'auto',
    }}>

      {/* Candle ambient glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 55% 65% at 50% 65%, rgba(110,55,10,0.30) 0%, transparent 72%)',
        animation: 'candle-flicker 3.2s ease-in-out infinite',
        pointerEvents: 'none',
      }} />
      {/* Secondary flicker layer */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 30% 40% at 50% 80%, rgba(180,100,20,0.12) 0%, transparent 60%)',
        animation: 'candle-flicker 2.1s 0.7s ease-in-out infinite',
        pointerEvents: 'none',
      }} />

      {/* Floating dust particles */}
      {PARTICLES.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          left: `${p.left}%`,
          bottom: `-${p.size * 2}px`,
          width:  `${p.size}px`,
          height: `${p.size}px`,
          borderRadius: '50%',
          background: `rgba(179,138,46,${p.opacity})`,
          animation: `float-particle ${p.dur}s ${p.delay}s ease-in infinite`,
          pointerEvents: 'none',
        }} />
      ))}

      {/* Envelope + paper */}
      <div style={{
        position: 'relative',
        animation: phase === 'idle' ? 'envelope-appear 1.8s ease forwards' : undefined,
        transform: phase === 'expanding' ? 'scale(2.4)' : undefined,
        transition: phase === 'expanding' ? 'transform 1.3s cubic-bezier(0.4,0,0.2,1)' : undefined,
      }}>
        <EnvelopeVisual phase={phase} onSeal={handleSeal} />
      </div>
    </div>
  )
}

function EnvelopeVisual({ phase, onSeal }: { phase: Phase; onSeal: () => void }) {
  const W = 400
  const H = 280

  return (
    <div style={{ position: 'relative', width: W, height: H, maxWidth: '92vw' }}>
      {/* Paper peeking from inside on opening */}
      {(phase === 'opening' || phase === 'expanding') && (
        <div style={{
          position: 'absolute',
          bottom: 30, left: '50%',
          transform: 'translateX(-50%)',
          width: '78%',
          background: IVORY,
          zIndex: 2,
          animation: 'paper-bloom 1.2s cubic-bezier(0.16,1,0.3,1) forwards',
          boxShadow: '0 -4px 20px rgba(0,0,0,0.6)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: '18px 24px 14px',
          gap: 6,
        }}>
          <FloralDivider color={BRONZE} />
          <p style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 28,
            color: BRONZE,
            margin: '4px 0 0',
            textAlign: 'center',
          }}>Luisa Fernanda</p>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 11,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: BRONZE,
            opacity: 0.7,
          }}>· XV Años ·</p>
        </div>
      )}

      {/* SVG Envelope */}
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}
        style={{ position: 'absolute', inset: 0, maxWidth: '92vw' }}>
        <defs>
          <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#1e2d4a" />
            <stop offset="100%" stopColor="#0d1626" />
          </linearGradient>
          <filter id="envShadow">
            <feDropShadow dx="0" dy="12" stdDeviation="24" floodColor="#000" floodOpacity="0.85" />
          </filter>
          <filter id="envInnerGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Envelope body */}
        <rect x="2" y="68" width={W-4} height={H-70} rx="3"
          fill="url(#envBody)" filter="url(#envShadow)" />

        {/* Interior triangles (fold lines) */}
        <polygon points={`2,${H-2} ${W/2},${H*0.52} ${W-2},${H-2}`} fill="#0e1a2c" />
        <polygon points={`2,68  ${W/2},${H*0.52} 2,${H-2}`}         fill="#182338" />
        <polygon points={`${W-2},68 ${W/2},${H*0.52} ${W-2},${H-2}`} fill="#182338" />

        {/* Fold crease lines */}
        <line x1="2"   y1="68"    x2={W/2} y2={H*0.52} stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
        <line x1={W-2} y1="68"    x2={W/2} y2={H*0.52} stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
        <line x1="2"   y1={H-2}   x2={W/2} y2={H*0.52} stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
        <line x1={W-2} y1={H-2}   x2={W/2} y2={H*0.52} stroke={GOLD} strokeWidth="0.5" opacity="0.35" />

        {/* Outer gold border */}
        <rect x="10" y="74" width={W-20} height={H-82} rx="2"
          fill="none" stroke={GOLD} strokeWidth="0.7" opacity="0.4" />

        {/* Top flap */}
        <g style={{
          transformOrigin: `${W/2}px 68px`,
          transform: (phase === 'opening' || phase === 'expanding')
            ? 'perspective(600px) rotateX(-170deg)'
            : 'perspective(600px) rotateX(0deg)',
          transition: 'transform 1s cubic-bezier(0.4,0,0.2,1)',
        }}>
          <polygon points={`2,68 ${W/2},6 ${W-2},68`} fill="#1D243B" />
          <polygon points={`2,68 ${W/2},6 ${W-2},68`} fill="none" stroke={GOLD} strokeWidth="0.6" opacity="0.45" />
          {/* Flap decoration lines */}
          <line x1={W/2} y1="6" x2={W/2-60} y2="55" stroke={GOLD} strokeWidth="0.5" opacity="0.25" />
          <line x1={W/2} y1="6" x2={W/2+60} y2="55" stroke={GOLD} strokeWidth="0.5" opacity="0.25" />
          <circle cx={W/2} cy="36" r="2.5" fill={GOLD} opacity="0.3" />
        </g>

        {/* Decorative postmark circles */}
        <circle cx="340" cy="220" r="22" fill="none" stroke={GOLD} strokeWidth="0.6" opacity="0.3" />
        <circle cx="340" cy="220" r="16" fill="none" stroke={GOLD} strokeWidth="0.4" opacity="0.2" />
        <text x="340" y="217" textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="6" fill={GOLD} opacity="0.35" letterSpacing="2">1813</text>
        <text x="340" y="224" textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="5" fill={GOLD} opacity="0.3" letterSpacing="1">BOGOTÁ</text>

        {/* Small botanical illustrations */}
        <g opacity="0.25" fill={GOLD}>
          <ellipse cx="60"  cy="200" rx="14" ry="7"  transform="rotate(-30,60,200)" />
          <ellipse cx="50"  cy="192" rx="10" ry="5"  transform="rotate(-50,50,192)" />
          <ellipse cx="72"  cy="190" rx="12" ry="6"  transform="rotate(-15,72,190)" />
          <ellipse cx="360" cy="130" rx="14" ry="7"  transform="rotate(20,360,130)" />
          <ellipse cx="372" cy="122" rx="10" ry="5"  transform="rotate(40,372,122)" />
        </g>
      </svg>

      {/* Wax seal overlay */}
      <div style={{
        position: 'absolute',
        top: '44%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 5,
        animation: phase === 'breaking' ? 'seal-shatter 0.65s ease forwards' : undefined,
      }}>
        <WaxSeal
          size={96}
          initials="LF"
          cracked={phase !== 'idle'}
          onClick={phase === 'idle' ? onSeal : undefined}
        />
      </div>

      {/* Hint text */}
      {phase === 'idle' && (
        <p style={{
          position: 'absolute', bottom: -38, left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'EB Garamond', serif",
          fontSize: 12, letterSpacing: '4px',
          textTransform: 'uppercase',
          color: 'rgba(179,138,46,0.65)',
          whiteSpace: 'nowrap',
          animation: 'candle-flicker 2.4s ease-in-out infinite',
          pointerEvents: 'none',
        }}>
          Rompa el lacre para continuar
        </p>
      )}
    </div>
  )
}

// ─── Scene 2: The Invitation ───────────────────────────────────────────────
function InvitationPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { const id = setTimeout(() => setMounted(true), 80); return () => clearTimeout(id) }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: IVORY,
      position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Burned / aged edges */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
        boxShadow: [
          'inset 0 0  60px rgba(20,8,2,0.55)',
          'inset 0 0 130px rgba(15,5,0,0.35)',
          'inset 0 0 220px rgba(10,3,0,0.18)',
        ].join(', '),
      }} />
      {/* Paper grain */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
      }} />

      <div style={{
        position: 'relative', zIndex: 3,
        width: '100%', maxWidth: 680,
        padding: 'clamp(40px,8vw,80px) clamp(28px,6vw,64px)',
        textAlign: 'center',
        opacity: mounted ? 1 : 0,
        animation: mounted ? 'page-in 1.6s ease forwards' : undefined,
      }}>
        <FloralBorder />

        <div style={{ margin: '28px 0 8px' }}><FloralDivider /></div>

        {/* Masthead */}
        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: 12, letterSpacing: '5px',
          textTransform: 'uppercase',
          color: BRONZE, margin: '24px 0 18px',
        }}>
          — Avisos de la Sociedad · Anno Domini 1813 —
        </p>

        <p style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: 'clamp(32px,5vw,42px)',
          color: GOLD, margin: '0 0 10px', lineHeight: 1.3,
        }}>
          Con inmensa alegría...
        </p>

        <div style={{ padding: '0 16px' }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(17px,2.5vw,22px)',
            color: INK, letterSpacing: '0.5px', lineHeight: 1.8, margin: 0,
          }}>
            La familia
          </p>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(26px,4vw,36px)',
            fontWeight: 700,
            color: INK, letterSpacing: '2px', margin: '4px 0',
          }}>
            Murillo Chaverra
          </p>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(15px,2vw,19px)',
            fontStyle: 'italic', color: BRONZE,
            letterSpacing: '0.5px', lineHeight: 1.9, margin: '10px 0',
          }}>
            tiene el honor de invitarle a celebrar
          </p>
        </div>

        <div style={{ margin: '16px 0' }}><FloralDivider /></div>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(13px,1.8vw,16px)',
          letterSpacing: '4px', textTransform: 'uppercase',
          color: BRONZE, margin: '0 0 6px',
        }}>
          los quince años de
        </p>

        <p style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: 'clamp(54px,10vw,86px)',
          color: GOLD, margin: '0', lineHeight: 1.08,
          textShadow: `0 2px 28px rgba(179,138,46,0.22)`,
          animation: 'gold-pulse 5s ease-in-out infinite',
        }}>
          Luisa Fernanda
        </p>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 13, letterSpacing: '5px',
          textTransform: 'uppercase', color: GOLD,
          margin: '10px 0 20px',
        }}>
          ✦ &nbsp; Murillo Chaverra &nbsp; ✦
        </p>

        <div style={{ margin: '8px 0 24px' }}><FloralDivider /></div>
        <FloralBorder flip />

        {/* Scroll cue */}
        <div style={{ marginTop: 44 }}>
          <p style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 13, letterSpacing: '3px',
            textTransform: 'uppercase', color: BRONZE,
            fontStyle: 'italic',
          }}>
            Continúe descubriendo esta historia...
          </p>
          <div style={{
            margin: '12px auto 0', width: 26, height: 26,
            animation: 'scroll-cue 2.2s ease-in-out infinite',
          }}>
            <svg viewBox="0 0 26 26" fill="none" stroke={GOLD} strokeWidth="1.4" width="26" height="26">
              <line x1="13" y1="4" x2="13" y2="22" />
              <polyline points="6,15 13,22 20,15" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Scene 3: Su Historia ──────────────────────────────────────────────────
function GoldSvgIcon({
  src,
  size = 48,
  opacity = 0.85,
  rotate = 0,
  style,
}: {
  src: string
  size?: number
  opacity?: number
  rotate?: number
  style?: CSSProperties
}) {
  return (
    <span
      aria-hidden
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        opacity,
        transform: `rotate(${rotate}deg)`,
        background: `linear-gradient(145deg, #f0d060 0%, ${GOLD} 45%, ${BRONZE} 100%)`,
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        filter: 'drop-shadow(0 0 8px rgba(179,138,46,0.45))',
        ...style,
      }}
    />
  )
}

function LotusIcon({ size = 40, rotate = 0, opacity = 0.9 }: { size?: number; rotate?: number; opacity?: number }) {
  return (
    <GoldSvgIcon
      src="/flower-lotus-thin-svgrepo-com.svg"
      size={size}
      rotate={rotate}
      opacity={opacity}
    />
  )
}

function OrnamentIcon({ size = 64, rotate = 0, opacity = 0.55 }: { size?: number; rotate?: number; opacity?: number }) {
  return (
    <GoldSvgIcon
      src="/flower-ornament-svgrepo-com.svg"
      size={size}
      rotate={rotate}
      opacity={opacity}
    />
  )
}

const HISTORIA_DECOR: Array<{
  type: 'ornament' | 'lotus'
  top?: string
  bottom?: string
  left?: string
  right?: string
  size: number
  rotate: number
  opacity: number
  delay: string
}> = [
  { type: 'ornament' as const, top: '6%', left: '-2%', size: 110, rotate: -18, opacity: 0.28, delay: '0s' },
  { type: 'lotus' as const, top: '12%', right: '4%', size: 52, rotate: 12, opacity: 0.55, delay: '0.4s' },
  { type: 'ornament' as const, top: '28%', right: '-4%', size: 130, rotate: 22, opacity: 0.22, delay: '0.8s' },
  { type: 'lotus' as const, top: '38%', left: '2%', size: 44, rotate: -8, opacity: 0.5, delay: '1.2s' },
  { type: 'ornament' as const, top: '52%', left: '-6%', size: 120, rotate: -30, opacity: 0.26, delay: '0.2s' },
  { type: 'lotus' as const, top: '62%', right: '1%', size: 58, rotate: 16, opacity: 0.48, delay: '1.6s' },
  { type: 'ornament' as const, top: '74%', right: '-3%', size: 100, rotate: 8, opacity: 0.24, delay: '0.6s' },
  { type: 'lotus' as const, top: '84%', left: '5%', size: 40, rotate: -14, opacity: 0.52, delay: '1s' },
  { type: 'ornament' as const, bottom: '2%', left: '30%', size: 90, rotate: 40, opacity: 0.2, delay: '1.4s' },
]

function HistoriaDecor() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
      {HISTORIA_DECOR.map((d, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: d.top,
            bottom: d.bottom,
            left: d.left,
            right: d.right,
            animation: `lily-float 6s ease-in-out ${d.delay} infinite`,
          }}
        >
          {d.type === 'lotus' ? (
            <LotusIcon size={d.size} rotate={d.rotate} opacity={d.opacity} />
          ) : (
            <OrnamentIcon size={d.size} rotate={d.rotate} opacity={d.opacity} />
          )}
        </div>
      ))}
      {/* Soft spiral vine accents along the sides */}
      <svg
        viewBox="0 0 120 800"
        style={{
          position: 'absolute',
          left: 0,
          top: '8%',
          height: '84%',
          width: 70,
          opacity: 0.35,
        }}
        preserveAspectRatio="xMidYMin meet"
      >
        <defs>
          <linearGradient id="vineGoldL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.1" />
            <stop offset="50%" stopColor={GOLD} stopOpacity="0.85" />
            <stop offset="100%" stopColor={BRONZE} stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M70 0 C20 60 90 120 40 180 C-10 240 80 300 35 360 C-5 420 85 480 40 540 C0 600 90 660 50 720 C30 760 60 800 55 800"
          fill="none"
          stroke="url(#vineGoldL)"
          strokeWidth="1.6"
        />
        <path
          d="M55 40 C90 70 30 100 70 130 C105 160 25 200 65 230"
          fill="none"
          stroke={GOLD}
          strokeWidth="1"
          opacity="0.5"
        />
        {[90, 220, 350, 480, 610].map((y, i) => (
          <g key={i} transform={`translate(${30 + (i % 2) * 20}, ${y})`}>
            <path
              d="M0 0 C12 -8 22 -4 18 8 C14 18 4 14 0 0"
              fill="none"
              stroke={GOLD}
              strokeWidth="1.1"
              opacity="0.7"
            />
            <circle cx="10" cy="-2" r="2" fill={GOLD} opacity="0.65" />
          </g>
        ))}
      </svg>
      <svg
        viewBox="0 0 120 800"
        style={{
          position: 'absolute',
          right: 0,
          top: '8%',
          height: '84%',
          width: 70,
          opacity: 0.35,
          transform: 'scaleX(-1)',
        }}
        preserveAspectRatio="xMidYMin meet"
      >
        <defs>
          <linearGradient id="vineGoldR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.1" />
            <stop offset="50%" stopColor={GOLD} stopOpacity="0.85" />
            <stop offset="100%" stopColor={BRONZE} stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M70 0 C20 60 90 120 40 180 C-10 240 80 300 35 360 C-5 420 85 480 40 540 C0 600 90 660 50 720 C30 760 60 800 55 800"
          fill="none"
          stroke="url(#vineGoldR)"
          strokeWidth="1.6"
        />
        {[120, 280, 420, 560, 700].map((y, i) => (
          <g key={i} transform={`translate(${28 + (i % 2) * 18}, ${y})`}>
            <path
              d="M0 0 C14 -10 24 -2 16 10 C10 18 2 12 0 0"
              fill="none"
              stroke={GOLD}
              strokeWidth="1.1"
              opacity="0.7"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}

function ParchmentLabel({
  year,
  caption,
  rotate = -2,
}: {
  year: string
  caption: string
  rotate?: number
}) {
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div
        style={{
          position: 'absolute',
          top: -18,
          left: -14,
          zIndex: 0,
          animation: 'lily-float 5.5s ease-in-out infinite',
        }}
      >
        <LotusIcon size={26} rotate={-20} opacity={0.65} />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: -16,
          right: -18,
          zIndex: 0,
          animation: 'lily-float 6.5s ease-in-out 0.8s infinite',
        }}
      >
        <OrnamentIcon size={36} rotate={30} opacity={0.4} />
      </div>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 180,
          padding: '10px 12px 12px',
          background: `linear-gradient(160deg, #f4e6c8 0%, #e8d4a8 45%, #dcc28a 100%)`,
          boxShadow: '0 6px 16px rgba(0,0,0,0.4), inset 0 0 14px rgba(90,50,10,0.1)',
          transform: `rotate(${rotate}deg)`,
          clipPath: 'polygon(2% 4%, 97% 0%, 100% 92%, 96% 100%, 3% 98%, 0% 10%)',
        }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 20,
            fontWeight: 700,
            color: BRONZE,
            margin: '0 0 4px',
            letterSpacing: '1px',
            lineHeight: 1,
          }}
        >
          {year}
        </p>
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 12,
            fontStyle: 'italic',
            color: INK,
            margin: 0,
            lineHeight: 1.35,
            opacity: 0.85,
          }}
        >
          {caption}
        </p>
      </div>
    </div>
  )
}

function PhotoLightbox({
  photo,
  onClose,
}: {
  photo: (typeof ALBUM)[number]
  onClose: () => void
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  if (!mounted) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(16px, 4vw, 40px)',
        background: 'rgba(6, 8, 16, 0.88)',
        backdropFilter: 'blur(6px)',
        animation: 'lightbox-in 0.35s ease forwards',
        cursor: 'zoom-out',
      }}
    >
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 18,
          right: 18,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: `1px solid ${GOLD}`,
          background: 'rgba(29,36,59,0.85)',
          color: GOLD,
          fontSize: 22,
          lineHeight: 1,
          cursor: 'pointer',
          zIndex: 2,
        }}
      >
        ×
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          maxWidth: 'min(520px, 94vw)',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          cursor: 'default',
          animation: 'lightbox-frame 0.45s cubic-bezier(0.16,1,0.3,1) forwards',
        }}
      >
        <div
          style={{
            padding: 8,
            background: `linear-gradient(145deg, #e0c060 0%, ${GOLD} 30%, ${BRONZE} 55%, ${GOLD} 78%, #c8a040 100%)`,
            boxShadow: `0 0 0 2px ${INK}, 0 20px 50px rgba(0,0,0,0.65), 0 0 40px rgba(179,138,46,0.25)`,
          }}
        >
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              background: INK,
              maxHeight: 'min(72vh, 640px)',
            }}
          >
            <Image
              src={photo.src}
              alt={photo.caption}
              width={photo.w}
              height={photo.h}
              priority
              style={{
                display: 'block',
                width: '100%',
                height: 'auto',
                maxHeight: 'min(72vh, 640px)',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>

        <div style={{ textAlign: 'center', maxWidth: 420 }}>
          <p
            style={{
              margin: 0,
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 13,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: GOLD,
            }}
          >
            {photo.year} · {photo.label}
          </p>
          <p
            style={{
              margin: '6px 0 0',
              fontFamily: 'Great Vibes, cursive',
              fontSize: 'clamp(22px, 5vw, 30px)',
              color: IVORY,
              lineHeight: 1.2,
            }}
          >
            {photo.caption}
          </p>
        </div>
      </div>
    </div>,
    document.body
  )
}

function StoryFrame({
  photo,
  expandable = false,
  onExpand,
}: {
  photo: (typeof ALBUM)[number]
  expandable?: boolean
  onExpand?: () => void
}) {
  const imgFilter = 'sepia(0.25) contrast(0.95) brightness(0.92) saturate(0.9)'

  const frame = (() => {
  if (photo.frame === 'oval') {
    return (
      <div
        style={{
          position: 'relative',
          width: 'min(150px, 38vw)',
          aspectRatio: '3 / 4',
          padding: 7,
          borderRadius: '50%',
          background: `linear-gradient(145deg, #e0c060 0%, ${GOLD} 35%, ${BRONZE} 70%, #c8a040 100%)`,
          boxShadow: `0 0 0 2px ${INK}, 0 10px 24px rgba(0,0,0,0.55), 0 0 24px rgba(179,138,46,0.2)`,
          animation: 'frame-glow 4.5s ease-in-out infinite',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 3,
            borderRadius: '50%',
            border: `1px solid rgba(29,36,59,0.55)`,
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden' }}>
          <Image
            src={photo.src}
            alt={photo.caption}
            width={photo.w}
            height={photo.h}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: imgFilter }}
          />
        </div>
      </div>
    )
  }

  if (photo.frame === 'polaroid') {
    return (
      <div
        style={{
          position: 'relative',
          width: 'min(140px, 36vw)',
          padding: '8px 8px 30px',
          background: '#f2e8d4',
          boxShadow: '0 8px 22px rgba(0,0,0,0.5)',
          border: '1px solid rgba(124,90,39,0.25)',
        }}
      >
        <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '4 / 5' }}>
          <Image
            src={photo.src}
            alt={photo.caption}
            width={photo.w}
            height={photo.h}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: imgFilter }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 6,
            right: 8,
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: `radial-gradient(circle at 35% 30%, #5a3a18, ${BRONZE} 70%)`,
            boxShadow: '0 2px 5px rgba(0,0,0,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: GOLD,
            fontSize: 8,
          }}
        >
          ✦
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        position: 'relative',
        width: 'min(150px, 38vw)',
        padding: 7,
        background: `linear-gradient(145deg, #e0c060 0%, ${GOLD} 30%, ${BRONZE} 55%, ${GOLD} 78%, #c8a040 100%)`,
        boxShadow: `0 0 0 2px ${INK}, 0 10px 24px rgba(0,0,0,0.6), inset 0 0 10px rgba(0,0,0,0.2)`,
      }}
    >
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: i < 2 ? 3 : undefined,
            bottom: i >= 2 ? 3 : undefined,
            left: i % 2 === 0 ? 3 : undefined,
            right: i % 2 === 1 ? 3 : undefined,
            width: 12,
            height: 12,
            borderTop: i < 2 ? `1.5px solid ${NAVY}` : undefined,
            borderBottom: i >= 2 ? `1.5px solid ${NAVY}` : undefined,
            borderLeft: i % 2 === 0 ? `1.5px solid ${NAVY}` : undefined,
            borderRight: i % 2 === 1 ? `1.5px solid ${NAVY}` : undefined,
          }}
        />
      ))}
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '4 / 5' }}>
        <Image
          src={photo.src}
          alt={photo.caption}
          width={photo.w}
          height={photo.h}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: imgFilter }}
        />
      </div>
    </div>
  )
  })()

  return (
    <div
      role={expandable ? 'button' : undefined}
      tabIndex={expandable ? 0 : undefined}
      aria-label={expandable ? `Ver foto: ${photo.caption}` : undefined}
      onClick={expandable ? onExpand : undefined}
      onKeyDown={
        expandable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onExpand?.()
              }
            }
          : undefined
      }
      style={{
        position: 'relative',
        display: 'inline-block',
        cursor: expandable ? 'zoom-in' : 'default',
        transition: expandable ? 'transform 0.25s ease' : undefined,
      }}
      onMouseEnter={(e) => {
        if (expandable) e.currentTarget.style.transform = 'scale(1.04)'
      }}
      onMouseLeave={(e) => {
        if (expandable) e.currentTarget.style.transform = 'scale(1)'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -20,
          left: -22,
          zIndex: 2,
          animation: 'lily-float 5s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      >
        <LotusIcon size={32} rotate={-15} opacity={0.8} />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: -14,
          right: -24,
          zIndex: 0,
          animation: 'lily-float 6.8s ease-in-out 0.6s infinite',
          pointerEvents: 'none',
        }}
      >
        <OrnamentIcon size={48} rotate={20} opacity={0.42} />
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>{frame}</div>
    </div>
  )
}

function HistoriaMoment({
  photo,
  index,
  onExpand,
}: {
  photo: (typeof ALBUM)[number]
  index: number
  onExpand?: (photo: (typeof ALBUM)[number]) => void
}) {
  const { ref, vis } = useReveal(0.2)
  const fromLeft = index % 2 === 0
  const expandable = index < ALBUM.length - 1
  const handleExpand = expandable && onExpand ? () => onExpand(photo) : undefined

  return (
    <div
      ref={ref}
      className="historia-moment"
      style={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        gap: 'clamp(8px, 2vw, 16px)',
        padding: '18px 0',
      }}
    >
      <div
        className="historia-side"
        style={{
          display: 'flex',
          justifyContent: fromLeft ? 'flex-end' : 'flex-start',
          opacity: vis ? 1 : 0,
          transform: vis
            ? 'translateX(0)'
            : `translateX(${fromLeft ? '-24px' : '24px'})`,
          transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${0.08 + index * 0.04}s`,
        }}
      >
        {fromLeft ? (
          <div style={{ transform: `rotate(${photo.tilt}deg)` }}>
            <StoryFrame photo={photo} expandable={expandable} onExpand={handleExpand} />
          </div>
        ) : (
          <ParchmentLabel year={photo.year} caption={photo.caption} rotate={-3 + (index % 3)} />
        )}
      </div>

      <div
        className="historia-node"
        style={{
          position: 'relative',
          zIndex: 2,
          width: 24,
          height: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: vis ? 1 : 0,
          transform: vis ? 'scale(1)' : 'scale(0.4)',
          transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${0.1 + index * 0.04}s`,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: `radial-gradient(circle at 35% 30%, #f0d060, ${GOLD} 60%, ${BRONZE})`,
            boxShadow: `0 0 0 2px rgba(10,8,6,0.9), 0 0 12px rgba(179,138,46,0.5)`,
            animation: vis ? 'node-pulse 3s ease-in-out infinite' : undefined,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: fromLeft ? -22 : 'auto',
            bottom: fromLeft ? 'auto' : -22,
            left: fromLeft ? -10 : 'auto',
            right: fromLeft ? 'auto' : -10,
            opacity: 0.9,
            animation: vis
              ? `lily-float 5s ease-in-out ${index * 0.4}s infinite`
              : undefined,
          }}
        >
          <LotusIcon size={30} rotate={fromLeft ? -12 : 12} />
        </div>
        <div
          style={{
            position: 'absolute',
            top: fromLeft ? 'auto' : -16,
            bottom: fromLeft ? -16 : 'auto',
            left: fromLeft ? 'auto' : -28,
            right: fromLeft ? -28 : 'auto',
            opacity: 0.45,
            animation: vis
              ? `lily-float 7s ease-in-out ${index * 0.35 + 0.5}s infinite`
              : undefined,
          }}
        >
          <OrnamentIcon size={42} rotate={fromLeft ? 25 : -25} opacity={0.7} />
        </div>
      </div>

      <div
        className="historia-side"
        style={{
          display: 'flex',
          justifyContent: fromLeft ? 'flex-start' : 'flex-end',
          opacity: vis ? 1 : 0,
          transform: vis
            ? 'translateX(0)'
            : `translateX(${fromLeft ? '24px' : '-24px'})`,
          transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${0.14 + index * 0.04}s`,
        }}
      >
        {fromLeft ? (
          <ParchmentLabel year={photo.year} caption={photo.caption} rotate={2 - (index % 3)} />
        ) : (
          <div style={{ transform: `rotate(${photo.tilt}deg)` }}>
            <StoryFrame photo={photo} expandable={expandable} onExpand={handleExpand} />
          </div>
        )}
      </div>
    </div>
  )
}

function HistoriaSection() {
  const { ref: headerRef, vis: headerVis } = useReveal(0.15)
  const { ref: closeRef, vis: closeVis } = useReveal(0.2)
  const vineRef = useRef<HTMLDivElement>(null)
  const [vineProgress, setVineProgress] = useState(0)
  const [openPhoto, setOpenPhoto] = useState<(typeof ALBUM)[number] | null>(null)

  useEffect(() => {
    const onScroll = () => {
      const el = vineRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const view = window.innerHeight
      const total = rect.height
      const seen = Math.min(Math.max(view - rect.top, 0), total + view)
      setVineProgress(Math.min(1, Math.max(0, seen / (total + view * 0.35))))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      style={{
        position: 'relative',
        background: '#0c1224',
        overflow: 'hidden',
        padding: 'clamp(40px, 6vw, 64px) clamp(14px, 3vw, 28px) clamp(48px, 7vw, 72px)',
      }}
    >
      {openPhoto && (
        <PhotoLightbox photo={openPhoto} onClose={() => setOpenPhoto(null)} />
      )}
      {/* Textured navy backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `
            radial-gradient(ellipse 80% 50% at 20% 10%, rgba(179,138,46,0.12) 0%, transparent 55%),
            radial-gradient(ellipse 70% 45% at 85% 70%, rgba(29,36,59,0.9) 0%, transparent 50%),
            linear-gradient(180deg, #0a0e1a 0%, #121a30 40%, #0a1020 100%)
          `,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.07,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <HistoriaDecor />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 720, margin: '0 auto' }}>
        {/* Header */}
        <div
          ref={headerRef}
          style={{
            maxWidth: 380,
            marginBottom: 28,
            opacity: headerVis ? 1 : 0,
            transform: headerVis ? 'translateY(0)' : 'translateY(18px)',
            transition: 'all 1s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <p
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(34px, 6vw, 44px)',
              color: IVORY,
              margin: '0 0 4px',
              lineHeight: 1.05,
              textShadow: '0 0 28px rgba(179,138,46,0.22)',
            }}
          >
            Su historia
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <LotusIcon size={22} opacity={0.7} />
            <svg viewBox="0 0 200 20" width="100" height="12" style={{ opacity: 0.75 }}>
              <path
                d="M4 14 Q50 2 100 12 Q150 22 196 8"
                fill="none"
                stroke={GOLD}
                strokeWidth="1.2"
              />
              <circle cx="100" cy="12" r="2.5" fill={GOLD} />
            </svg>
            <OrnamentIcon size={28} rotate={15} opacity={0.55} />
          </div>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(13px, 1.8vw, 15px)',
              color: 'rgba(239,227,200,0.78)',
              lineHeight: 1.55,
              margin: 0,
              maxWidth: 340,
            }}
          >
            Cada capítulo escrito con amor, valentía y una luz propia.
          </p>
        </div>

        {/* Timeline + vine */}
        <div ref={vineRef} style={{ position: 'relative' }}>
          {/* Growing gold vine */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              width: 2,
              transform: 'translateX(-50%)',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(179,138,46,0.15)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: `${vineProgress * 100}%`,
                background: `linear-gradient(180deg, ${GOLD} 0%, #e0c060 40%, ${BRONZE} 100%)`,
                boxShadow: '0 0 12px rgba(179,138,46,0.45)',
                transition: 'height 0.15s linear',
              }}
            />
            {/* Decorative vine curls */}
            <svg
              viewBox="0 0 80 100"
              preserveAspectRatio="none"
              style={{
                position: 'absolute',
                inset: 0,
                width: 80,
                left: '50%',
                marginLeft: -40,
                height: '100%',
                opacity: 0.35,
                overflow: 'visible',
              }}
            >
              <path
                d="M40 0 Q55 8 48 16 Q32 24 40 32 Q55 40 40 48 Q25 56 40 64 Q58 72 40 80 Q28 88 40 100"
                fill="none"
                stroke={GOLD}
                strokeWidth="1.4"
                strokeDasharray="320"
                strokeDashoffset={320 * (1 - vineProgress)}
                style={{ transition: 'stroke-dashoffset 0.15s linear' }}
              />
            </svg>
          </div>

          {ALBUM.map((photo, i) => (
            <HistoriaMoment
              key={photo.src}
              photo={photo}
              index={i}
              onExpand={setOpenPhoto}
            />
          ))}
        </div>

        {/* Closing parchment */}
        <div
          ref={closeRef}
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: 20,
            opacity: closeVis ? 1 : 0,
            transform: closeVis ? 'translateY(0) rotate(0)' : 'translateY(18px) rotate(2deg)',
            transition: 'all 1s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: 240,
              padding: '16px 18px 22px',
              background: `linear-gradient(165deg, #f3e5c4 0%, #e6d2a4 50%, #d4bc84 100%)`,
              boxShadow: '0 8px 22px rgba(0,0,0,0.45), inset 0 0 16px rgba(90,50,10,0.1)',
              clipPath: 'polygon(1% 3%, 98% 0%, 100% 94%, 97% 100%, 2% 98%, 0% 8%)',
              transform: 'rotate(-1.5deg)',
            }}
          >
            <p
              style={{
                fontFamily: "'EB Garamond', serif",
                fontStyle: 'italic',
                fontSize: 14,
                color: INK,
                margin: '0 36px 0 0',
                lineHeight: 1.4,
              }}
            >
              Un nuevo capítulo está por comenzar...
            </p>
            <div
              style={{
                position: 'absolute',
                bottom: -6,
                right: 12,
                animation: closeVis ? 'seal-bob 3.5s ease-in-out infinite' : undefined,
              }}
            >
              <WaxSeal size={48} initials="LF" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: stack centered */}
      <style>{`
        @media (max-width: 700px) {
          .historia-moment {
            grid-template-columns: 1fr !important;
            justify-items: center !important;
            gap: 10px !important;
            padding: 16px 0 !important;
          }
          .historia-moment .historia-side {
            justify-content: center !important;
            width: 100%;
          }
          .historia-moment .historia-node {
            order: -1;
          }
        }
      `}</style>
    </section>
  )
}

// ─── Scene 4: Event Details ────────────────────────────────────────────────
const DETAILS = [
  { icon: '✦', label: 'Fecha',     value: 'Sábado 12 de Septiembre', sub: 'Anno Domini MMXXVI' },
  { icon: '◈', label: 'Hora',      value: '7:00 de la noche',        sub: 'Recogida en Parque San Antonio' },
  { icon: '⬡', label: 'Lugar',     value: 'Parque San Antonio',      sub: 'Punto de encuentro y recogida' },
  { icon: '❦', label: 'Sus Padres',value: 'Luis & Cindy',             sub: 'Murillo · Chaverra' },
  { icon: '❧', label: 'Obsequio',  value: 'Lluvia de Sobres',         sub: 'Una carta con buenos deseos', special: 'obsequio' as const },
]

const ENVELOPE_RAIN = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: 6 + (i * 7.1) % 88,
  delay: (i * 0.35) % 4.2,
  dur: 3.2 + (i % 5) * 0.45,
  size: 18 + (i % 4) * 5,
  rotate: -18 + (i % 7) * 6,
}))

function EnvelopeRain({ active }: { active: boolean }) {
  if (!active) return null
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {ENVELOPE_RAIN.map((e) => (
        <span
          key={e.id}
          className="envelope-fall"
          style={{
            position: 'absolute',
            left: `${e.left}%`,
            top: '-12%',
            width: e.size,
            height: e.size * 0.75,
            animationDuration: `${e.dur}s`,
            animationDelay: `${e.delay}s`,
            transform: `rotate(${e.rotate}deg)`,
            opacity: 0.55,
            background: `linear-gradient(145deg, ${GOLD} 0%, ${BRONZE} 100%)`,
            WebkitMaskImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 18'%3E%3Cpath fill='%23000' d='M2 3h20v14H2z'/%3E%3Cpath fill='%23000' d='M2 3l10 7L22 3'/%3E%3C/svg%3E\")",
            maskImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 18'%3E%3Cpath fill='%23000' d='M2 3h20v14H2z'/%3E%3Cpath fill='%23000' d='M2 3l10 7L22 3'/%3E%3C/svg%3E\")",
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
          }}
        />
      ))}
    </div>
  )
}

function DetailsPage() {
  const { ref, vis } = useReveal(0.1)
  const { ref: giftRef, vis: giftVis } = useReveal(0.35)

  return (
    <div style={{
      background: '#0a1020',
      padding: 'clamp(60px,10vw,100px) clamp(24px,5vw,48px)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 90% 50% at 50% 0%, rgba(29,36,59,0.9) 0%, transparent 55%)',
      }} />

      <div ref={ref} style={{ position: 'relative', zIndex: 1, maxWidth: 960, margin: '0 auto' }}>
        <div style={{
          textAlign: 'center', marginBottom: 52,
          opacity: vis ? 1 : 0, transition: 'opacity 1.4s ease',
        }}>
          <p style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 11, letterSpacing: '6px',
            textTransform: 'uppercase', color: GOLD, opacity: 0.65, marginBottom: 14,
          }}>Los Detalles del Gran Evento</p>
          <p style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(38px,6vw,54px)',
            color: IVORY, margin: '0 0 24px',
          }}>
            La Celebración
          </p>
          <FloralDivider color={GOLD} />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          borderTop: `1px solid rgba(179,138,46,0.15)`,
          borderLeft: `1px solid rgba(179,138,46,0.15)`,
        }}>
          {DETAILS.map((d, i) => {
            const isGift = 'special' in d && d.special === 'obsequio'
            return (
              <div
                key={i}
                ref={isGift ? giftRef : undefined}
                style={{
                  padding: '36px 28px',
                  borderBottom: `1px solid rgba(179,138,46,0.15)`,
                  borderRight:  `1px solid rgba(179,138,46,0.15)`,
                  background: isGift ? 'rgba(179,138,46,0.06)' : 'rgba(255,255,255,0.018)',
                  position: 'relative',
                  overflow: 'hidden',
                  opacity: vis ? 1 : 0,
                  transform: vis ? 'translateY(0)' : 'translateY(28px)',
                  transition: `all 0.9s ease ${i * 0.12}s`,
                }}
              >
                {isGift && <EnvelopeRain active={giftVis} />}
                <div style={{
                  position: 'absolute', top: 10, left: 10,
                  width: 14, height: 14,
                  borderTop: `1px solid rgba(179,138,46,0.4)`,
                  borderLeft: `1px solid rgba(179,138,46,0.4)`,
                  zIndex: 1,
                }} />
                <div style={{
                  position: 'absolute', bottom: 10, right: 10,
                  width: 14, height: 14,
                  borderBottom: `1px solid rgba(179,138,46,0.4)`,
                  borderRight:  `1px solid rgba(179,138,46,0.4)`,
                  zIndex: 1,
                }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <p style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: 10, letterSpacing: '5px',
                    textTransform: 'uppercase',
                    color: `rgba(179,138,46,0.55)`, margin: '0 0 10px',
                  }}>
                    {d.icon}  {d.label}
                  </p>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(18px,2.5vw,24px)',
                    fontWeight: 600, color: IVORY,
                    margin: '0 0 6px', lineHeight: 1.3,
                  }}>
                    {d.value}
                  </p>
                  <p style={{
                    fontFamily: "'EB Garamond', serif",
                    fontStyle: 'italic', fontSize: 14,
                    color: 'rgba(239,227,200,0.45)', margin: 0,
                  }}>
                    {d.sub}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ marginTop: 52, textAlign: 'center' }}>
          <FloralDivider color={GOLD} />
        </div>
      </div>
    </div>
  )
}

// ─── Dress Code ────────────────────────────────────────────────────────────
const LAVENDER = '#A78BFA'

type DressColor = { name: string; hex: string }

const DAMAS_COLORS: DressColor[] = [
  { name: 'Azul Medianoche', hex: '#0F172A' },
  { name: 'Azul Real', hex: '#1E2A44' },
  { name: 'Lavanda', hex: '#A78BFA' },
]

const CABALLEROS_COLORS: DressColor[] = [
  { name: 'Azul Marino', hex: '#1E2A44' },
  { name: 'Negro Formal', hex: '#111827' },
  { name: 'Medianoche', hex: '#1A1A2E' },
]

type GlitterBurst = {
  id: number
  x: number
  y: number
  color: string
}

function GlitterExplosion({ burst }: { burst: GlitterBurst }) {
  const sparks = Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * Math.PI * 2
    const dist = 36 + (i % 5) * 18
    return {
      id: i,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist - 8,
      size: 3 + (i % 4),
      delay: (i % 5) * 0.025,
      soft: i % 2 === 0,
    }
  })

  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        left: burst.x,
        top: burst.y,
        width: 0,
        height: 0,
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      {/* Soft glow flash */}
      <span
        className="glitter-flash"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 70,
          height: 70,
          marginLeft: -35,
          marginTop: -35,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${burst.color}cc 0%, transparent 70%)`,
        }}
      />
      {sparks.map((s) => (
        <span
          key={s.id}
          className="glitter-spark"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: s.size,
            height: s.size,
            marginLeft: -s.size / 2,
            marginTop: -s.size / 2,
            borderRadius: s.soft ? '50%' : '1px',
            background: s.soft ? IVORY : burst.color,
            boxShadow: `0 0 8px ${burst.color}, 0 0 2px ${IVORY}`,
            animationDelay: `${s.delay}s`,
            // CSS custom props for burst direction
            ...({
              '--gx': `${s.dx}px`,
              '--gy': `${s.dy}px`,
            } as CSSProperties),
          }}
        />
      ))}
    </div>
  )
}

function DressColorSwatch({
  color,
  accent,
  onPick,
}: {
  color: DressColor
  accent: string
  onPick: (e: MouseEvent<HTMLButtonElement>, color: DressColor) => void
}) {
  const [lit, setLit] = useState(false)

  return (
    <button
      type="button"
      onClick={(e) => {
        setLit(true)
        onPick(e, color)
        window.setTimeout(() => setLit(false), 700)
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        padding: '8px 4px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        color: 'inherit',
      }}
    >
      <span
        style={{
          width: 36,
          height: 36,
          flexShrink: 0,
          background: color.hex,
          border: `1px solid ${accent}`,
          boxShadow: lit
            ? `0 0 0 2px ${accent}, 0 0 22px ${accent}, 0 0 40px ${GOLD}`
            : `inset 0 0 0 1px rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.35)`,
          transform: lit ? 'scale(1.12)' : 'scale(1)',
          transition: 'box-shadow 0.25s ease, transform 0.25s ease',
        }}
      />
      <span
        style={{
          display: 'block',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 15,
          color: lit ? accent : IVORY,
          lineHeight: 1.2,
          transition: 'color 0.25s ease',
        }}
      >
        {color.name}
      </span>
    </button>
  )
}

function DressCodeCard({
  title,
  accent,
  iconSrc,
  colors,
  onPick,
}: {
  title: string
  accent: string
  iconSrc: string
  colors: DressColor[]
  onPick: (e: MouseEvent<HTMLButtonElement>, color: DressColor) => void
}) {
  return (
    <div
      style={{
        border: `1px solid ${accent}55`,
        background: 'rgba(8,12,24,0.55)',
        padding: '28px 22px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 8,
          border: `1px solid ${accent}22`,
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', textAlign: 'center' }}>
        <GoldSvgIcon
          src={iconSrc}
          size={72}
          opacity={0.9}
          style={{
            margin: '0 auto 14px',
            background: `linear-gradient(145deg, ${accent} 0%, ${GOLD} 100%)`,
          }}
        />
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 12,
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: accent,
            margin: '0 0 18px',
          }}
        >
          {title}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {colors.map((c) => (
            <DressColorSwatch key={c.hex} color={c} accent={accent} onPick={onPick} />
          ))}
        </div>
      </div>
    </div>
  )
}

function DressCodePage() {
  const { ref, vis } = useReveal(0.15)
  const [bursts, setBursts] = useState<GlitterBurst[]>([])
  const burstId = useRef(0)

  const handlePick = (e: MouseEvent<HTMLButtonElement>, color: DressColor) => {
    const id = ++burstId.current
    const sparkle =
      color.hex === '#A78BFA' ? LAVENDER : GOLD
    setBursts((prev) => [
      ...prev,
      { id, x: e.clientX, y: e.clientY, color: sparkle },
    ])
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id))
    }, 1000)
  }

  return (
    <section
      style={{
        position: 'relative',
        background: '#080e1c',
        padding: 'clamp(48px, 8vw, 80px) clamp(18px, 4vw, 40px)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(167,139,250,0.08) 0%, transparent 55%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(179,138,46,0.1) 0%, transparent 50%)',
        }}
      />

      {bursts.map((b) => (
        <GlitterExplosion key={b.id} burst={b} />
      ))}

      <div
        ref={ref}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 820,
          margin: '0 auto',
          opacity: vis ? 1 : 0,
          transform: vis ? 'translateY(0)' : 'translateY(24px)',
          transition: 'all 1.1s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <p
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(36px, 6vw, 48px)',
              color: GOLD,
              margin: '0 0 10px',
            }}
          >
            Código de vestir
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              marginBottom: 14,
            }}
          >
            <span style={{ width: 48, height: 1, background: `${GOLD}66` }} />
            <span style={{ color: GOLD, fontSize: 12 }}>✦</span>
            <span style={{ width: 48, height: 1, background: `${GOLD}66` }} />
          </div>
          <p
            style={{
              fontFamily: "'EB Garamond', serif",
              fontStyle: 'italic',
              fontSize: 14,
              color: 'rgba(239,227,200,0.65)',
              margin: '0 auto',
              maxWidth: 420,
              lineHeight: 1.55,
            }}
          >
            Tonos elegantes y sobrios. No se admiten vestidos ni colores brillantes.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 20,
          }}
        >
          <DressCodeCard
            title="Damas"
            accent={LAVENDER}
            iconSrc="/girl-with-butterflies-svgrepo-com.svg"
            colors={DAMAS_COLORS}
            onPick={handlePick}
          />
          <DressCodeCard
            title="Caballeros"
            accent={GOLD}
            iconSrc="/boy-svgrepo-com.svg"
            colors={CABALLEROS_COLORS}
            onPick={handlePick}
          />
        </div>

        <p
          style={{
            textAlign: 'center',
            marginTop: 22,
            fontFamily: "'EB Garamond', serif",
            fontSize: 12,
            letterSpacing: '1px',
            color: 'rgba(239,227,200,0.4)',
          }}
        >
          Toque un color para verlo brillar
        </p>
      </div>
    </section>
  )
}

// ─── Scene 5: Grandfather Clock Countdown ─────────────────────────────────
function CountdownPage() {
  const { ref, vis } = useReveal(0.18)
  const t = useCountdown()

  const units = [
    { v: t.d, l: 'Días' },
    { v: t.h, l: 'Horas' },
    { v: t.m, l: 'Minutos' },
    { v: t.s, l: 'Segundos' },
  ]

  return (
    <div
      style={{
        background: '#05070e',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(56px, 8vw, 90px) clamp(20px, 4vw, 40px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `
            radial-gradient(ellipse 55% 45% at 50% 38%, rgba(179,138,46,0.18) 0%, transparent 62%),
            radial-gradient(ellipse 80% 60% at 50% 100%, rgba(20,10,2,0.85) 0%, transparent 55%),
            linear-gradient(180deg, #03050a 0%, #0a1020 50%, #05070e 100%)
          `,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          boxShadow: 'inset 0 0 120px rgba(0,0,0,0.75)',
        }}
      />

      <div
        ref={ref}
        style={{
          position: 'relative',
          zIndex: 1,
          opacity: vis ? 1 : 0,
          transition: 'opacity 1.5s ease',
          textAlign: 'center',
          width: '100%',
          maxWidth: 560,
        }}
      >
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 11,
            letterSpacing: '6px',
            textTransform: 'uppercase',
            color: GOLD,
            opacity: 0.7,
            marginBottom: 8,
          }}
        >
          El Tiempo que Queda
        </p>
        <p
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(36px, 6vw, 48px)',
            color: IVORY,
            margin: '0 0 28px',
          }}
        >
          La Cuenta Regresiva
        </p>

        <div
          className="pocket-watch-stage"
          style={{
            position: 'relative',
            display: 'inline-block',
            width: 'min(320px, 78vw)',
            marginBottom: 36,
          }}
        >
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: '8% 6% 4%',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(240,208,96,0.35) 0%, rgba(179,138,46,0.12) 45%, transparent 70%)',
              filter: 'blur(18px)',
              animation: 'watch-halo 4.5s ease-in-out infinite',
              zIndex: 0,
            }}
          />
          <div
            aria-hidden
            style={{
              position: 'absolute',
              left: '18%',
              right: '18%',
              bottom: '2%',
              height: '10%',
              borderRadius: '50%',
              background:
                'radial-gradient(ellipse, rgba(0,0,0,0.75) 0%, transparent 70%)',
              filter: 'blur(8px)',
              zIndex: 0,
            }}
          />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Image
              src="/pocket-watch.png"
              alt="Reloj de bolsillo antiguo"
              width={640}
              height={640}
              priority
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                filter:
                  'drop-shadow(0 18px 28px rgba(0,0,0,0.75)) drop-shadow(0 0 24px rgba(179,138,46,0.28))',
              }}
            />
            <div
              aria-hidden
              className="watch-glint"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'linear-gradient(115deg, transparent 35%, rgba(255,245,210,0.22) 48%, rgba(255,255,255,0.35) 50%, rgba(255,245,210,0.18) 52%, transparent 65%)',
                mixBlendMode: 'soft-light',
                WebkitMaskImage:
                  'radial-gradient(circle at 50% 52%, black 0%, black 42%, transparent 58%)',
                maskImage:
                  'radial-gradient(circle at 50% 52%, black 0%, black 42%, transparent 58%)',
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 10,
            maxWidth: 480,
            margin: '0 auto',
          }}
        >
          {units.map((item, i) => (
            <div
              key={item.l}
              style={{
                position: 'relative',
                padding: '16px 6px 14px',
                background:
                  'linear-gradient(165deg, #2a1c0c 0%, #1a1108 40%, #0e0a05 100%)',
                border: '1px solid rgba(179,138,46,0.45)',
                boxShadow:
                  '0 8px 20px rgba(0,0,0,0.55), inset 0 1px 0 rgba(240,208,96,0.18), inset 0 -2px 8px rgba(0,0,0,0.45)',
                opacity: vis ? 1 : 0,
                transform: vis ? 'translateY(0)' : 'translateY(16px)',
                transition: `all 0.8s ease ${0.15 + i * 0.08}s`,
              }}
            >
              {[0, 1, 2, 3].map((c) => (
                <span
                  key={c}
                  style={{
                    position: 'absolute',
                    width: 8,
                    height: 8,
                    top: c < 2 ? 4 : undefined,
                    bottom: c >= 2 ? 4 : undefined,
                    left: c % 2 === 0 ? 4 : undefined,
                    right: c % 2 === 1 ? 4 : undefined,
                    borderTop: c < 2 ? `1px solid ${GOLD}` : undefined,
                    borderBottom: c >= 2 ? `1px solid ${GOLD}` : undefined,
                    borderLeft: c % 2 === 0 ? `1px solid ${GOLD}` : undefined,
                    borderRight: c % 2 === 1 ? `1px solid ${GOLD}` : undefined,
                    opacity: 0.55,
                  }}
                />
              ))}
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(28px, 5.5vw, 40px)',
                  fontWeight: 600,
                  color: IVORY,
                  lineHeight: 1,
                  letterSpacing: '1px',
                  textShadow: '0 0 18px rgba(179,138,46,0.35)',
                }}
              >
                {String(item.v).padStart(2, '0')}
              </div>
              <div
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: 9,
                  letterSpacing: '2.5px',
                  textTransform: 'uppercase',
                  color: GOLD,
                  marginTop: 8,
                  opacity: 0.8,
                }}
              >
                {item.l}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 28, textAlign: 'center', opacity: 0.55 }}>
          <FloralDivider color={GOLD} />
        </div>
      </div>
    </div>
  )
}

// ─── Scene 6: Antique Map ──────────────────────────────────────────────────
function MapPage() {
  const { ref, vis } = useReveal(0.12)

  return (
    <div
      style={{
        background: '#05070e',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(56px, 8vw, 90px) clamp(18px, 4vw, 40px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `
            radial-gradient(ellipse 70% 50% at 50% 42%, rgba(179,138,46,0.14) 0%, transparent 60%),
            radial-gradient(ellipse 90% 55% at 50% 100%, rgba(20,10,2,0.9) 0%, transparent 50%),
            linear-gradient(180deg, #03050a 0%, #0c1220 55%, #05070e 100%)
          `,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          boxShadow: 'inset 0 0 120px rgba(0,0,0,0.8)',
        }}
      />

      <div
        ref={ref}
        style={{
          position: 'relative',
          zIndex: 1,
          opacity: vis ? 1 : 0,
          transition: 'opacity 1.5s ease',
          textAlign: 'center',
          maxWidth: 760,
          width: '100%',
        }}
      >
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 11,
            letterSpacing: '6px',
            textTransform: 'uppercase',
            color: GOLD,
            opacity: 0.7,
            marginBottom: 8,
          }}
        >
          El Lugar de Reunión
        </p>
        <p
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(36px, 6vw, 48px)',
            color: IVORY,
            margin: '0 0 28px',
          }}
        >
          La Ubicación
        </p>

        <div
          className="antique-map-stage"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 680,
            margin: '0 auto 28px',
          }}
        >
          {/* Warm parchment glow */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: '6% 4% 8%',
              background:
                'radial-gradient(ellipse at center, rgba(214,180,110,0.28) 0%, rgba(179,138,46,0.1) 45%, transparent 72%)',
              filter: 'blur(22px)',
              animation: 'map-glow 5s ease-in-out infinite',
              zIndex: 0,
            }}
          />
          {/* Soft ground shadow */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              left: '10%',
              right: '10%',
              bottom: '0%',
              height: '12%',
              borderRadius: '50%',
              background:
                'radial-gradient(ellipse, rgba(0,0,0,0.7) 0%, transparent 70%)',
              filter: 'blur(10px)',
              zIndex: 0,
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <Image
              src="/antique-map.png"
              alt="Mapa antiguo del lugar de celebración"
              width={1200}
              height={800}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                filter:
                  'drop-shadow(0 22px 36px rgba(0,0,0,0.75)) drop-shadow(0 0 28px rgba(179,138,46,0.22))',
              }}
            />
            {/* Subtle candle glint over parchment */}
            <div
              aria-hidden
              className="map-glint"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'linear-gradient(105deg, transparent 30%, rgba(255,236,190,0.12) 46%, rgba(255,255,255,0.2) 50%, rgba(255,236,190,0.1) 54%, transparent 70%)',
                mixBlendMode: 'soft-light',
                WebkitMaskImage:
                  'radial-gradient(ellipse at 50% 50%, black 20%, black 55%, transparent 78%)',
                maskImage:
                  'radial-gradient(ellipse at 50% 50%, black 20%, black 55%, transparent 78%)',
              }}
            />
          </div>
        </div>

        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(18px, 3vw, 24px)',
            color: IVORY,
            margin: '0 0 4px',
          }}
        >
          Parque San Antonio
        </p>
        <p
          style={{
            fontFamily: "'EB Garamond', serif",
            fontStyle: 'italic',
            fontSize: 15,
            color: 'rgba(239,227,200,0.55)',
            marginBottom: 28,
          }}
        >
          Recogida · 12 de septiembre · 7:00 p.m.
        </p>

        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '11px 40px',
            background: `linear-gradient(180deg, #cc9e3e 0%, ${GOLD} 42%, ${BRONZE} 100%)`,
            color: NAVY,
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '5px',
            textTransform: 'uppercase',
            textDecoration: 'none',
            border: `1px solid ${BRONZE}`,
            boxShadow:
              '0 3px 0 #3d2208, 0 6px 16px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.22)',
            cursor: 'pointer',
          }}
        >
          Ver Ubicación
        </a>
      </div>
    </div>
  )
}

// ─── Scene 7: Final Note & RSVP ────────────────────────────────────────────
function RSVPPage() {
  const { ref, vis } = useReveal(0.12)
  const [sealState, setSeal] = useState<'intact' | 'breaking' | 'broken'>('intact')

  const handleSeal = () => {
    if (sealState !== 'intact') return
    setSeal('breaking')
    setTimeout(() => {
      setSeal('broken')
      window.open(`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`, '_blank')
    }, 850)
  }

  return (
    <div style={{
      background: IVORY,
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: 'clamp(60px,8vw,100px) clamp(28px,6vw,60px)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Burned edges */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        boxShadow: [
          'inset 0 0  70px rgba(18,6,1,0.6)',
          'inset 0 0 150px rgba(12,4,0,0.35)',
        ].join(', '),
      }} />
      {/* Paper grain */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
      }} />

      <div ref={ref} style={{
        position: 'relative', zIndex: 1,
        opacity: vis ? 1 : 0, transition: 'opacity 1.5s ease',
        textAlign: 'center', maxWidth: 620,
      }}>
        <FloralBorder />

        <div style={{ margin: '28px 0 10px' }}><FloralDivider /></div>

        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: 11, letterSpacing: '5px',
          textTransform: 'uppercase', color: BRONZE,
          margin: '20px 0 22px',
        }}>
          — Noticias de la Sociedad —
        </p>

        {/* The note */}
        <div style={{
          padding: '24px 20px',
          borderTop: `1px solid rgba(124,90,39,0.3)`,
          borderBottom: `1px solid rgba(124,90,39,0.3)`,
          margin: '0 0 24px',
        }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(16px,2.2vw,20px)',
            color: INK, lineHeight: 1.95, margin: '0 0 16px',
          }}>
            &ldquo;Estimado lector, no hay mayor alegría en la Sociedad
            que compartir los momentos más preciados de la vida. Luisa Fernanda
            ha llegado al umbral de la gracia y la elegancia, y su familia
            lo celebra con el corazón abierto y la esperanza de su grata presencia.&rdquo;
          </p>
          <p style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(22px,3.5vw,28px)',
            color: GOLD, margin: 0,
          }}>
            — La Sociedad
          </p>
        </div>

        <div style={{ marginBottom: 24 }}><FloralDivider /></div>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(17px,2.5vw,22px)',
          color: INK, letterSpacing: '0.3px',
          margin: '0 0 6px', lineHeight: 1.6,
        }}>
          La Sociedad agradecerá su pronta respuesta.
        </p>
        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontStyle: 'italic', fontSize: 13,
          letterSpacing: '2px', color: BRONZE, marginBottom: 44,
        }}>
          Rompa el lacre para confirmar su asistencia
        </p>

        {/* RSVP Wax Seal */}
        <div
          onClick={handleSeal}
          style={{
            display: 'inline-block',
            animation: sealState === 'breaking' ? 'wax-break 0.85s ease forwards' : undefined,
            cursor: sealState === 'intact' ? 'pointer' : 'default',
            transition: sealState === 'intact' ? 'transform 0.25s ease' : undefined,
          }}
        >
          <WaxSeal
            size={150}
            initials="RSVP"
            cracked={sealState !== 'intact'}
          />
        </div>

        {sealState === 'broken' && (
          <p style={{
            marginTop: 28,
            fontFamily: "'EB Garamond', serif",
            fontStyle: 'italic', fontSize: 16,
            color: BRONZE, letterSpacing: '1px',
            animation: 'whatsapp-appear 0.9s ease forwards',
          }}>
            Su mensaje ha sido enviado con gran placer.
          </p>
        )}

        <div style={{ margin: '48px 0 28px' }}><FloralDivider /></div>
        <FloralBorder flip />

        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: 10, letterSpacing: '4px',
          textTransform: 'uppercase',
          color: 'rgba(124,90,39,0.4)', marginTop: 22,
        }}>
          © MMXXVI · Luisa Fernanda · XV Años · Murillo Chaverra
        </p>
      </div>
    </div>
  )
}

// ─── Root ──────────────────────────────────────────────────────────────────
const BUTTERFLIES = [
  { id: 1, path: 1, size: 36, dur: 48, delay: 4,  flap: 0.28, opacity: 0.65 },
  { id: 2, path: 2, size: 28, dur: 56, delay: 18, flap: 0.24, opacity: 0.5 },
  { id: 3, path: 5, size: 32, dur: 52, delay: 32, flap: 0.26, opacity: 0.58 },
  { id: 4, path: 4, size: 26, dur: 60, delay: 8,  flap: 0.22, opacity: 0.45 },
]

function FlyingButterfly({
  size,
  dur,
  delay,
  flap,
  opacity,
  path,
}: {
  size: number
  dur: number
  delay: number
  flap: number
  opacity: number
  path: number
}) {
  return (
    <div
      className={`butterfly-flight butterfly-path-${path}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: size,
        height: size,
        animationDuration: `${dur}s`,
        animationDelay: `${delay}s`,
        willChange: 'transform, opacity',
      }}
    >
      <div
        className="butterfly-bob"
        style={{
          width: '100%',
          height: '100%',
          animationDuration: `${2.4 + path * 0.3}s`,
          animationDelay: `${delay * 0.2}s`,
        }}
      >
        <div
          className="butterfly-flap"
          style={{
            width: '100%',
            height: '100%',
            animationDuration: `${flap}s`,
            opacity,
          }}
        >
          <span
            aria-hidden
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              background: `linear-gradient(145deg, #f0d060 0%, ${GOLD} 40%, ${BRONZE} 100%)`,
              WebkitMaskImage: 'url(/butterfly-side-view-with-detailed-wings-svgrepo-com.svg)',
              maskImage: 'url(/butterfly-side-view-with-detailed-wings-svgrepo-com.svg)',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              filter: 'drop-shadow(0 0 6px rgba(179,138,46,0.55))',
            }}
          />
        </div>
      </div>
    </div>
  )
}

function FlyingButterflies() {
  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {BUTTERFLIES.map((b) => (
        <FlyingButterfly key={b.id} {...b} />
      ))}
    </div>
  )
}

// ─── Ambient music ─────────────────────────────────────────────────────────
function AmbientMusic({
  audioRef,
  muted,
  onToggleMute,
  unlocked,
}: {
  audioRef: RefObject<HTMLAudioElement | null>
  muted: boolean
  onToggleMute: () => void
  unlocked: boolean
}) {
  return (
    <>
      <audio
        ref={audioRef}
        src="/AUDIO.mp3"
        loop
        preload="auto"
        playsInline
      />
      {unlocked && (
        <button
          type="button"
          aria-label={muted ? 'Activar música' : 'Silenciar música'}
          onClick={onToggleMute}
          style={{
            position: 'fixed',
            bottom: 18,
            right: 18,
            zIndex: 150,
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: `1px solid ${GOLD}`,
            background: 'rgba(10, 8, 6, 0.82)',
            color: GOLD,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 18px rgba(0,0,0,0.45)',
            backdropFilter: 'blur(4px)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {muted ? (
              <>
                <path d="M11 5L6 9H3v6h3l5 4V5z" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </>
            ) : (
              <>
                <path d="M11 5L6 9H3v6h3l5 4V5z" />
                <path d="M15.5 8.5a5 5 0 010 7" />
                <path d="M18.5 5.5a9 9 0 010 13" />
              </>
            )}
          </svg>
        </button>
      )}
    </>
  )
}

function startSlowAutoScroll() {
  let cancelled = false
  let interrupted = false
  let raf = 0

  const stop = () => {
    interrupted = true
  }

  window.addEventListener('wheel', stop, { passive: true })
  window.addEventListener('touchstart', stop, { passive: true })
  window.addEventListener('keydown', stop)

  const tick = () => {
    if (cancelled || interrupted) return
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (window.scrollY >= max - 1) return
    window.scrollBy(0, 0.55)
    raf = requestAnimationFrame(tick)
  }

  const startId = window.setTimeout(() => {
    raf = requestAnimationFrame(tick)
  }, 900)

  return () => {
    cancelled = true
    clearTimeout(startId)
    cancelAnimationFrame(raf)
    window.removeEventListener('wheel', stop)
    window.removeEventListener('touchstart', stop)
    window.removeEventListener('keydown', stop)
  }
}

/** Shows when the guest is still at the top (auto-scroll failed or stopped). */
function ScrollDownHint({ active }: { active: boolean }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!active) {
      setVisible(false)
      return
    }

    let delayId = 0
    let ready = false

    const update = () => {
      if (!ready) return
      setVisible(window.scrollY < 90)
    }

    // Give auto-scroll a moment; only then hint if still at the top.
    delayId = window.setTimeout(() => {
      ready = true
      update()
    }, 2800)

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      clearTimeout(delayId)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [active])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: 'max(28px, env(safe-area-inset-bottom, 0px) + 20px)',
        transform: 'translateX(-50%)',
        zIndex: 140,
        pointerEvents: 'none',
        animation: 'lightbox-in 0.45s ease forwards',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          padding: '14px 22px 16px',
          minWidth: 220,
          maxWidth: 'min(300px, 88vw)',
          background: `linear-gradient(165deg, rgba(239,227,200,0.97) 0%, rgba(232,214,180,0.95) 100%)`,
          border: `1px solid ${GOLD}`,
          boxShadow: `
            0 0 0 1px rgba(124,90,39,0.35),
            0 12px 32px rgba(0,0,0,0.45),
            inset 0 1px 0 rgba(255,255,255,0.35)
          `,
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: "'EB Garamond', serif",
            fontSize: 11,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: BRONZE,
            textAlign: 'center',
          }}
        >
          Continúe la historia
        </p>
        <p
          style={{
            margin: 0,
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(16px, 4vw, 18px)',
            color: INK,
            textAlign: 'center',
            lineHeight: 1.35,
          }}
        >
          Deslice hacia abajo
        </p>
        <div
          style={{
            width: 28,
            height: 28,
            animation: 'scroll-cue 2s ease-in-out infinite',
          }}
        >
          <svg viewBox="0 0 26 26" fill="none" stroke={GOLD} strokeWidth="1.5" width="28" height="28">
            <line x1="13" y1="4" x2="13" y2="20" />
            <polyline points="7,14 13,21 19,14" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [showStory, setShowStory] = useState(false)
  const [musicUnlocked, setMusicUnlocked] = useState(false)
  const [muted, setMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    document.body.style.overflow = showStory ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [showStory])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = muted
  }, [muted])

  // Slow auto-scroll after the seal opens the invitation
  useEffect(() => {
    if (!showStory) return
    return startSlowAutoScroll()
  }, [showStory])

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    audio.muted = false
    audio.volume = 0.42
    audio.loop = true

    // Synchronous play inside the seal click — required on iOS/Android.
    const attempt = audio.play()
    if (attempt) {
      void attempt.catch(() => {
        // If buffer was not ready, retry as soon as it can play (still after unlock).
        const retry = () => {
          void audio.play().catch(() => undefined)
          audio.removeEventListener('canplay', retry)
        }
        audio.addEventListener('canplay', retry)
        audio.load()
        void audio.play().catch(() => undefined)
      })
    }

    setMuted(false)
    setMusicUnlocked(true)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    setMuted((prev) => {
      const next = !prev
      if (audio) {
        audio.muted = next
        if (!next && audio.paused) void audio.play().catch(() => undefined)
      }
      return next
    })
  }

  return (
    <div style={{ fontFamily: "'EB Garamond', serif", background: '#0a0806' }}>
      <AmbientMusic
        audioRef={audioRef}
        muted={muted}
        onToggleMute={toggleMute}
        unlocked={musicUnlocked}
      />

      {!showStory && (
        <Scene1
          onStartMusic={startMusic}
          onComplete={() => setShowStory(true)}
        />
      )}

      {showStory && (
        <>
          <FlyingButterflies />
          <ScrollDownHint active={showStory} />
          <div style={{ animation: 'fade-up 0.9s ease forwards' }}>
            <InvitationPage />
            <HistoriaSection />
            <DetailsPage />
            <DressCodePage />
            <CountdownPage />
            <MapPage />
            <RSVPPage />
          </div>
        </>
      )}
    </div>
  )
}
