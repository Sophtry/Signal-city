import { useState, useEffect } from "react";

const ARCHETYPE_STYLES = {
  "Chaos Romantic": {
    skin: "#F5C5A3", hair: "#1A0A0A", hairStyle: "wild",
    top: "#C4391A", bottom: "#1A0A20", accent: "#E8C840",
    eye: "#2A1A0A", blush: "#E8907A", lip: "#C4391A",
    bg1: "#1A0010", bg2: "#3A0020", glow: "#C4391A",
    badge: "🔥", detail: "torn fishnets, leather jacket with pins",
  },
  "Underground Prophet": {
    skin: "#C8956A", hair: "#0A0A1A", hairStyle: "shaved",
    top: "#1A1A2A", bottom: "#0A0A1A", accent: "#4A7BC4",
    eye: "#1A2A4A", blush: "#C87A5A", lip: "#7A4A3A",
    bg1: "#0A0A1A", bg2: "#1A1A2A", glow: "#4A7BC4",
    badge: "📼", detail: "oversized hoodie, cassette tape necklace",
  },
  "Archivist Soul": {
    skin: "#E8C8A0", hair: "#5C3010", hairStyle: "bun",
    top: "#8B6B3A", bottom: "#3A2A1A", accent: "#E8C840",
    eye: "#5C3A1A", blush: "#E8A882", lip: "#C4784A",
    bg1: "#1A1208", bg2: "#2A1E10", glow: "#E8C840",
    badge: "📷", detail: "vintage camera, patch-covered bag",
  },
  "Void Aesthete": {
    skin: "#D4B8D4", hair: "#2A0A3A", hairStyle: "straight",
    top: "#1A0A2A", bottom: "#0A0A14", accent: "#8A4ABF",
    eye: "#4A1A6A", blush: "#C89AC8", lip: "#8A4ABF",
    bg1: "#0A0014", bg2: "#1A0A2A", glow: "#8A4ABF",
    badge: "✦", detail: "floaty dark layers, star earrings",
  },
  "Neon Deviant": {
    skin: "#F0C0B0", hair: "#C4001A", hairStyle: "spiky",
    top: "#0A1A3A", bottom: "#1A0A1A", accent: "#FF2D78",
    eye: "#0A1A3A", blush: "#FF8090", lip: "#FF2D78",
    bg1: "#0A001A", bg2: "#1A0030", glow: "#FF2D78",
    badge: "⚡", detail: "platform boots, lightning bolt earring",
  },
  "Nocturnal Seeker": {
    skin: "#C8B0D8", hair: "#0A0A14", hairStyle: "wavy",
    top: "#14142A", bottom: "#0A0A1A", accent: "#4A8ABF",
    eye: "#0A1A3A", blush: "#A882C8", lip: "#6A4A8A",
    bg1: "#04040E", bg2: "#0A0A1E", glow: "#4A8ABF",
    badge: "🌙", detail: "moon charm bracelet, dark velvet",
  },
  "Cinematic Soul": {
    skin: "#E8B890", hair: "#3A1A08", hairStyle: "vintage",
    top: "#2A1A0A", bottom: "#1A0A08", accent: "#C4781A",
    eye: "#3A1A08", blush: "#E89878", lip: "#C4581A",
    bg1: "#140A04", bg2: "#201408", glow: "#C4781A",
    badge: "🎬", detail: "film grain tee, golden hour sunglasses",
  },
  "Rebel Builder": {
    skin: "#C8A060", hair: "#1A0A08", hairStyle: "short",
    top: "#1A2A1A", bottom: "#0A1A0A", accent: "#4ABF4A",
    eye: "#1A3A1A", blush: "#C87848", lip: "#8A4A2A",
    bg1: "#041404", bg2: "#0A1E0A", glow: "#4ABF4A",
    badge: "🔧", detail: "work jacket, DIY pins everywhere",
  },
  "Concert Devotee": {
    skin: "#F0C8B0", hair: "#0A0A0A", hairStyle: "wild",
    top: "#1A0A0A", bottom: "#0A0A0A", accent: "#E8440A",
    eye: "#0A0A14", blush: "#E8906A", lip: "#E8440A",
    bg1: "#140404", bg2: "#200808", glow: "#E8440A",
    badge: "🎟", detail: "band tee, wristbands stacked up",
  },
  "Visual Obsessive": {
    skin: "#E8C0D0", hair: "#1A0820", hairStyle: "asymmetric",
    top: "#200A30", bottom: "#100820", accent: "#E840BF",
    eye: "#2A0A3A", blush: "#E890C0", lip: "#E840BF",
    bg1: "#100020", bg2: "#1A0030", glow: "#E840BF",
    badge: "🎨", detail: "paint-stained oversized blazer",
  },
  "Maximalist Altar": {
    skin: "#F0B898", hair: "#3A0A1A", hairStyle: "curly",
    top: "#2A0A1A", bottom: "#1A0A08", accent: "#E8C840",
    eye: "#3A0A1A", blush: "#E89070", lip: "#C4391A",
    bg1: "#1A0808", bg2: "#2A1008", glow: "#E8C840",
    badge: "👑", detail: "layered necklaces, dramatic sleeves",
  },
};

function DollSVG({ archetype, size = 260 }) {
  const s = ARCHETYPE_STYLES[archetype] || ARCHETYPE_STYLES["Chaos Romantic"];
  const w = size;
  const h = size * 1.5;

  const Hair = () => {
    switch(s.hairStyle) {
      case "wild": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.19} ry={w*.205} fill={s.hair}/>
          <path d={`M${w*.32},${h*.17} C${w*.18},${h*.3} ${w*.2},${h*.5} ${w*.25},${h*.62}`} stroke={s.hair} strokeWidth={w*.072} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.68},${h*.17} C${w*.82},${h*.3} ${w*.8},${h*.5} ${w*.75},${h*.62}`} stroke={s.hair} strokeWidth={w*.072} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.42},${h*.105} C${w*.38},${h*.04} ${w*.44},${h*.02} ${w*.46},${h*.06}`} stroke={s.hair} strokeWidth={w*.04} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.52},${h*.1} C${w*.5},${h*.03} ${w*.55},${h*.015} ${w*.57},${h*.05}`} stroke={s.hair} strokeWidth={w*.038} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.61},${h*.115} C${w*.63},${h*.045} ${w*.67},${h*.04} ${w*.65},${h*.08}`} stroke={s.hair} strokeWidth={w*.036} fill="none" strokeLinecap="round"/>
        </g>
      );
      case "spiky": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.18} ry={w*.2} fill={s.hair}/>
          <polygon points={`${w*.38},${h*.1} ${w*.42},${h*.03} ${w*.46},${h*.1}`} fill={s.hair}/>
          <polygon points={`${w*.46},${h*.09} ${w*.5},${h*.01} ${w*.54},${h*.09}`} fill={s.hair}/>
          <polygon points={`${w*.54},${h*.1} ${w*.58},${h*.03} ${w*.62},${h*.1}`} fill={s.hair}/>
          <path d={`M${w*.32},${h*.17} C${w*.25},${h*.28} ${w*.27},${h*.42} ${w*.3},${h*.52}`} stroke={s.hair} strokeWidth={w*.065} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.68},${h*.17} C${w*.75},${h*.28} ${w*.73},${h*.42} ${w*.7},${h*.52}`} stroke={s.hair} strokeWidth={w*.065} fill="none" strokeLinecap="round"/>
        </g>
      );
      case "straight": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.18} ry={w*.2} fill={s.hair}/>
          <rect x={w*.31} y={h*.16} width={w*.065} height={h*.48} rx={w*.03} fill={s.hair}/>
          <rect x={w*.625} y={h*.16} width={w*.065} height={h*.48} rx={w*.03} fill={s.hair}/>
          <rect x={w*.315} y={h*.08} width={w*.37} height={w*.08} rx={w*.02} fill={s.hair}/>
        </g>
      );
      case "wavy": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.19} ry={w*.21} fill={s.hair}/>
          <path d={`M${w*.31},${h*.2} C${w*.2},${h*.3} ${w*.25},${h*.38} ${w*.2},${h*.46} C${w*.15},${h*.54} ${w*.22},${h*.6} ${w*.24},${h*.66}`} stroke={s.hair} strokeWidth={w*.072} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.69},${h*.2} C${w*.8},${h*.3} ${w*.75},${h*.38} ${w*.8},${h*.46} C${w*.85},${h*.54} ${w*.78},${h*.6} ${w*.76},${h*.66}`} stroke={s.hair} strokeWidth={w*.072} fill="none" strokeLinecap="round"/>
        </g>
      );
      case "shaved": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.17} ry={w*.19} fill={s.hair}/>
          <ellipse cx={w*.32} cy={h*.18} rx={w*.04} ry={w*.1} fill={s.hair} opacity={.35}/>
          <ellipse cx={w*.68} cy={h*.18} rx={w*.04} ry={w*.1} fill={s.hair} opacity={.35}/>
        </g>
      );
      case "bun": return (
        <g>
          <ellipse cx={w*.5} cy={h*.165} rx={w*.18} ry={w*.2} fill={s.hair}/>
          <circle cx={w*.5} cy={h*.082} r={w*.075} fill={s.hair}/>
          <path d={`M${w*.32},${h*.19} C${w*.26},${h*.3} ${w*.28},${h*.44} ${w*.3},${h*.52}`} stroke={s.hair} strokeWidth={w*.055} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.68},${h*.19} C${w*.74},${h*.3} ${w*.72},${h*.44} ${w*.7},${h*.52}`} stroke={s.hair} strokeWidth={w*.055} fill="none" strokeLinecap="round"/>
        </g>
      );
      case "vintage": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.19} ry={w*.21} fill={s.hair}/>
          <path d={`M${w*.31},${h*.18} C${w*.22},${h*.26} ${w*.26},${h*.38} ${w*.28},${h*.5}`} stroke={s.hair} strokeWidth={w*.075} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.69},${h*.18} C${w*.78},${h*.26} ${w*.74},${h*.38} ${w*.72},${h*.5}`} stroke={s.hair} strokeWidth={w*.075} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.33},${h*.13} C${w*.38},${h*.07} ${w*.62},${h*.07} ${w*.67},${h*.13}`} stroke={s.hair} strokeWidth={w*.04} fill="none"/>
        </g>
      );
      case "short": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.18} ry={w*.185} fill={s.hair}/>
          <path d={`M${w*.33},${h*.13} C${w*.3},${h*.07} ${w*.7},${h*.07} ${w*.67},${h*.13}`} stroke={s.hair} strokeWidth={w*.05} fill={s.hair}/>
        </g>
      );
      case "asymmetric": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.18} ry={w*.2} fill={s.hair}/>
          <path d={`M${w*.32},${h*.18} C${w*.22},${h*.32} ${w*.24},${h*.5} ${w*.26},${h*.64}`} stroke={s.hair} strokeWidth={w*.075} fill="none" strokeLinecap="round"/>
          <path d={`M${w*.68},${h*.18} C${w*.72},${h*.25} ${w*.7},${h*.32}`} stroke={s.hair} strokeWidth={w*.065} fill="none" strokeLinecap="round"/>
        </g>
      );
      case "curly": return (
        <g>
          <ellipse cx={w*.5} cy={h*.155} rx={w*.205} ry={w*.225} fill={s.hair}/>
          <circle cx={w*.28} cy={h*.22} r={w*.065} fill={s.hair}/>
          <circle cx={w*.72} cy={h*.22} r={w*.065} fill={s.hair}/>
          <circle cx={w*.25} cy={h*.34} r={w*.055} fill={s.hair}/>
          <circle cx={w*.75} cy={h*.34} r={w*.055} fill={s.hair}/>
          <circle cx={w*.3} cy={h*.45} r={w*.045} fill={s.hair}/>
          <circle cx={w*.7} cy={h*.45} r={w*.045} fill={s.hair}/>
          <circle cx={w*.38} cy={h*.07} r={w*.04} fill={s.hair}/>
          <circle cx={w*.5} cy={h*.055} r={w*.04} fill={s.hair}/>
          <circle cx={w*.62} cy={h*.07} r={w*.04} fill={s.hair}/>
        </g>
      );
      default: return <ellipse cx={w*.5} cy={h*.155} rx={w*.18} ry={w*.2} fill={s.hair}/>;
    }
  };

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={`glow_${archetype?.replace(/\s/g,"_")}`} cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor={s.glow} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={s.glow} stopOpacity="0"/>
        </radialGradient>
        <radialGradient id={`bg_${archetype?.replace(/\s/g,"_")}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={s.bg2}/>
          <stop offset="100%" stopColor={s.bg1}/>
        </radialGradient>
      </defs>

      {/* Background glow circle */}
      <ellipse cx={w*.5} cy={h*.55} rx={w*.45} ry={h*.42} fill={`url(#glow_${archetype?.replace(/\s/g,"_")})`}/>

      {/* BODY — dress/outfit */}
      {/* Skirt / bottom */}
      <path d={`M${w*.3},${h*.62} C${w*.25},${h*.75} ${w*.22},${h*.88} ${w*.2},${h*.98} L${w*.8},${h*.98} C${w*.78},${h*.88} ${w*.75},${h*.75} ${w*.7},${h*.62} Z`} fill={s.bottom}/>
      {/* Outfit accent on skirt */}
      <path d={`M${w*.35},${h*.72} C${w*.4},${h*.78} ${w*.6},${h*.78} ${w*.65},${h*.72}`} stroke={s.accent} strokeWidth={2} fill="none" opacity={.6}/>
      <path d={`M${w*.3},${h*.82} C${w*.38},${h*.88} ${w*.62},${h*.88} ${w*.7},${h*.82}`} stroke={s.accent} strokeWidth={1.5} fill="none" opacity={.4}/>

      {/* Torso */}
      <path d={`M${w*.34},${h*.38} C${w*.32},${h*.5} ${w*.31},${h*.58} ${w*.3},${h*.63} L${w*.7},${h*.63} C${w*.69},${h*.58} ${w*.68},${h*.5} ${w*.66},${h*.38} Z`} fill={s.top}/>
      {/* Collar detail */}
      <path d={`M${w*.42},${h*.38} L${w*.5},${h*.44} L${w*.58},${h*.38}`} stroke={s.accent} strokeWidth={2} fill="none"/>

      {/* Arms */}
      <path d={`M${w*.34},${h*.39} C${w*.28},${h*.44} ${w*.24},${h*.52} ${w*.26},${h*.62}`} stroke={s.skin} strokeWidth={w*.072} fill="none" strokeLinecap="round"/>
      <path d={`M${w*.66},${h*.39} C${w*.72},${h*.44} ${w*.76},${h*.52} ${w*.74},${h*.62}`} stroke={s.skin} strokeWidth={w*.072} fill="none" strokeLinecap="round"/>
      {/* Sleeve cuffs */}
      <circle cx={w*.265} cy={h*.625} r={w*.038} fill={s.accent} opacity={.8}/>
      <circle cx={w*.735} cy={h*.625} r={w*.038} fill={s.accent} opacity={.8}/>

      {/* Legs */}
      <path d={`M${w*.38},${h*.97} L${w*.36},${h*1.34}`} stroke={s.skin} strokeWidth={w*.072} strokeLinecap="round"/>
      <path d={`M${w*.62},${h*.97} L${w*.64},${h*1.34}`} stroke={s.skin} strokeWidth={w*.072} strokeLinecap="round"/>
      {/* Boots */}
      <rect x={w*.31} y={h*1.3} width={w*.1} height={w*.1} rx={w*.02} fill={s.hair}/>
      <rect x={w*.59} y={h*1.3} width={w*.1} height={w*.1} rx={w*.02} fill={s.hair}/>
      {/* Boot shine */}
      <rect x={w*.315} y={h*1.305} width={w*.025} height={w*.04} rx={w*.01} fill="white" opacity={.25}/>
      <rect x={w*.595} y={h*1.305} width={w*.025} height={w*.04} rx={w*.01} fill="white" opacity={.25}/>

      {/* NECK */}
      <rect x={w*.455} y={h*.325} width={w*.09} height={w*.075} rx={w*.025} fill={s.skin}/>

      {/* HEAD */}
      <ellipse cx={w*.5} cy={h*.225} rx={w*.175} ry={w*.195} fill={s.skin}/>

      {/* Hair (on top of head) */}
      <Hair/>

      {/* Ears */}
      <ellipse cx={w*.325} cy={h*.225} rx={w*.028} ry={w*.038} fill={s.skin}/>
      <ellipse cx={w*.675} cy={h*.225} rx={w*.028} ry={w*.038} fill={s.skin}/>
      {/* Earring */}
      <circle cx={w*.675} cy={h*.245} r={w*.018} fill={s.accent}/>
      <circle cx={w*.325} cy={h*.245} r={w*.014} fill={s.accent} opacity={.7}/>

      {/* FACE */}
      {/* Eyes — large anime style */}
      <ellipse cx={w*.42} cy={h*.215} rx={w*.048} ry={w*.055} fill="white"/>
      <ellipse cx={w*.58} cy={h*.215} rx={w*.048} ry={w*.055} fill="white"/>
      <ellipse cx={w*.422} cy={h*.22} rx={w*.034} ry={w*.042} fill={s.eye}/>
      <ellipse cx={w*.578} cy={h*.22} rx={w*.034} ry={w*.042} fill={s.eye}/>
      {/* Pupils */}
      <circle cx={w*.428} cy={h*.222} r={w*.018} fill="#0A0408"/>
      <circle cx={w*.572} cy={h*.222} r={w*.018} fill="#0A0408"/>
      {/* Eye shine */}
      <circle cx={w*.437} cy={h*.212} r={w*.009} fill="white"/>
      <circle cx={w*.581} cy={h*.212} r={w*.009} fill="white"/>
      {/* Eye outline */}
      <ellipse cx={w*.42} cy={h*.215} rx={w*.048} ry={w*.055} fill="none" stroke="#1A0A08" strokeWidth={1.5}/>
      <ellipse cx={w*.58} cy={h*.215} rx={w*.048} ry={w*.055} fill="none" stroke="#1A0A08" strokeWidth={1.5}/>
      {/* Eyelashes top */}
      <path d={`M${w*.375},${h*.195} C${w*.39},${h*.182} ${w*.44},${h*.178} ${w*.465},${h*.188}`} stroke="#1A0A08" strokeWidth={2.2} fill="none" strokeLinecap="round"/>
      <path d={`M${w*.535},${h*.188} C${w*.56},${h*.178} ${w*.61},${h*.182} ${w*.625},${h*.195}`} stroke="#1A0A08" strokeWidth={2.2} fill="none" strokeLinecap="round"/>

      {/* Eyebrows */}
      <path d={`M${w*.375},${h*.185} C${w*.395},${h*.175} ${w*.44},${h*.174} ${w*.458},${h*.18}`} stroke="#1A0A08" strokeWidth={2} fill="none" strokeLinecap="round"/>
      <path d={`M${w*.542},${h*.18} C${w*.56},${h*.174} ${w*.605},${h*.175} ${w*.625},${h*.185}`} stroke="#1A0A08" strokeWidth={2} fill="none" strokeLinecap="round"/>

      {/* Blush */}
      <ellipse cx={w*.36} cy={h*.245} rx={w*.038} ry={w*.022} fill={s.blush} opacity={.55}/>
      <ellipse cx={w*.64} cy={h*.245} rx={w*.038} ry={w*.022} fill={s.blush} opacity={.55}/>

      {/* Nose */}
      <path d={`M${w*.49},${h*.238} C${w*.5},${h*.244} ${w*.51},${h*.238}`} stroke={s.blush} strokeWidth={1.4} fill="none" strokeLinecap="round" opacity={.7}/>

      {/* Mouth */}
      <path d={`M${w*.44},${h*.265} C${w*.47},${h*.278} ${w*.53},${h*.278} ${w*.56},${h*.265}`} stroke={s.lip} strokeWidth={2} fill="none" strokeLinecap="round"/>
      <path d={`M${w*.455},${h*.272} C${w*.48},${h*.282} ${w*.52},${h*.282} ${w*.545},${h*.272}`} fill={s.lip} opacity={.6}/>

      {/* Necklace accent */}
      <path d={`M${w*.43},${h*.345} C${w*.47},${h*.36} ${w*.53},${h*.36} ${w*.57},${h*.345}`} stroke={s.accent} strokeWidth={1.8} fill="none" opacity={.8}/>
      <circle cx={w*.5} cy={h*.363} r={w*.016} fill={s.accent} opacity={.9}/>

      {/* Badge / icon */}
      <text x={w*.78} y={h*.13} fontSize={w*.1} textAnchor="middle">{ARCHETYPE_STYLES[archetype]?.badge}</text>
    </svg>
  );
}

const ALL_ARCHETYPES = Object.keys(ARCHETYPE_STYLES);

export default function DollShowcase({ initialArchetype = "Chaos Romantic", onBack, showPicker = true }) {
  const [selected, setSelected] = useState(initialArchetype);
  const s = ARCHETYPE_STYLES[selected] || ARCHETYPE_STYLES["Chaos Romantic"];

  useEffect(() => {
    if (ARCHETYPE_STYLES[initialArchetype]) setSelected(initialArchetype);
  }, [initialArchetype]);

  return (
    <div style={{
      minHeight: "100vh",
      background: s.bg1,
      backgroundImage: `radial-gradient(ellipse at 30% 40%, ${s.glow}22 0%, transparent 55%), radial-gradient(ellipse at 70% 70%, ${s.bg2} 0%, ${s.bg1} 100%)`,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "flex-start",
      padding: "32px 20px 48px",
      transition: "background 0.6s ease",
      fontFamily: "'Georgia', serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=EB+Garamond:ital,wght@0,400;1,400&display=swap');
        @keyframes sway { 0%,100%{transform:translateY(0) rotate(-1deg)} 50%{transform:translateY(-8px) rotate(1deg)} }
        @keyframes glow { 0%,100%{filter:drop-shadow(0 0 8px var(--glow))} 50%{filter:drop-shadow(0 0 22px var(--glow))} }
        .archetype-pill:hover { opacity: 1 !important; transform: scale(1.06) !important; }
        .archetype-pill.active { opacity: 1 !important; }
      `}</style>

      {/* Scanlines */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:99,
        background:"repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 4px)" }}/>

      {onBack && (
        <button onClick={onBack} style={{
          position:"fixed", top:16, left:20, zIndex:100,
          background:"rgba(0,0,0,0.7)", color:s.accent,
          border:`1px solid ${s.accent}44`, padding:"8px 18px",
          fontFamily:"'Bebas Neue', sans-serif", fontSize:14,
          letterSpacing:"0.2em", cursor:"pointer",
        }}>
          ← BACK
        </button>
      )}

      {/* Title */}
      <div style={{ textAlign:"center", marginBottom:8, zIndex:10 }}>
        <div style={{ fontSize:10, letterSpacing:"0.42em", color:s.accent, fontFamily:"'EB Garamond', serif", marginBottom:8, opacity:.8 }}>
          SIGNAL CITY FM — DOLL REGISTRY
        </div>
        <h1 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"clamp(40px,7vw,72px)", color:"#F0E2C8", letterSpacing:"0.04em", lineHeight:1, margin:0 }}>
          YOUR <span style={{ color:s.accent, textShadow:`0 0 30px ${s.glow}` }}>SIGNAL</span> DOLL
        </h1>
      </div>

      {/* Archetype pills */}
      {showPicker && <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center", maxWidth:700, marginBottom:32, zIndex:10 }}>
        {ALL_ARCHETYPES.map(a => (
          <button key={a} className={`archetype-pill${selected===a?" active":""}`}
            onClick={() => setSelected(a)}
            style={{
              background: selected===a ? ARCHETYPE_STYLES[a].accent : "transparent",
              color: selected===a ? "#F0E2C8" : ARCHETYPE_STYLES[a].accent,
              border:`1.5px solid ${ARCHETYPE_STYLES[a].accent}`,
              padding:"5px 14px", borderRadius:0,
              fontFamily:"'EB Garamond', serif", fontSize:13,
              cursor:"pointer", opacity: selected===a ? 1 : 0.55,
              transition:"all 0.2s", letterSpacing:"0.08em",
            }}>
            {ARCHETYPE_STYLES[a].badge} {a}
          </button>
        ))}
      </div>}

      {/* Main card */}
      <div style={{
        display:"flex", flexDirection:"column", alignItems:"center",
        background:`linear-gradient(160deg, ${s.bg2}EE, ${s.bg1}EE)`,
        border:`2px solid ${s.accent}44`,
        boxShadow:`0 0 60px ${s.glow}33, inset 0 0 30px ${s.glow}08`,
        padding:"40px 48px 36px",
        maxWidth:460, width:"100%",
        position:"relative", zIndex:10,
        transition:"all 0.5s ease",
      }}>
        {/* Corner accents */}
        <div style={{ position:"absolute", top:-2, left:-2, width:18, height:18, borderTop:`3px solid ${s.accent}`, borderLeft:`3px solid ${s.accent}` }}/>
        <div style={{ position:"absolute", top:-2, right:-2, width:18, height:18, borderTop:`3px solid ${s.accent}`, borderRight:`3px solid ${s.accent}` }}/>
        <div style={{ position:"absolute", bottom:-2, left:-2, width:18, height:18, borderBottom:`3px solid ${s.accent}`, borderLeft:`3px solid ${s.accent}` }}/>
        <div style={{ position:"absolute", bottom:-2, right:-2, width:18, height:18, borderBottom:`3px solid ${s.accent}`, borderRight:`3px solid ${s.accent}` }}/>

        {/* Doll */}
        <div style={{
          animation:"sway 4s ease-in-out infinite",
          "--glow": s.glow,
          filter:`drop-shadow(0 0 14px ${s.glow}88)`,
          marginBottom:8,
        }}>
          <DollSVG archetype={selected} size={220}/>
        </div>

        {/* Name */}
        <h2 style={{
          fontFamily:"'Bebas Neue', sans-serif",
          fontSize:"clamp(28px,5vw,44px)",
          color:"#F0E2C8",
          letterSpacing:"0.05em", margin:"0 0 4px",
          textShadow:`0 0 20px ${s.glow}`,
        }}>
          {selected}
        </h2>

        {/* Detail line */}
        <p style={{
          fontFamily:"'EB Garamond', serif", fontStyle:"italic",
          fontSize:14, color:s.accent, opacity:.85,
          margin:"0 0 18px", textAlign:"center", letterSpacing:"0.06em",
        }}>
          {s.detail}
        </p>

        {/* Color palette dots */}
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          {[s.skin, s.hair, s.top, s.bottom, s.accent].map((c, i) => (
            <div key={i} style={{ width:16, height:16, borderRadius:"50%", background:c, border:"1px solid rgba(255,255,255,0.15)" }}/>
          ))}
        </div>
      </div>

      {showPicker && <p style={{
        fontFamily:"'EB Garamond', serif", fontStyle:"italic",
        fontSize:13, color:"#5C4030", marginTop:24, zIndex:10,
        letterSpacing:"0.08em",
      }}>
        click an archetype to meet your doll
      </p>}
    </div>
  );
}
