'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'

// ─── Config ────────────────────────────────────────────────────────────────
const EVENT_DATE = new Date('2025-11-15T19:00:00')
const WA_NUMBER  = '573001234567'
const WA_MSG     = encodeURIComponent(
  '¡Con gran alegría confirmo mi asistencia a los XV años de Luisa Fernanda! 🌹'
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
const ALBUM = [
  { id: '1519689680058-324335c77eba', caption: 'El primer suspiro...',              label: 'El Comienzo',       w: 480, h: 360 },
  { id: '1558618666-fcd25c85cd64',   caption: 'Un año de maravillas',              label: 'Primer Año',        w: 480, h: 360 },
  { id: '1503676260728-1c00da094a0b',caption: 'La primera aventura escolar',       label: 'La Escuela',        w: 480, h: 360 },
  { id: '1529156069898-49953e39b3ac',caption: 'El amor de su familia',             label: 'La Familia',        w: 480, h: 360 },
  { id: '1476703993599-0035a21b17a9',caption: 'Risas que no tienen precio',        label: 'La Infancia',       w: 480, h: 360 },
  { id: '1573497019940-1c28c88b4f3e',caption: 'La joven que emerge con gracia',   label: 'Los Años',          w: 480, h: 360 },
  { id: '1531746020798-e6953c6e8e04',caption: 'Hoy, en todo su esplendor',        label: 'Quince Años',       w: 480, h: 360 },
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

function useCountdown() {
  const [t, set] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const tick = () => {
      const diff = EVENT_DATE.getTime() - Date.now()
      if (diff <= 0) return set({ d: 0, h: 0, m: 0, s: 0 })
      set({
        d: Math.floor(diff / 86_400_000),
        h: Math.floor((diff % 86_400_000) / 3_600_000),
        m: Math.floor((diff % 3_600_000)  / 60_000),
        s: Math.floor((diff % 60_000)     / 1_000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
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
          const cx = 440 + Math.cos(r) * 16
          const cy =  45 + Math.sin(r) * 16
          return <ellipse key={i} cx={cx} cy={cy} rx="5.5" ry="2.8"
            transform={`rotate(${a},${cx},${cy})`} />
        })}
        {/* Side blooms */}
        {[130, 210, 310, 570, 670, 750].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="45" r="5.5" />
            {[0,60,120,180,240,300].map((a, j) => {
              const r  = (a * Math.PI) / 180
              const cx = x + Math.cos(r) * 10
              const cy = 45 + Math.sin(r) * 10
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
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default', filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.7))' }}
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
      {/* Rosette teeth */}
      {Array.from({ length: 28 }, (_, i) => {
        const a  = (i / 28) * Math.PI * 2
        return (
          <line key={i}
            x1={60 + Math.cos(a) * 46} y1={60 + Math.sin(a) * 46}
            x2={60 + Math.cos(a) * 52} y2={60 + Math.sin(a) * 52}
            stroke={GOLD} strokeWidth="1.1"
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

function Scene1({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<Phase>('idle')

  const handleSeal = () => {
    if (phase !== 'idle') return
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
          — La Sociedad de Ton · Anno Domini 1813 —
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

// ─── Scene 3: Album ────────────────────────────────────────────────────────
function AlbumPhoto({ photo, index }: { photo: typeof ALBUM[0]; index: number }) {
  const { ref, vis } = useReveal(0.18)

  return (
    <div
      ref={ref}
      style={{
        minHeight: '100vh',
        background: '#120d06',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '60px 24px',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Warm vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 72% 72% at 50% 50%, rgba(55,28,6,0.28) 0%, rgba(6,3,0,0.88) 100%)',
      }} />
      {/* Corner botanical accents */}
      <svg style={{ position: 'absolute', top: 20, left: 20, opacity: 0.18 }}
        viewBox="0 0 80 80" width="80" height="80">
        <g fill={GOLD} stroke={GOLD} strokeWidth="0.5">
          <ellipse cx="15" cy="60" rx="18" ry="9" transform="rotate(-40,15,60)" />
          <ellipse cx="30" cy="50" rx="14" ry="7" transform="rotate(-20,30,50)" />
          <ellipse cx="45" cy="38" rx="10" ry="5" transform="rotate(5,45,38)" />
          <circle cx="50" cy="30" r="3.5" />
          {[0,60,120,180,240,300].map((a,i) => {
            const r=(a*Math.PI)/180
            return <ellipse key={i} cx={50+Math.cos(r)*7} cy={30+Math.sin(r)*7} rx="3.5" ry="1.8"
              transform={`rotate(${a},${50+Math.cos(r)*7},${30+Math.sin(r)*7})`} />
          })}
        </g>
      </svg>

      <div style={{
        position: 'relative', zIndex: 1,
        textAlign: 'center',
        opacity: vis ? 1 : 0,
        transform: vis ? 'translateY(0) scale(1)' : 'translateY(56px) scale(0.96)',
        transition: 'all 1.4s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {/* Index / label */}
        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: 11, letterSpacing: '5px', textTransform: 'uppercase',
          color: GOLD, opacity: 0.65, marginBottom: 22,
        }}>
          {String(index + 1).padStart(2, '0')} · {photo.label}
        </p>

        {/* Gold frame */}
        <div style={{
          position: 'relative', display: 'inline-block',
          padding: 14,
          background: `linear-gradient(145deg, #c8a040 0%, ${BRONZE} 28%, ${GOLD} 52%, ${BRONZE} 76%, #c8a040 100%)`,
          boxShadow: `0 0 0 2px ${INK}, 0 12px 48px rgba(0,0,0,0.85), inset 0 0 16px rgba(0,0,0,0.25)`,
        }}>
          {/* Corner ornament dots */}
          {[0,1,2,3].map(i => (
            <div key={i} style={{
              position: 'absolute',
              top:    i < 2   ? 5 : undefined, bottom: i >= 2  ? 5 : undefined,
              left:   i%2===0 ? 5 : undefined, right:  i%2===1 ? 5 : undefined,
              width: 20, height: 20,
              borderTop:    i < 2   ? `2px solid ${NAVY}` : undefined,
              borderBottom: i >= 2  ? `2px solid ${NAVY}` : undefined,
              borderLeft:   i%2===0 ? `2px solid ${NAVY}` : undefined,
              borderRight:  i%2===1 ? `2px solid ${NAVY}` : undefined,
            }} />
          ))}
          <Image
            src={`https://images.unsplash.com/photo-${photo.id}?w=${photo.w}&h=${photo.h}&fit=crop&auto=format`}
            alt={photo.caption}
            width={photo.w}
            height={photo.h}
            style={{
              display: 'block',
              width:  'min(400px, 78vw)',
              height: 'min(300px, 58vw)',
              objectFit: 'cover',
              filter: 'sepia(0.65) contrast(0.88) brightness(0.82) saturate(0.75)',
            }}
          />
        </div>

        {/* Caption */}
        <div style={{ marginTop: 26 }}>
          <p style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(22px,4vw,30px)',
            color: IVORY, margin: '0 0 10px', opacity: 0.9,
          }}>
            {photo.caption}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <span style={{ width: 44, height: 1, background: `rgba(179,138,46,0.42)` }} />
            <span style={{ fontSize: 14, color: GOLD, letterSpacing: '2px', fontFamily: "'EB Garamond'" }}>❧</span>
            <span style={{ width: 44, height: 1, background: `rgba(179,138,46,0.42)` }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Scene 4: Event Details ────────────────────────────────────────────────
const DETAILS = [
  { icon: '✦', label: 'Fecha',     value: 'Sábado 15 de Noviembre',  sub: 'Anno Domini MMXXV' },
  { icon: '◈', label: 'Hora',      value: '7:00 de la tarde',        sub: 'Las puertas abren al ocaso' },
  { icon: '⬡', label: 'Lugar',     value: 'Salón Imperial Crystal',  sub: 'Carrera 45 · Bogotá' },
  { icon: '◇', label: 'Vestimenta',value: 'Etiqueta Rigurosa',       sub: 'Azul marino · Blanco · Cielo' },
  { icon: '❦', label: 'Sus Padres',value: 'Orlando & Adriana',       sub: 'Murillo · Chaverra' },
  { icon: '❧', label: 'Obsequio',  value: 'El Libro de Memorias',    sub: 'Una nota escrita a mano' },
]

function DetailsPage() {
  const { ref, vis } = useReveal(0.1)

  return (
    <div style={{
      background: '#0a1020',
      padding: 'clamp(60px,10vw,100px) clamp(24px,5vw,48px)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Top radiance */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 90% 50% at 50% 0%, rgba(29,36,59,0.9) 0%, transparent 55%)',
      }} />

      <div ref={ref} style={{ position: 'relative', zIndex: 1, maxWidth: 960, margin: '0 auto' }}>
        {/* Section header */}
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

        {/* Details grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          borderTop: `1px solid rgba(179,138,46,0.15)`,
          borderLeft: `1px solid rgba(179,138,46,0.15)`,
        }}>
          {DETAILS.map((d, i) => (
            <div key={i} style={{
              padding: '36px 28px',
              borderBottom: `1px solid rgba(179,138,46,0.15)`,
              borderRight:  `1px solid rgba(179,138,46,0.15)`,
              background: 'rgba(255,255,255,0.018)',
              position: 'relative',
              opacity: vis ? 1 : 0,
              transform: vis ? 'translateY(0)' : 'translateY(28px)',
              transition: `all 0.9s ease ${i * 0.12}s`,
            }}>
              <div style={{
                position: 'absolute', top: 10, left: 10,
                width: 14, height: 14,
                borderTop: `1px solid rgba(179,138,46,0.4)`,
                borderLeft: `1px solid rgba(179,138,46,0.4)`,
              }} />
              <div style={{
                position: 'absolute', bottom: 10, right: 10,
                width: 14, height: 14,
                borderBottom: `1px solid rgba(179,138,46,0.4)`,
                borderRight:  `1px solid rgba(179,138,46,0.4)`,
              }} />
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
          ))}
        </div>

        <div style={{ marginTop: 52, textAlign: 'center' }}>
          <FloralDivider color={GOLD} />
        </div>
      </div>
    </div>
  )
}

// ─── Scene 5: Grandfather Clock Countdown ─────────────────────────────────
function CountdownPage() {
  const { ref, vis } = useReveal(0.18)
  const t = useCountdown()

  const minAngle = (t.m / 60) * 360 - 90
  const hrAngle  = ((t.h % 12) / 12) * 360 - 90

  return (
    <div style={{
      background: IVORY,
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 32px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        boxShadow: 'inset 0 0 100px rgba(20,8,2,0.5)',
      }} />

      <div ref={ref} style={{
        position: 'relative', zIndex: 1,
        opacity: vis ? 1 : 0, transition: 'opacity 1.5s ease',
        textAlign: 'center', width: '100%', maxWidth: 560,
      }}>
        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: 11, letterSpacing: '6px',
          textTransform: 'uppercase', color: BRONZE, marginBottom: 8,
        }}>
          El Tiempo que Queda
        </p>
        <p style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: 'clamp(36px,6vw,48px)',
          color: GOLD, margin: '0 0 36px',
        }}>
          La Cuenta Regresiva
        </p>

        {/* Clock SVG */}
        <div style={{ position: 'relative', display: 'inline-block', width: '100%', maxWidth: 340 }}>
          <svg viewBox="0 0 340 540" width="100%" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#2e1606" />
                <stop offset="30%"  stopColor="#4d2510" />
                <stop offset="65%"  stopColor="#6b3618" />
                <stop offset="100%" stopColor="#2e1606" />
              </linearGradient>
              <radialGradient id="dialFace" cx="50%" cy="45%" r="55%">
                <stop offset="0%"   stopColor="#f8edd5" />
                <stop offset="100%" stopColor="#d5c09a" />
              </radialGradient>
              <filter id="cShadow">
                <feDropShadow dx="3" dy="10" stdDeviation="14" floodColor="#000" floodOpacity="0.55" />
              </filter>
            </defs>

            {/* Base */}
            <rect x="50"  y="468" width="240" height="58" rx="4" fill="url(#wood)" filter="url(#cShadow)" />
            <rect x="44"  y="462" width="252" height="12" rx="3" fill="#5a2e12" />

            {/* Column legs */}
            <rect x="58"  y="368" width="28" height="106" fill="#3a1a08" />
            <rect x="254" y="368" width="28" height="106" fill="#3a1a08" />

            {/* Main case */}
            <rect x="54"  y="200" width="232" height="178" rx="4" fill="url(#wood)" />

            {/* Side columns on main case */}
            <rect x="58"  y="204" width="14" height="170" rx="2" fill="#3a1a08" />
            <rect x="268" y="204" width="14" height="170" rx="2" fill="#3a1a08" />

            {/* Arch crown */}
            <path d="M44 200 Q170 148 296 200 L296 215 L44 215 Z" fill="#4d2510" />
            <path d="M66 185 Q170 136 274 185 L274 200 L66 200 Z" fill="#5a2e12" />

            {/* Crown finials */}
            <ellipse cx="170" cy="128" rx="10" ry="20" fill="#4d2510" />
            <circle  cx="170" cy="122" r="8"  fill="#5a2e12" />
            <circle  cx="170" cy="116" r="5"  fill="#4d2510" />
            <circle  cx="72"  cy="182" r="8"  fill="#4d2510" />
            <circle  cx="268" cy="182" r="8"  fill="#4d2510" />

            {/* Gold moulding strips */}
            <rect x="54" y="370" width="232" height="3" fill={GOLD} opacity="0.5" />
            <rect x="54" y="200" width="232" height="2" fill={GOLD} opacity="0.5" />
            <rect x="44" y="215" width="252" height="1.5" fill={GOLD} opacity="0.35" />

            {/* Clock glass window */}
            <rect x="78" y="218" width="184" height="152" rx="3" fill="#0f0a04" />

            {/* Clock face disc */}
            <ellipse cx="170" cy="294" rx="80" ry="78" fill="url(#dialFace)" stroke={GOLD} strokeWidth="2.5" />
            <ellipse cx="170" cy="294" rx="73" ry="71" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.45" />

            {/* Hour indices */}
            {Array.from({ length: 12 }, (_, i) => {
              const a  = (i / 12) * Math.PI * 2 - Math.PI / 2
              const x1 = 170 + Math.cos(a) * 66
              const y1 = 294 + Math.sin(a) * 64
              const x2 = 170 + Math.cos(a) * 74
              const y2 = 294 + Math.sin(a) * 72
              const tx = 170 + Math.cos(a) * 55
              const ty = 294 + Math.sin(a) * 54
              const nums = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']
              return (
                <g key={i}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke={BRONZE} strokeWidth={i % 3 === 0 ? 2 : 1.2} />
                  {i % 3 === 0 && (
                    <text x={tx} y={ty + 4} textAnchor="middle" dominantBaseline="middle"
                      fontFamily="Cormorant Garamond,serif" fontSize="10"
                      fill={BRONZE} fontWeight="600">
                      {nums[i]}
                    </text>
                  )}
                </g>
              )
            })}

            {/* Minute hand */}
            <line
              x1="170" y1="294"
              x2={170 + Math.cos((minAngle * Math.PI) / 180) * 60}
              y2={294 + Math.sin((minAngle * Math.PI) / 180) * 58}
              stroke={INK} strokeWidth="2" strokeLinecap="round"
            />
            {/* Hour hand */}
            <line
              x1="170" y1="294"
              x2={170 + Math.cos((hrAngle * Math.PI) / 180) * 42}
              y2={294 + Math.sin((hrAngle * Math.PI) / 180) * 41}
              stroke={INK} strokeWidth="3.2" strokeLinecap="round"
            />
            {/* Center cap */}
            <circle cx="170" cy="294" r="5" fill={GOLD} />
            <circle cx="170" cy="294" r="2.2" fill={INK} />

            {/* Trunk waist moulding */}
            <rect x="96" y="362" width="148" height="14" rx="2" fill="#4d2510" />
            <rect x="88" y="357" width="164" height="10" rx="2" fill="#5a2e12" />

            {/* Pendulum window */}
            <rect x="112" y="388" width="116" height="72" rx="2" fill="#080502" />
            <rect x="112" y="388" width="116" height="72" rx="2" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.4" />

            {/* Pendulum */}
            <g style={{
              transformOrigin: '170px 392px',
              animation: 'pendulum 1.8s ease-in-out infinite',
            }}>
              <line x1="170" y1="392" x2="170" y2="440" stroke={BRONZE} strokeWidth="1.4" />
              <ellipse cx="170" cy="450" rx="20" ry="14" fill="none" stroke={GOLD} strokeWidth="1.4" />
              <ellipse cx="170" cy="450" rx="14" ry="10" fill={`rgba(179,138,46,0.18)`} stroke={GOLD} strokeWidth="0.8" />
              <text x="170" y="454" textAnchor="middle"
                fontFamily="Cormorant Garamond,serif" fontSize="8" fill={GOLD} opacity="0.9">✦</text>
            </g>
          </svg>
        </div>

        {/* Countdown digits — engraved brass style */}
        <div style={{
          display: 'flex', justifyContent: 'center',
          border: `1px solid rgba(124,90,39,0.35)`,
          background: 'rgba(20,10,2,0.06)',
          marginTop: 8,
        }}>
          {[
            { v: t.d, l: 'Días' },
            { v: t.h, l: 'Horas' },
            { v: t.m, l: 'Min' },
            { v: t.s, l: 'Seg' },
          ].map((item, i) => (
            <div key={i} style={{
              padding: '18px clamp(12px,3vw,24px)',
              borderLeft: i > 0 ? `1px solid rgba(124,90,39,0.25)` : undefined,
              flex: 1, textAlign: 'center',
            }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(36px,6vw,52px)',
                fontWeight: 700, color: INK,
                lineHeight: 1, letterSpacing: '-1px',
              }}>
                {String(item.v).padStart(2, '0')}
              </div>
              <div style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: 10, letterSpacing: '3px',
                textTransform: 'uppercase', color: BRONZE, marginTop: 5,
              }}>
                {item.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Scene 6: Antique Map ──────────────────────────────────────────────────
function MapPage() {
  const { ref, vis } = useReveal(0.12)

  return (
    <div style={{
      background: '#d6c398',
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px clamp(24px,5vw,48px)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        boxShadow: 'inset 0 0 110px rgba(14,6,1,0.52)',
      }} />
      {/* Paper grain */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
      }} />

      <div ref={ref} style={{
        position: 'relative', zIndex: 1,
        opacity: vis ? 1 : 0, transition: 'opacity 1.5s ease',
        textAlign: 'center', maxWidth: 700, width: '100%',
      }}>
        <p style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: 11, letterSpacing: '6px',
          textTransform: 'uppercase', color: BRONZE, marginBottom: 8,
        }}>
          El Lugar de Reunión
        </p>
        <p style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: 'clamp(36px,6vw,48px)',
          color: GOLD, margin: '0 0 32px',
        }}>
          La Ubicación
        </p>

        {/* Antique map */}
        <div style={{ width: '100%', boxShadow: '0 6px 32px rgba(0,0,0,0.4)' }}>
          <AntiqueMap />
        </div>

        <div style={{ marginTop: 28 }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(18px,3vw,24px)',
            color: INK, margin: '0 0 4px',
          }}>
            Salón Imperial Crystal
          </p>
          <p style={{
            fontFamily: "'EB Garamond', serif",
            fontStyle: 'italic', fontSize: 15,
            color: BRONZE, marginBottom: 28,
          }}>
            Carrera 45 · Bogotá, Colombia
          </p>

          {/* Engraved brass button */}
          <a
            href={`https://maps.google.com/?q=Bogotá+Colombia`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '11px 40px',
              background: `linear-gradient(180deg, #cc9e3e 0%, ${GOLD} 42%, ${BRONZE} 100%)`,
              color: NAVY,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 13, fontWeight: 700,
              letterSpacing: '5px', textTransform: 'uppercase',
              textDecoration: 'none',
              border: `1px solid ${BRONZE}`,
              boxShadow: `0 3px 0 #3d2208, 0 6px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.22)`,
              cursor: 'pointer',
            }}
          >
            Ver Ubicación
          </a>
        </div>
      </div>
    </div>
  )
}

function AntiqueMap() {
  return (
    <svg viewBox="0 0 600 360" width="100%" preserveAspectRatio="xMidYMid meet"
      style={{
        border: `2px solid ${BRONZE}`,
        display: 'block',
        background: '#e8d5aa',
      }}
    >
      <defs>
        <pattern id="mapGrid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M 36 0 L 0 0 0 36" fill="none"
            stroke="rgba(100,65,20,0.12)" strokeWidth="0.5" />
        </pattern>
        <filter id="mapInk">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="gray" />
          <feBlend in="SourceGraphic" in2="gray" mode="multiply" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="600" height="360" fill="#e2c987" />
      <rect width="600" height="360" fill="url(#mapGrid)" />

      {/* Frame borders */}
      <rect x="7"  y="7"  width="586" height="346" fill="none" stroke={BRONZE} strokeWidth="1.2" />
      <rect x="13" y="13" width="574" height="334" fill="none" stroke={GOLD}   strokeWidth="0.5" opacity="0.6" />

      {/* Corner ornaments */}
      {[[10,10],[590,10],[10,350],[590,350]].map(([cx,cy],i) => (
        <g key={i} transform={`translate(${cx},${cy})`}>
          <circle r="5" fill={BRONZE} />
          <circle r="2.5" fill={GOLD} />
        </g>
      ))}

      {/* Streets */}
      <line x1="0"   y1="180" x2="600" y2="180" stroke={BRONZE} strokeWidth="1.8" opacity="0.45" />
      <line x1="300" y1="0"   x2="300" y2="360" stroke={BRONZE} strokeWidth="1.8" opacity="0.45" />
      <line x1="0"   y1="110" x2="600" y2="110" stroke="rgba(100,65,20,0.25)" strokeWidth="1" />
      <line x1="0"   y1="250" x2="600" y2="250" stroke="rgba(100,65,20,0.25)" strokeWidth="1" />
      <line x1="180" y1="0"   x2="180" y2="360" stroke="rgba(100,65,20,0.25)" strokeWidth="1" />
      <line x1="420" y1="0"   x2="420" y2="360" stroke="rgba(100,65,20,0.25)" strokeWidth="1" />
      <line x1="0"   y1="360" x2="320" y2="60"  stroke="rgba(100,65,20,0.3)"  strokeWidth="1.3" />
      <line x1="320" y1="60"  x2="600" y2="290" stroke="rgba(100,65,20,0.3)"  strokeWidth="1.3" />

      {/* Street labels */}
      <text x="92"  y="177" fontFamily="Cormorant Garamond,serif" fontSize="8"
        fill={BRONZE} opacity="0.7" letterSpacing="1">Calle Principal</text>
      <text x="304" y="88"  fontFamily="Cormorant Garamond,serif" fontSize="8"
        fill={BRONZE} opacity="0.7" letterSpacing="1"
        transform="rotate(90,304,88)">Carrera 45</text>

      {/* Golden route */}
      <path d="M 80 330 Q 180 280 280 180 Q 360 120 420 108"
        fill="none" stroke={GOLD} strokeWidth="2.8" strokeDasharray="9,5" opacity="0.9" />
      {/* Route start dot */}
      <circle cx="80" cy="330" r="5" fill={GOLD} opacity="0.8" />
      <text x="86" y="343" fontFamily="EB Garamond,serif" fontStyle="italic"
        fontSize="9" fill={BRONZE} opacity="0.7">Inicio</text>

      {/* Venue marker */}
      <g transform="translate(420,108)">
        <line x1="0" y1="0" x2="0" y2="-32" stroke={GOLD} strokeWidth="1.5" />
        <circle cy="-32" r="13" fill={NAVY} stroke={GOLD} strokeWidth="1.5" />
        <text x="0" y="-28" textAnchor="middle" fontSize="9" fill={GOLD}>✦</text>
        <rect x="-52" y="-70" width="104" height="26" rx="1"
          fill="rgba(239,227,200,0.92)" stroke={GOLD} strokeWidth="0.8" />
        <text x="0" y="-53" textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="8.5" fill={INK}>Salón Imperial</text>
        <text x="0" y="-44" textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="7" fill={BRONZE} opacity="0.8">Crystal · Bogotá</text>
      </g>

      {/* Compass rose */}
      <g transform="translate(534,62)">
        <circle r="32" fill="rgba(238,220,170,0.85)" stroke={BRONZE} strokeWidth="1.2" />
        <circle r="22" fill="none" stroke={BRONZE} strokeWidth="0.5" opacity="0.5" />
        <circle r="5"  fill={GOLD} />
        {/* Cardinal arrows */}
        <path d="M0,-30 L-5,-12 L0,-8 L5,-12Z"    fill={NAVY}   />
        <path d="M0,30  L-4,12  L0,8  L4,12Z"    fill={BRONZE} />
        <path d="M-30,0 L-12,-4 L-8,0 L-12,4Z"   fill={BRONZE} />
        <path d="M30,0  L12,-4  L8,0  L12,4Z"    fill={BRONZE} />
        <text x="0"   y="-15" textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="10" fill={GOLD} fontWeight="700">N</text>
        <text x="0"   y="28"  textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="9"  fill={BRONZE}>S</text>
        <text x="-20" y="3.5" textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="9"  fill={BRONZE}>O</text>
        <text x="20"  y="3.5" textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="9"  fill={BRONZE}>E</text>
      </g>

      {/* Scale bar */}
      <g transform="translate(28,340)">
        <line x1="0" y1="0" x2="72" y2="0" stroke={BRONZE} strokeWidth="1" />
        <line x1="0" y1="-3" x2="0" y2="3" stroke={BRONZE} strokeWidth="1" />
        <line x1="72" y1="-3" x2="72" y2="3" stroke={BRONZE} strokeWidth="1" />
        <text x="36" y="-5" textAnchor="middle"
          fontFamily="Cormorant Garamond,serif" fontSize="7.5" fill={BRONZE}>500 m</text>
      </g>

      {/* Decorative italic label */}
      <text x="300" y="350" textAnchor="middle"
        fontFamily="Great Vibes,cursive" fontSize="15"
        fill={GOLD} opacity="0.5">Bogotá · Colombia</text>
    </svg>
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
          — Una Nota de Lady Whistledown —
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
            &ldquo;Estimado lector, no hay mayor alegría en la Sociedad de Ton
            que compartir los momentos más preciados de la vida. Luisa Fernanda
            ha llegado al umbral de la gracia y la elegancia, y su familia
            lo celebra con el corazón abierto y la esperanza de su grata presencia.&rdquo;
          </p>
          <p style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: 'clamp(22px,3.5vw,28px)',
            color: GOLD, margin: 0,
          }}>
            — Lady Whistledown
          </p>
        </div>

        <div style={{ marginBottom: 24 }}><FloralDivider /></div>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(17px,2.5vw,22px)',
          color: INK, letterSpacing: '0.3px',
          margin: '0 0 6px', lineHeight: 1.6,
        }}>
          Lady Whistledown agradecerá su pronta respuesta.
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
          © MMXXV · Luisa Fernanda · XV Años · Murillo Chaverra
        </p>
      </div>
    </div>
  )
}

// ─── Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [showStory, setShowStory] = useState(false)

  useEffect(() => {
    document.body.style.overflow = showStory ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [showStory])

  return (
    <div style={{ fontFamily: "'EB Garamond', serif", background: '#0a0806' }}>
      {!showStory && (
        <Scene1 onComplete={() => setShowStory(true)} />
      )}

      {showStory && (
        <div style={{ animation: 'fade-up 0.9s ease forwards' }}>
          <InvitationPage />
          {ALBUM.map((photo, i) => (
            <AlbumPhoto key={photo.id} photo={photo} index={i} />
          ))}
          <DetailsPage />
          <CountdownPage />
          <MapPage />
          <RSVPPage />
        </div>
      )}
    </div>
  )
}
