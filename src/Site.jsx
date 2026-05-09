// La Mina del Shawarma — Landing page content
// Mobile-first, dark + yellow, premium street-food aesthetic.
import React from 'react';

const YELLOW = '#FFD60A';      // punchy brand yellow
const YELLOW_WARM = '#F9C41C'; // slightly warmer accent
const BG = '#0B0B0C';          // near-black
const BG_2 = '#131315';        // card bg
const BG_3 = '#1B1B1E';        // elevated
const LINE = 'rgba(255,255,255,0.08)';
const TEXT = '#F5F5F4';
const MUTED = 'rgba(245,245,244,0.62)';

// Real food imagery via Unsplash (hot-linked hi-res for demo)
const IMG = {
  hero:     'https://images.unsplash.com/photo-1633321702518-7feccafb94d5?w=1200&q=80&auto=format&fit=crop',
  shawarmaPollo: 'https://images.unsplash.com/photo-1662116765994-1e4200c43589?w=800&q=80&auto=format&fit=crop',
  shawarmaMixto: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=800&q=80&auto=format&fit=crop',
  falafel:  'https://images.unsplash.com/photo-1593001872095-7d5b3868dd20?w=800&q=80&auto=format&fit=crop',
  papas:    'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800&q=80&auto=format&fit=crop',
  plato:    'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80&auto=format&fit=crop',
  ig1: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80&auto=format&fit=crop',
  ig2: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=500&q=80&auto=format&fit=crop',
  ig3: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&q=80&auto=format&fit=crop',
  ig4: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=500&q=80&auto=format&fit=crop',
  ig5: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80&auto=format&fit=crop',
  ig6: 'https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?w=500&q=80&auto=format&fit=crop',
  kitchen:  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&q=80&auto=format&fit=crop',
};

const PRODUCTS = [
  { id: 'pollo', name: 'Shawarma de Pollo',   desc: 'Pollo marinado en especias árabes, ajo blanco, vegetales frescos y pan pita artesanal.', price: '$7', tag: 'Más pedido', img: IMG.shawarmaPollo },
  { id: 'mixto', name: 'Shawarma Mixto',       desc: 'La combinación perfecta: pollo y carne de res al estilo tradicional, con tahini y tabulé.', price: '$8', tag: null, img: IMG.shawarmaMixto },
  { id: 'falafel', name: 'Falafel',            desc: 'Croquetas crujientes de garbanzo con hierbas frescas. 100% vegetariano.', price: '$6', tag: 'Veggie', img: IMG.falafel },
  { id: 'papas', name: 'Papas Fritas',         desc: 'Papas doradas, crujientes por fuera y suaves por dentro. Servidas con salsa de la casa.', price: '$3', tag: null, img: IMG.papas },
  { id: 'plato', name: 'Plato Mixto',          desc: 'Arroz árabe, carnes, hummus, tabulé y pan pita. La experiencia completa.', price: '$12', tag: 'Familiar', img: IMG.plato },
];

const BRANCHES = [
  { name: 'Los Palos Grandes', area: 'Caracas · Chacao', addr: 'Av. Francisco de Miranda, C.C. Los Palos Grandes', hours: '11:30 AM – 11:00 PM' },
  { name: 'La Boyera',         area: 'Caracas · El Hatillo', addr: 'Centro Comercial La Boyera, PB', hours: '11:30 AM – 11:00 PM' },
  { name: 'Cumbres de Curumo', area: 'Caracas · Baruta', addr: 'C.C. Cumbres de Curumo, nivel calle', hours: '11:30 AM – 11:00 PM' },
];

// ───────────────── Small building blocks ─────────────────

function Logo({ size = 36 }) {
  // Stylized "MS" mark in a rough black circle, yellow badge — street-food energy
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.24,
      background: YELLOW, color: '#0B0B0C',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Archivo Black', 'Inter', sans-serif",
      fontSize: size * 0.46, letterSpacing: '-0.02em',
      boxShadow: '0 2px 0 #000, 0 6px 14px rgba(0,0,0,0.35)',
      position: 'relative',
    }}>
      <span style={{ transform: 'translateY(1px)' }}>M</span>
      <span style={{
        position: 'absolute', right: -4, bottom: -4, width: size * 0.44, height: size * 0.44,
        borderRadius: '50%', background: '#0B0B0C', color: YELLOW,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.30, fontWeight: 900, border: `2px solid ${YELLOW}`,
      }}>S</span>
    </div>
  );
}

function Pill({ children, style }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 10px', borderRadius: 999,
      background: 'rgba(255,214,10,0.12)', color: YELLOW,
      border: '1px solid rgba(255,214,10,0.28)',
      fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
      ...style,
    }}>{children}</span>
  );
}

function WhatsIcon({ size = 18, color = '#0B0B0C' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23a7.46 7.46 0 0 1-1.38-1.71c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.74 2.66 4.22 3.74.59.25 1.05.41 1.41.52.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.17-.06-.1-.22-.16-.47-.28Z" fill={color}/>
    </svg>
  );
}

function IgIcon({ size = 16, color = TEXT }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none"/>
    </svg>
  );
}

function PinIcon({ size = 14, color = YELLOW }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" stroke={color} strokeWidth="1.8"/>
      <circle cx="12" cy="10" r="2.5" fill={color}/>
    </svg>
  );
}

function ClockIcon({ size = 14, color = MUTED }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 2"/>
    </svg>
  );
}

// Primary CTA — yellow brick with hard shadow (street-food poster energy)
function CTA({ children, full, small, onClick }) {
  const [hover, setHover] = React.useState(false);
  const [down, setDown] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setDown(false); }}
      onMouseDown={() => setDown(true)} onMouseUp={() => setDown(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        width: full ? '100%' : 'auto',
        padding: small ? '12px 18px' : '16px 22px',
        background: YELLOW, color: '#0B0B0C',
        border: 'none', borderRadius: 14,
        fontFamily: "'Archivo', 'Inter', sans-serif",
        fontSize: small ? 14 : 16, fontWeight: 800, letterSpacing: '-0.01em',
        cursor: 'pointer',
        boxShadow: down
          ? '0 1px 0 #000, 0 2px 0 rgba(0,0,0,0.25)'
          : hover
            ? '0 4px 0 #000, 0 10px 24px rgba(255,214,10,0.28)'
            : '0 4px 0 #000, 0 8px 20px rgba(255,214,10,0.18)',
        transform: down ? 'translateY(3px)' : hover ? 'translateY(-1px)' : 'none',
        transition: 'transform 120ms ease, box-shadow 180ms ease',
      }}>
      {children}
    </button>
  );
}

// ───────────────── Sections ─────────────────

function TopBar() {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 30,
      backdropFilter: 'blur(14px) saturate(1.2)',
      WebkitBackdropFilter: 'blur(14px) saturate(1.2)',
      background: 'rgba(11,11,12,0.72)',
      borderBottom: `1px solid ${LINE}`,
      padding: '10px 16px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Logo size={30}/>
        <div style={{ lineHeight: 1.05 }}>
          <div style={{
            fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: '0.04em',
            color: TEXT, textTransform: 'uppercase',
          }}>La Mina</div>
          <div style={{ fontSize: 10, color: YELLOW, letterSpacing: '0.24em', textTransform: 'uppercase', fontWeight: 700 }}>del Shawarma</div>
        </div>
      </div>
      <CTA small onClick={() => window.open('https://wa.me/584121234567', '_blank')}>
        <WhatsIcon size={15}/> Pedir
      </CTA>
    </div>
  );
}

function Hero() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${IMG.hero})`, backgroundSize: 'cover', backgroundPosition: 'center 35%',
        transform: 'scale(1.05)',
      }}/>
      {/* Overlays: darkening + yellow color wash at bottom */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(11,11,12,0.45) 0%, rgba(11,11,12,0.72) 55%, rgba(11,11,12,0.98) 100%)',
      }}/>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(120% 60% at 80% 10%, rgba(255,214,10,0.22), transparent 55%)',
        mixBlendMode: 'screen',
      }}/>

      {/* Noise */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none',
        backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.28 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      }}/>

      <div style={{ position: 'relative', padding: '28px 20px 40px', minHeight: 620, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        {/* top sticker */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          <Pill><span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }}/>Abierto ahora</Pill>
          <Pill style={{ background: 'rgba(255,255,255,0.06)', color: TEXT, borderColor: 'rgba(255,255,255,0.14)' }}>
            <PinIcon size={11} color={TEXT}/> 3 sucursales · Caracas
          </Pill>
        </div>

        <h1 style={{
          fontFamily: "'Archivo Black', 'Inter', sans-serif",
          fontSize: 52, lineHeight: 0.92, letterSpacing: '-0.035em',
          color: TEXT, margin: 0, textWrap: 'balance',
        }}>
          El verdadero<br/>
          sabor del<br/>
          <span style={{ color: YELLOW, fontStyle: 'italic' }}>shawarma</span><br/>
          en Caracas.
        </h1>

        <p style={{
          marginTop: 18, marginBottom: 0,
          fontSize: 16, lineHeight: 1.45, color: 'rgba(245,245,244,0.78)',
          maxWidth: 320, textWrap: 'pretty',
        }}>
          Pide fácil, rápido y directo por WhatsApp. Recibe en casa u oficina en minutos.
        </p>

        <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <CTA full onClick={() => window.open('https://wa.me/584121234567', '_blank')}>
            <WhatsIcon size={18}/> Pedir por WhatsApp
          </CTA>
          <button style={{
            width: '100%', padding: '14px 22px',
            background: 'transparent', color: TEXT,
            border: `1px solid ${LINE}`, borderRadius: 14,
            fontSize: 14, fontWeight: 600, cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>Ver el menú ↓</button>
        </div>

        {/* social proof row */}
        <div style={{
          marginTop: 28, paddingTop: 18, borderTop: `1px dashed ${LINE}`,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{ display: 'flex' }}>
            {['#f59e0b','#dc2626','#84cc16','#0ea5e9'].map((c,i)=>(
              <div key={i} style={{
                width: 28, height: 28, borderRadius: '50%',
                background: c, border: '2px solid #0B0B0C', marginLeft: i ? -8 : 0,
                fontSize: 11, color: '#fff', fontWeight: 800,
                display:'flex',alignItems:'center',justifyContent:'center',
              }}>{['JM','LR','AC','VF'][i]}</div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.3 }}>
            <div style={{ color: TEXT, fontWeight: 700 }}>4.9 ★ · +2.1k reseñas</div>
            Caraqueños que ya pidieron hoy
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ['🔥 Shawarma recién hecho', '⚡ Delivery en 30 min', '📍 3 sucursales en Caracas', '🥙 Pan pita artesanal', '✨ Ingredientes frescos'];
  return (
    <div style={{
      background: YELLOW, color: '#0B0B0C',
      padding: '10px 0', overflow: 'hidden',
      borderTop: '2px solid #000', borderBottom: '2px solid #000',
      position: 'relative',
    }}>
      <div style={{
        display: 'flex', gap: 28, whiteSpace: 'nowrap',
        animation: 'lm_marquee 22s linear infinite',
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 13, letterSpacing: '0.02em', textTransform: 'uppercase',
      }}>
        {[...items, ...items, ...items].map((t,i)=>(
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 28 }}>
            {t} <span style={{ opacity: 0.4 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ kicker, title, subtitle }) {
  return (
    <div style={{ padding: '0 20px', marginBottom: 18 }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12,
        fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase',
        color: YELLOW, fontWeight: 700,
      }}>
        <span style={{ width: 18, height: 1.5, background: YELLOW }}/> {kicker}
      </div>
      <h2 style={{
        margin: 0, fontFamily: "'Archivo Black', sans-serif",
        fontSize: 34, lineHeight: 0.95, letterSpacing: '-0.03em', color: TEXT,
        textWrap: 'balance',
      }}>{title}</h2>
      {subtitle && (
        <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.5, color: MUTED, maxWidth: 340 }}>{subtitle}</p>
      )}
    </div>
  );
}

function ProductCard({ p, featured }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: BG_2, borderRadius: 20, overflow: 'hidden',
        border: `1px solid ${LINE}`,
        display: 'flex', flexDirection: 'column',
        gridColumn: featured ? 'span 2' : 'span 1',
        position: 'relative',
        transition: 'transform 240ms ease, border-color 240ms ease',
        transform: hover ? 'translateY(-2px)' : 'none',
        borderColor: hover ? 'rgba(255,214,10,0.35)' : LINE,
      }}>
      <div style={{
        aspectRatio: featured ? '16 / 9' : '1 / 1',
        backgroundImage: `url(${p.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative',
      }}>
        {p.tag && (
          <span style={{
            position: 'absolute', top: 10, left: 10,
            padding: '4px 9px', borderRadius: 999,
            background: YELLOW, color: '#0B0B0C',
            fontSize: 10, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>{p.tag}</span>
        )}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, transparent 50%, rgba(11,11,12,0.85))',
        }}/>
        <div style={{
          position: 'absolute', bottom: 10, right: 10,
          background: 'rgba(11,11,12,0.82)', color: YELLOW,
          padding: '6px 10px', borderRadius: 999,
          fontFamily: "'Archivo Black', sans-serif", fontSize: 14,
          border: `1px solid rgba(255,214,10,0.3)`,
        }}>desde {p.price}</div>
      </div>
      <div style={{ padding: featured ? '16px 16px 18px' : '12px 14px 14px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          margin: 0, color: TEXT,
          fontFamily: "'Archivo', sans-serif", fontWeight: 800,
          fontSize: featured ? 20 : 16, letterSpacing: '-0.02em', lineHeight: 1.1,
        }}>{p.name}</h3>
        <p style={{
          margin: '6px 0 0', color: MUTED, fontSize: featured ? 13 : 12,
          lineHeight: 1.4, textWrap: 'pretty',
          display: '-webkit-box', WebkitLineClamp: featured ? 3 : 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{p.desc}</p>
        <button style={{
          marginTop: 12, alignSelf: 'flex-start',
          padding: '7px 12px', borderRadius: 999,
          background: 'transparent', color: TEXT,
          border: `1px solid ${LINE}`,
          fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
          cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          <WhatsIcon size={11} color={TEXT}/> Pedir
        </button>
      </div>
    </article>
  );
}

function Products() {
  return (
    <section style={{ padding: '48px 0 16px', background: BG }}>
      <SectionHeader
        kicker="El menú"
        title={<>Los favoritos de la<br/><span style={{ color: YELLOW, fontStyle: 'italic' }}>casa</span></>}
        subtitle="Preparado al momento. Receta tradicional árabe con el sazón de Caracas."
      />
      <div style={{
        padding: '12px 16px 0',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
      }}>
        <ProductCard p={PRODUCTS[0]} featured/>
        <ProductCard p={PRODUCTS[1]}/>
        <ProductCard p={PRODUCTS[2]}/>
        <ProductCard p={PRODUCTS[3]}/>
        <ProductCard p={PRODUCTS[4]}/>
      </div>
      <div style={{ padding: '20px 16px 0' }}>
        <button style={{
          width: '100%', padding: '14px 18px',
          background: BG_2, color: TEXT,
          border: `1px solid ${LINE}`, borderRadius: 14,
          fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em',
          cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>Ver menú completo <span style={{ color: YELLOW }}>→</span></button>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { n: '01', t: 'Ingredientes frescos', d: 'Compramos a diario en los mejores mercados de Caracas. Nada congelado, nada procesado.' },
    { n: '02', t: 'Preparación rápida', d: 'Tu shawarma en la mesa o en la moto del delivery en menos de lo que piensas.' },
    { n: '03', t: 'Sabor auténtico', d: 'Receta árabe tradicional. Especias importadas, pan pita hecho en casa, sazón que se siente.' },
  ];
  return (
    <section style={{ padding: '48px 0', background: BG }}>
      <SectionHeader
        kicker="¿Por qué La Mina?"
        title={<>Hecho con cariño,<br/>servido con <span style={{ color: YELLOW, fontStyle: 'italic' }}>prisa</span>.</>}
      />
      <div style={{ padding: '8px 16px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((it, i) => (
          <div key={it.n} style={{
            position: 'relative',
            background: BG_2, borderRadius: 18,
            padding: '18px 18px 18px 72px',
            border: `1px solid ${LINE}`,
          }}>
            <div style={{
              position: 'absolute', left: 16, top: 16,
              width: 42, height: 42, borderRadius: 12,
              background: 'rgba(255,214,10,0.12)', color: YELLOW,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Archivo Black', sans-serif", fontSize: 16,
              border: '1px solid rgba(255,214,10,0.28)',
            }}>{it.n}</div>
            <h3 style={{ margin: 0, color: TEXT, fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em' }}>{it.t}</h3>
            <p style={{ margin: '6px 0 0', color: MUTED, fontSize: 13, lineHeight: 1.5 }}>{it.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Locations() {
  return (
    <section style={{ padding: '48px 0', background: BG, position: 'relative' }}>
      <SectionHeader
        kicker="Dónde estamos"
        title={<>3 sucursales en<br/><span style={{ color: YELLOW, fontStyle: 'italic' }}>Caracas</span>.</>}
        subtitle="Recogida en tienda o delivery. Abierto todos los días."
      />
      <div style={{ padding: '8px 16px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {BRANCHES.map((b, i) => (
          <div key={b.name} style={{
            background: BG_2, borderRadius: 18, overflow: 'hidden',
            border: `1px solid ${LINE}`,
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ padding: '16px 16px 12px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: '#0B0B0C', border: '1px solid rgba(255,214,10,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}><PinIcon size={18}/></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <h3 style={{ margin: 0, color: TEXT, fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em' }}>{b.name}</h3>
                  <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                    color: '#22c55e', display: 'inline-flex', alignItems: 'center', gap: 4,
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }}/>Abierto
                  </span>
                </div>
                <div style={{ color: MUTED, fontSize: 12, marginTop: 2 }}>{b.area}</div>
                <div style={{ color: TEXT, fontSize: 13, marginTop: 8, lineHeight: 1.4 }}>{b.addr}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                  <ClockIcon size={12}/>
                  <span style={{ fontSize: 12, color: MUTED }}>{b.hours}</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', borderTop: `1px solid ${LINE}` }}>
              <button style={{
                flex: 1, padding: '12px', background: 'transparent', color: TEXT,
                border: 'none', borderRight: `1px solid ${LINE}`,
                fontSize: 13, fontWeight: 700, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>Cómo llegar →</button>
              <button onClick={() => window.open('https://wa.me/584121234567', '_blank')} style={{
                flex: 1, padding: '12px', background: 'transparent', color: YELLOW,
                border: 'none',
                fontSize: 13, fontWeight: 800, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}><WhatsIcon size={13} color={YELLOW}/> Pedir aquí</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Social() {
  const posts = [IMG.ig1, IMG.ig2, IMG.ig3, IMG.ig4, IMG.ig5, IMG.ig6];
  return (
    <section style={{ padding: '56px 0 48px', background: BG }}>
      <SectionHeader
        kicker="@minadelshawarma"
        title={<>+50.000 caraqueños<br/>ya son de la <span style={{ color: YELLOW, fontStyle: 'italic' }}>familia</span>.</>}
        subtitle="Síguenos para combos del día, nuevas sucursales y el sazón en vivo."
      />
      <div style={{
        padding: '12px 16px 0',
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6,
      }}>
        {posts.map((src, i) => (
          <div key={i} style={{
            aspectRatio: '1 / 1', borderRadius: 10, overflow: 'hidden', position: 'relative',
            backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.7))',
              display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
              padding: 6, fontSize: 10, color: '#fff', fontWeight: 700,
            }}>
              <span>♥ {[1240, 892, 2103, 540, 1678, 933][i]}</span>
              <span style={{ opacity: 0.8 }}>💬 {[48, 12, 201, 9, 76, 34][i]}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: '18px 16px 0' }}>
        <a href="https://instagram.com/minadelshawarma" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          <button style={{
            width: '100%', padding: '14px 18px',
            background: BG_2, color: TEXT,
            border: `1px solid ${LINE}`, borderRadius: 14,
            fontSize: 14, fontWeight: 700, cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <IgIcon size={16}/> Seguir @minadelshawarma
          </button>
        </a>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section style={{ position: 'relative', padding: '72px 20px 80px', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(140% 80% at 50% 0%, rgba(255,214,10,0.22), transparent 55%), ${BG}`,
      }}/>
      {/* Giant yellow backdrop type */}
      <div style={{
        position: 'absolute', left: -20, right: -20, top: 30,
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 180, letterSpacing: '-0.06em', lineHeight: 0.8,
        color: 'rgba(255,214,10,0.06)',
        whiteSpace: 'nowrap', pointerEvents: 'none',
        transform: 'rotate(-6deg)',
      }}>SHAWARMA</div>

      <div style={{ position: 'relative', textAlign: 'center' }}>
        <Pill style={{ marginBottom: 18 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }}/>
          Abierto · 11:30 AM – 11:00 PM
        </Pill>
        <h2 style={{
          margin: 0, fontFamily: "'Archivo Black', sans-serif",
          fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.04em', color: TEXT,
          textWrap: 'balance',
        }}>¿Listo para <span style={{ color: YELLOW, fontStyle: 'italic' }}>pedir</span>?</h2>
        <p style={{
          margin: '14px auto 26px', maxWidth: 300,
          fontSize: 15, color: 'rgba(245,245,244,0.75)', lineHeight: 1.45,
        }}>Tu shawarma favorito está a un clic. Te respondemos en menos de 2 minutos.</p>
        <CTA full onClick={() => window.open('https://wa.me/584121234567', '_blank')}>
          <WhatsIcon size={18}/> Ordenar ahora
        </CTA>
        <div style={{ marginTop: 14, fontSize: 12, color: MUTED }}>
          También puedes <a href="tel:+584121234567" style={{ color: YELLOW, textDecoration: 'none', fontWeight: 700 }}>llamar al 0412-123.45.67</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: '32px 20px 28px', background: '#07070A', borderTop: `1px solid ${LINE}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <Logo size={40}/>
        <div style={{ lineHeight: 1.1 }}>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 16, color: TEXT, letterSpacing: '0.02em' }}>LA MINA DEL SHAWARMA</div>
          <div style={{ fontSize: 11, color: YELLOW, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, marginTop: 2 }}>Delivery rápido en Caracas</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 8 }}>Horario</div>
          <div style={{ fontSize: 13, color: TEXT, fontWeight: 600, lineHeight: 1.5 }}>Lunes a Domingo</div>
          <div style={{ fontSize: 13, color: YELLOW, fontWeight: 700 }}>11:30 AM – 11:00 PM</div>
        </div>
        <div>
          <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 8 }}>Sucursales</div>
          <div style={{ fontSize: 13, color: TEXT, lineHeight: 1.55 }}>
            Los Palos Grandes<br/>
            La Boyera<br/>
            Cumbres de Curumo
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 22 }}>
        <a href="https://instagram.com/minadelshawarma" target="_blank" rel="noopener noreferrer" style={{
          flex: 1, padding: '12px', borderRadius: 12, textDecoration: 'none',
          background: BG_2, border: `1px solid ${LINE}`,
          color: TEXT, fontSize: 13, fontWeight: 700,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <IgIcon size={14}/> @minadelshawarma
        </a>
        <a href="https://wa.me/584121234567" target="_blank" rel="noopener noreferrer" style={{
          flex: 1, padding: '12px', borderRadius: 12, textDecoration: 'none',
          background: YELLOW, color: '#0B0B0C', fontSize: 13, fontWeight: 800,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <WhatsIcon size={14}/> WhatsApp
        </a>
      </div>

      <div style={{
        paddingTop: 16, borderTop: `1px solid ${LINE}`,
        fontSize: 11, color: MUTED, textAlign: 'center', lineHeight: 1.5,
      }}>
        © 2026 La Mina del Shawarma · Caracas, Venezuela<br/>
        Hecho con <span style={{ color: YELLOW }}>♥</span> y mucho ajo blanco.
      </div>
    </footer>
  );
}

// ───────────────── Sticky bottom bar ─────────────────
function StickyOrder() {
  return (
    <div style={{
      position: 'sticky', bottom: 0, zIndex: 30,
      padding: '10px 14px calc(10px + env(safe-area-inset-bottom, 0px))',
      background: 'linear-gradient(180deg, rgba(11,11,12,0) 0%, rgba(11,11,12,0.95) 30%)',
      backdropFilter: 'blur(10px)',
      display: 'flex', gap: 8, alignItems: 'center',
    }}>
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 12px', borderRadius: 14,
        background: BG_2, border: `1px solid ${LINE}`,
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }}/>
        <div style={{ lineHeight: 1.15 }}>
          <div style={{ fontSize: 11, color: MUTED }}>Delivery activo</div>
          <div style={{ fontSize: 13, color: TEXT, fontWeight: 700 }}>25–35 min</div>
        </div>
      </div>
      <CTA small onClick={() => window.open('https://wa.me/584121234567', '_blank')}>
        <WhatsIcon size={15}/> Pedir
      </CTA>
    </div>
  );
}

// ───────────────── Root ─────────────────
export default function Site() {
  return (
    <div style={{
      background: BG, color: TEXT, minHeight: '100%',
      fontFamily: "'Archivo', 'Inter', -apple-system, system-ui, sans-serif",
      width: '100%',
    }}>
      <TopBar/>
      <Hero/>
      <Marquee/>
      <Products/>
      <WhyUs/>
      <Locations/>
      <Social/>
      <FinalCTA/>
      <Footer/>
      <StickyOrder/>
    </div>
  );
}
