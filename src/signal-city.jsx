import { useState, useEffect } from "react";

// ── ARCHETYPE DATA ──
const ARCHETYPES = {
  "The Dionysian": {
    subtitle: "god of sacred frenzy & beautiful ruin",
    philosophy: "Nietzsche's chaos-as-creation — ecstasy as the only honest truth",
    designer: "Vivienne Westwood",
    look: "Wine-dark tartan corset, asymmetric mini-crini, rocking horse platforms",
    glow: "#c43030", accent: "#e8c840", bg: "#180008",
    badge: "𝛀", neighborhood: "The Bacchic Quarter",
  },
  "The Apollonian": {
    subtitle: "architect of light & perfect form",
    philosophy: "Nietzsche's Apollonian order — beauty as discipline, clarity as grace",
    designer: "Prada SS96",
    look: "Ivory shift dress, Peter Pan collar, kitten heels, odd socks",
    glow: "#4a7bc4", accent: "#e8c840", bg: "#04080f",
    badge: "☀", neighborhood: "The Solar Meridian",
  },
  "The Hermetic": {
    subtitle: "walker between worlds, keeper of thresholds",
    philosophy: "Hermes Trismegistus — as above so below, hidden knowledge as currency",
    designer: "Galliano for Dior",
    look: "Newsprint bias slip, cowl back, ostrich feather mules",
    glow: "#8a4abf", accent: "#c882e8", bg: "#06000f",
    badge: "☿", neighborhood: "The Liminal District",
  },
  "The Stoic": {
    subtitle: "immovable witness to the burning world",
    philosophy: "Marcus Aurelius — amor fati, the observer who chose presence over escape",
    designer: "Jil Sander",
    look: "Oversized camel coat, wide-leg trousers, flat lace-ups",
    glow: "#5abf3a", accent: "#a8e878", bg: "#020a02",
    badge: "⊕", neighborhood: "The Granite Garden",
  },
  "The Platonic": {
    subtitle: "chasing the form behind the shadow",
    philosophy: "Plato's cave — the one who saw the light and cannot unsee it",
    designer: "Westwood Anglomania",
    look: "Portrait corset, puffed sleeves, floor-length tartan kilt",
    glow: "#e87a20", accent: "#f0a840", bg: "#0f0600",
    badge: "△", neighborhood: "The Upper Cave",
  },
  "The Erotics": {
    subtitle: "devotee of beautiful, ruinous longing",
    philosophy: "Plato's Symposium — Eros as the path that reveals the divine through desire",
    designer: "Galliano SS2004",
    look: "Silk charmeuse bias gown, feathered hem, bare back",
    glow: "#e8204a", accent: "#ff5888", bg: "#0f0008",
    badge: "♡", neighborhood: "The Rose Labyrinth",
  },
  "The Katabatic": {
    subtitle: "the one who descended and chose to stay",
    philosophy: "Orpheus, Persephone — those who know the underworld personally",
    designer: "Helmut Lang",
    look: "Sheer nylon dress over slip, platform mary janes",
    glow: "#4a6abf", accent: "#7088e8", bg: "#02020c",
    badge: "↓", neighborhood: "The Styx Corridor",
  },
  "The Socratic": {
    subtitle: "the one whose questions break open the room",
    philosophy: "The examined life — the beautiful, relentless pest of truth",
    designer: "Westwood World's End",
    look: "Deconstructed tartan blazer, bondage trousers, Orb pendant",
    glow: "#c8a840", accent: "#e8d060", bg: "#080608",
    badge: "?", neighborhood: "The Agora Underground",
  },
};

// ── BLYTHE DOLL ──
// True Blythe: huge round head, face LOW on head, BIG eyes, tiny body, designer outfit
function BlytheDoll({ name, size = 280 }) {
  const a = ARCHETYPES[name];
  if (!a) return null;

  // Palette per archetype
  const SKINS = {
    "The Dionysian":  { skin:"#f2c5a5", hair:"#1a0505", eye:"#3a6a3a", lip:"#c43a3a", blush:"#e87a6a", outfit1:"#8b1a1a", outfit2:"#4a0a10", tartan1:"#c8a030", tartan2:"#1a1a6a", stocking:"#e8c0b8", boot:"#1a0a0a", glassesOn:false },
    "The Apollonian": { skin:"#f5dab8", hair:"#d4a050", eye:"#4a8abf", lip:"#c4784a", blush:"#e8b080", outfit1:"#2a3a6b", outfit2:"#1a2848", stocking:"#d0ccc0", boot:"#2a2a3a", glassesOn:false },
    "The Hermetic":   { skin:"#ead0f0", hair:"#180828", eye:"#6a2a9a", lip:"#8a4abf", blush:"#c8a0d8", outfit1:"#e8e0d8", outfit2:"#c8c0b8", stocking:"#b890d0", boot:"#1a0a2a", glassesOn:true, glassColor:"#8a4abf" },
    "The Stoic":      { skin:"#d4a878", hair:"#2a1808", eye:"#4a6a3a", lip:"#8a5030", blush:"#c87848", outfit1:"#2a3020", outfit2:"#1a2018", stocking:"#a09878", boot:"#1a1a10", glassesOn:false },
    "The Platonic":   { skin:"#f0d0a0", hair:"#c87830", eye:"#8a5a20", lip:"#c4681a", blush:"#e8a870", outfit1:"#5a2a0a", outfit2:"#8a3810", tartan1:"#e8a030", tartan2:"#1a401a", stocking:"#e8d0a0", boot:"#3a1808", glassesOn:false },
    "The Erotics":    { skin:"#f5c8c0", hair:"#8a0010", eye:"#2a0a2a", lip:"#e8204a", blush:"#f08090", outfit1:"#f0d8c8", outfit2:"#e0c0b0", stocking:"#f0c8d8", boot:"#1a0010", glassesOn:false },
    "The Katabatic":  { skin:"#d0c0e0", hair:"#0a0a14", eye:"#2a2a6a", lip:"#6a4a8a", blush:"#9870b8", outfit1:"#101020", outfit2:"#080818", stocking:"#8878a8", boot:"#080818", glassesOn:true, glassColor:"#4a6abf" },
    "The Socratic":   { skin:"#e8d0b8", hair:"#2a1830", eye:"#5a4a30", lip:"#a06040", blush:"#c89870", outfit1:"#8a3010", outfit2:"#5a1a08", tartan1:"#c8a840", tartan2:"#1a1a2a", stocking:"#c8b898", boot:"#1a0e20", glassesOn:true, glassColor:"#c8a840" },
  };

  const p = SKINS[name] || SKINS["The Apollonian"];
  const W = size;
  const H = size * 1.68;
  const id = name.replace(/\W/g,"_");

  // Head center — big, round, positioned high
  const HX = W * 0.5;
  const HY = H * 0.31;
  const HR = W * 0.285; // head radius (nearly square, very round)

  const hasTartan = !!p.tartan1;

  // Outfit renderer per designer
  const Outfit = () => {
    if (a.designer === "Vivienne Westwood") {
      return (
        <g>
          {/* Corset bodice */}
          <path d={`M${W*.33},${H*.6} L${W*.3},${H*.73} L${W*.7},${H*.73} L${W*.67},${H*.6} Z`} fill={p.outfit1}/>
          {/* Corset boning lines */}
          {[.38,.44,.5,.56,.62].map((x,i)=>(
            <line key={i} x1={W*x} y1={H*.61} x2={W*x} y2={H*.72} stroke={p.tartan1||"#c8a030"} strokeWidth={.8} opacity={.5}/>
          ))}
          {/* Corset top curve */}
          <path d={`M${W*.33},${H*.6} Q${W*.42},${H*.565} ${W*.5},${H*.57} Q${W*.58},${H*.565} ${W*.67},${H*.6}`} stroke={p.tartan1||"#c8a030"} strokeWidth={1.5} fill="none"/>
          {/* Lacing ribbon */}
          <line x1={W*.5} y1={H*.61} x2={W*.5} y2={H*.72} stroke={p.tartan1||"#e8c840"} strokeWidth={1.5} strokeDasharray="3,2"/>
          {/* Mini-crini skirt — bell shape */}
          <path d={`M${W*.3},${H*.73} Q${W*.18},${H*.88} ${W*.15},${H*1.0} L${W*.85},${H*1.0} Q${W*.82},${H*.88} ${W*.7},${H*.73} Z`} fill={p.outfit2}/>
          {/* Tartan lines on skirt */}
          {hasTartan && <>
            {[.22,.3,.38,.46,.54,.62,.7,.78].map((x,i)=>(
              <line key={`v${i}`} x1={W*x} y1={H*.74} x2={W*(x-.04)} y2={H*1.0} stroke={p.tartan1} strokeWidth={1.2} opacity={.35}/>
            ))}
            {[.78,.84,.9,.96].map((y,i)=>(
              <path key={`h${i}`} d={`M${W*.16},${H*y} Q${W*.5},${H*(y+.01)} ${W*.84},${H*y}`} stroke={p.tartan2} strokeWidth={1} fill="none" opacity={.3}/>
            ))}
          </>}
          {/* Platform base */}
          <rect x={W*.3} y={H*1.38} width={W*.13} height={W*.055} rx={W*.01} fill={p.boot}/>
          <rect x={W*.57} y={H*1.38} width={W*.13} height={W*.055} rx={W*.01} fill={p.boot}/>
          {/* Platform thick sole highlight */}
          <rect x={W*.3} y={H*1.41} width={W*.13} height={W*.02} rx={0} fill="white" opacity={.12}/>
          <rect x={W*.57} y={H*1.41} width={W*.13} height={W*.02} rx={0} fill="white" opacity={.12}/>
        </g>
      );
    }
    if (a.designer === "John Galliano") {
      return (
        <g>
          {/* Bias-cut slip — asymmetric hem */}
          <path d={`M${W*.35},${H*.58} C${W*.32},${H*.72} ${W*.28},${H*.88} ${W*.24},${H*1.0} L${W*.82},${H*.96} C${W*.76},${H*.84} ${W*.7},${H*.72} ${W*.65},${H*.58} Z`} fill={p.outfit1}/>
          {/* Newsprint texture lines */}
          {[0,1,2,3,4,5,6,7,8].map(i=>(
            <path key={i} d={`M${W*.28+i*W*.05},${H*.6} L${W*.26+i*W*.05},${H*.98}`} stroke={p.outfit2} strokeWidth={.7} opacity={.25}/>
          ))}
          {[.65,.7,.75,.8,.86,.91].map((y,i)=>(
            <path key={`h${i}`} d={`M${W*.26},${H*y} L${W*.79},${H*(y-.02)}`} stroke={p.outfit2} strokeWidth={.6} opacity={.2}/>
          ))}
          {/* Bias slip straps */}
          <line x1={W*.41} y1={H*.58} x2={W*.4} y2={H*.52} stroke={p.outfit1} strokeWidth={2.5} strokeLinecap="round"/>
          <line x1={W*.59} y1={H*.58} x2={W*.6} y2={H*.52} stroke={p.outfit1} strokeWidth={2.5} strokeLinecap="round"/>
          {/* Feather hem suggestion */}
          {[.26,.31,.36,.41,.46,.51,.56,.61,.66,.71,.76].map((x,i)=>(
            <path key={i} d={`M${W*x},${H*(i%2===0?1.0:.98)} C${W*(x-.01)},${H*1.04} ${W*(x+.01)},${H*1.06} ${W*x},${H*1.03}`} stroke={p.outfit1} strokeWidth={1.5} fill="none" opacity={.6} strokeLinecap="round"/>
          ))}
          {/* Mules */}
          <path d={`M${W*.31},${H*1.38} C${W*.33},${H*1.36} ${W*.41},${H*1.35} ${W*.43},${H*1.38}`} stroke={p.boot} strokeWidth={W*.045} fill="none" strokeLinecap="round"/>
          <path d={`M${W*.57},${H*1.38} C${W*.59},${H*1.36} ${W*.67},${H*1.35} ${W*.69},${H*1.38}`} stroke={p.boot} strokeWidth={W*.045} fill="none" strokeLinecap="round"/>
          <line x1={W*.42} y1={H*1.38} x2={W*.415} y2={H*1.44} stroke={p.boot} strokeWidth={W*.022} strokeLinecap="round"/>
          <line x1={W*.585} y1={H*1.38} x2={W*.582} y2={H*1.44} stroke={p.boot} strokeWidth={W*.022} strokeLinecap="round"/>
        </g>
      );
    }
    // Prada
    return (
      <g>
        {/* Clean shift or structured coat */}
        <path d={`M${W*.32},${H*.59} L${W*.3},${H*1.0} L${W*.7},${H*1.0} L${W*.68},${H*.59} Z`} fill={p.outfit1}/>
        {/* Single seam detail */}
        <line x1={W*.5} y1={H*.6} x2={W*.5} y2={H*.99} stroke={p.outfit2} strokeWidth={1.2} opacity={.4}/>
        {/* Collar */}
        <path d={`M${W*.4},${H*.59} L${W*.44},${H*.65} L${W*.5},${H*.63} L${W*.56},${H*.65} L${W*.6},${H*.59}`} fill={p.outfit2}/>
        {/* Single odd button */}
        <circle cx={W*.5} cy={H*.71} r={W*.018} fill={a.accent} opacity={.9}/>
        {/* Prada triangle logo suggestion */}
        <polygon points={`${W*.48},${H*.8} ${W*.5},${H*.77} ${W*.52},${H*.8}`} fill={a.accent} opacity={.5}/>
        {/* Flat shoes */}
        <ellipse cx={W*.375} cy={H*1.39} rx={W*.072} ry={W*.032} fill={p.boot}/>
        <ellipse cx={W*.625} cy={H*1.39} rx={W*.072} ry={W*.032} fill={p.boot}/>
        <path d={`M${W*.34},${H*1.37} C${W*.36},${H*1.362} ${W*.39},${H*1.36}`} stroke={a.accent} strokeWidth={1.4} fill="none" opacity={.6} strokeLinecap="round"/>
        <path d={`M${W*.61},${H*1.37} C${W*.63},${H*1.362} ${W*.66},${H*1.36}`} stroke={a.accent} strokeWidth={1.4} fill="none" opacity={.6} strokeLinecap="round"/>
      </g>
    );
  };

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{overflow:"visible", display:"block"}}>
      <defs>
        <radialGradient id={`sg${id}`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fff" stopOpacity=".18"/>
          <stop offset="100%" stopColor="#000" stopOpacity=".06"/>
        </radialGradient>
        <radialGradient id={`hg${id}`} cx="45%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#fff" stopOpacity=".12"/>
          <stop offset="100%" stopColor="#000" stopOpacity=".1"/>
        </radialGradient>
        <filter id={`glow${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* ── LEGS / STOCKINGS ── */}
      <line x1={W*.41} y1={H*.99} x2={W*.38} y2={H*1.39} stroke={p.stocking} strokeWidth={W*.075} strokeLinecap="round"/>
      <line x1={W*.59} y1={H*.99} x2={W*.62} y2={H*1.39} stroke={p.stocking} strokeWidth={W*.075} strokeLinecap="round"/>

      {/* ── OUTFIT ── */}
      <Outfit/>

      {/* ── ARMS — short, stiff, doll-like ── */}
      <path d={`M${W*.33},${H*.6} C${W*.25},${H*.65} ${W*.22},${H*.74} ${W*.24},${H*.81}`} stroke={p.outfit1} strokeWidth={W*.082} fill="none" strokeLinecap="round"/>
      <path d={`M${W*.67},${H*.6} C${W*.75},${H*.65} ${W*.78},${H*.74} ${W*.76},${H*.81}`} stroke={p.outfit1} strokeWidth={W*.082} fill="none" strokeLinecap="round"/>
      {/* Tiny hands */}
      <ellipse cx={W*.236} cy={H*.818} rx={W*.038} ry={W*.03} fill={p.skin}/>
      <ellipse cx={W*.764} cy={H*.818} rx={W*.038} ry={W*.03} fill={p.skin}/>

      {/* ── NECK ── */}
      <rect x={W*.44} y={H*.434} width={W*.12} height={H*.15} rx={W*.015} fill={p.skin}/>

      {/* ── HAIR — full coverage, unique per archetype ── */}
      {name === "The Dionysian" ? (
        <g>
          <ellipse cx={HX} cy={HY-HR*0.1} rx={HR*1.1} ry={HR*1.08} fill={p.hair}/>
          <path d={`M${HX-HR*1.0},${HY-HR*0.6} C${W*.04},${H*.34} ${W*.09},${H*.5} ${W*.04},${H*.63} C${W*.0},${H*.74} ${W*.07},${H*.84} ${W*.09},${H*.98}`} stroke={p.hair} strokeWidth={W*.2} fill="none" strokeLinecap="round"/>
          <path d={`M${HX-HR*0.8},${HY-HR*0.78} C${W*.1},${H*.33} ${W*.15},${H*.49} ${W*.1},${H*.62} C${W*.06},${H*.73} ${W*.13},${H*.83} ${W*.15},${H*.96}`} stroke={p.hair} strokeWidth={W*.16} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*1.0},${HY-HR*0.6} C${W*.96},${H*.34} ${W*.91},${H*.5} ${W*.96},${H*.63} C${W*1.0},${H*.74} ${W*.93},${H*.84} ${W*.91},${H*.98}`} stroke={p.hair} strokeWidth={W*.2} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.8},${HY-HR*0.78} C${W*.9},${H*.33} ${W*.85},${H*.49} ${W*.9},${H*.62} C${W*.94},${H*.73} ${W*.87},${H*.83} ${W*.85},${H*.96}`} stroke={p.hair} strokeWidth={W*.16} fill="none" strokeLinecap="round"/>
        </g>
      ) : name === "The Apollonian" ? (
        <g>
          <ellipse cx={HX} cy={HY-HR*0.1} rx={HR*1.05} ry={HR*1.06} fill={p.hair}/>
          <path d={`M${HX-HR*0.95},${HY-HR*0.68} C${W*.09},${H*.32} ${W*.07},${H*.52} ${W*.1},${H*.72} C${W*.11},${H*.84} ${W*.14},${H*.96} ${W*.15},${H*1.08}`} stroke={p.hair} strokeWidth={W*.18} fill="none" strokeLinecap="round"/>
          <path d={`M${HX-HR*0.75},${HY-HR*0.84} C${W*.15},${H*.31} ${W*.13},${H*.51} ${W*.16},${H*.71} C${W*.17},${H*.82} ${W*.2},${H*.94} ${W*.21},${H*1.06}`} stroke={p.hair} strokeWidth={W*.13} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.95},${HY-HR*0.68} C${W*.91},${H*.32} ${W*.93},${H*.52} ${W*.9},${H*.72} C${W*.89},${H*.84} ${W*.86},${H*.96} ${W*.85},${H*1.08}`} stroke={p.hair} strokeWidth={W*.18} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.75},${HY-HR*0.84} C${W*.85},${H*.31} ${W*.87},${H*.51} ${W*.84},${H*.71} C${W*.83},${H*.82} ${W*.8},${H*.94} ${W*.79},${H*1.06}`} stroke={p.hair} strokeWidth={W*.13} fill="none" strokeLinecap="round"/>
        </g>
      ) : name === "The Hermetic" ? (
        <g>
          <ellipse cx={HX-HR*0.1} cy={HY-HR*0.08} rx={HR*1.1} ry={HR*1.06} fill={p.hair}/>
          <path d={`M${HX-HR*1.0},${HY-HR*0.64} C${W*.06},${H*.32} ${W*.05},${H*.5} ${W*.08},${H*.68} C${W*.09},${H*.8} ${W*.13},${H*.92} ${W*.15},${H*1.04}`} stroke={p.hair} strokeWidth={W*.2} fill="none" strokeLinecap="round"/>
          <path d={`M${HX-HR*0.8},${HY-HR*0.8} C${W*.13},${H*.31} ${W*.12},${H*.49} ${W*.15},${H*.67} C${W*.16},${H*.78} ${W*.19},${H*.9} ${W*.21},${H*1.02}`} stroke={p.hair} strokeWidth={W*.15} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.95},${HY-HR*0.66} C${W*.9},${H*.32} ${W*.91},${H*.5} ${W*.88},${H*.68} C${W*.87},${H*.8} ${W*.84},${H*.9} ${W*.82},${H*1.0}`} stroke={p.hair} strokeWidth={W*.16} fill="none" strokeLinecap="round"/>
        </g>
      ) : name === "The Stoic" ? (
        <g>
          <ellipse cx={HX} cy={HY-HR*0.1} rx={HR*1.06} ry={HR*1.06} fill={p.hair}/>
          <path d={`M${HX-HR*0.96},${HY-HR*0.66} C${W*.08},${H*.33} ${W*.11},${H*.49} ${W*.13},${H*.65} C${W*.14},${H*.77} ${W*.17},${H*.87} ${W*.19},${H*.97}`} stroke={p.hair} strokeWidth={W*.17} fill="none" strokeLinecap="round"/>
          <path d={`M${HX-HR*0.76},${HY-HR*0.82} C${W*.15},${H*.32} ${W*.17},${H*.48} ${W*.19},${H*.63} C${W*.2},${H*.74} ${W*.22},${H*.84} ${W*.24},${H*.93}`} stroke={p.hair} strokeWidth={W*.12} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.96},${HY-HR*0.66} C${W*.92},${H*.33} ${W*.89},${H*.49} ${W*.87},${H*.65} C${W*.86},${H*.77} ${W*.83},${H*.87} ${W*.81},${H*.97}`} stroke={p.hair} strokeWidth={W*.17} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.76},${HY-HR*0.82} C${W*.85},${H*.32} ${W*.83},${H*.48} ${W*.81},${H*.63} C${W*.8},${H*.74} ${W*.78},${H*.84} ${W*.76},${H*.93}`} stroke={p.hair} strokeWidth={W*.12} fill="none" strokeLinecap="round"/>
        </g>
      ) : name === "The Platonic" ? (
        <g>
          <ellipse cx={HX} cy={HY-HR*0.15} rx={HR*1.08} ry={HR*1.1} fill={p.hair}/>
          <ellipse cx={HX} cy={HY-HR*1.05} rx={HR*0.55} ry={HR*0.38} fill={p.hair}/>
          <path d={`M${HX-HR*1.0},${HY-HR*0.58} C${W*.06},${H*.35} ${W*.1},${H*.52} ${W*.12},${H*.7} C${W*.13},${H*.82} ${W*.15},${H*.94} ${W*.17},${H*1.06}`} stroke={p.hair} strokeWidth={W*.19} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*1.0},${HY-HR*0.58} C${W*.94},${H*.35} ${W*.9},${H*.52} ${W*.88},${H*.7} C${W*.87},${H*.82} ${W*.85},${H*.94} ${W*.83},${H*1.06}`} stroke={p.hair} strokeWidth={W*.19} fill="none" strokeLinecap="round"/>
        </g>
      ) : name === "The Erotics" ? (
        <g>
          <ellipse cx={HX} cy={HY-HR*0.1} rx={HR*1.06} ry={HR*1.06} fill={p.hair}/>
          <path d={`M${HX-HR*0.96},${HY-HR*0.67} C${W*.09},${H*.31} ${W*.08},${H*.51} ${W*.11},${H*.74} C${W*.12},${H*.88} ${W*.16},${H*1.0} ${W*.17},${H*1.14}`} stroke={p.hair} strokeWidth={W*.19} fill="none" strokeLinecap="round"/>
          <path d={`M${HX-HR*0.76},${HY-HR*0.83} C${W*.16},${H*.3} ${W*.15},${H*.5} ${W*.18},${H*.73} C${W*.19},${H*.86} ${W*.22},${H*.98} ${W*.23},${H*1.12}`} stroke={p.hair} strokeWidth={W*.14} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.96},${HY-HR*0.67} C${W*.91},${H*.31} ${W*.92},${H*.51} ${W*.89},${H*.74} C${W*.88},${H*.88} ${W*.84},${H*1.0} ${W*.83},${H*1.14}`} stroke={p.hair} strokeWidth={W*.19} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.76},${HY-HR*0.83} C${W*.84},${H*.3} ${W*.85},${H*.5} ${W*.82},${H*.73} C${W*.81},${H*.86} ${W*.78},${H*.98} ${W*.77},${H*1.12}`} stroke={p.hair} strokeWidth={W*.14} fill="none" strokeLinecap="round"/>
        </g>
      ) : name === "The Katabatic" ? (
        // Long poker-straight dark curtains
        <g>
          <ellipse cx={HX} cy={HY-HR*0.1} rx={HR*1.06} ry={HR*1.06} fill={p.hair}/>
          <path d={`M${HX-HR*0.96},${HY-HR*0.67} C${W*.09},${H*.31} ${W*.08},${H*.52} ${W*.1},${H*.73} C${W*.11},${H*.86} ${W*.14},${H*.98} ${W*.15},${H*1.1}`} stroke={p.hair} strokeWidth={W*.19} fill="none" strokeLinecap="round"/>
          <path d={`M${HX-HR*0.76},${HY-HR*0.83} C${W*.15},${H*.3} ${W*.14},${H*.51} ${W*.17},${H*.72} C${W*.18},${H*.84} ${W*.21},${H*.96} ${W*.22},${H*1.08}`} stroke={p.hair} strokeWidth={W*.13} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.96},${HY-HR*0.67} C${W*.91},${H*.31} ${W*.92},${H*.52} ${W*.9},${H*.73} C${W*.89},${H*.86} ${W*.86},${H*.98} ${W*.85},${H*1.1}`} stroke={p.hair} strokeWidth={W*.19} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*0.76},${HY-HR*0.83} C${W*.85},${H*.3} ${W*.86},${H*.51} ${W*.83},${H*.72} C${W*.82},${H*.84} ${W*.79},${H*.96} ${W*.78},${H*1.08}`} stroke={p.hair} strokeWidth={W*.13} fill="none" strokeLinecap="round"/>
          <path d={`M${W*.12},${H*.3} C${W*.11},${H*.5} ${W*.12},${H*.7}`} stroke="white" strokeWidth={W*.016} fill="none" strokeLinecap="round" opacity={.22}/>
        </g>
      ) : (
        <g>
          <ellipse cx={HX} cy={HY-HR*0.12} rx={HR*1.2} ry={HR*1.15} fill={p.hair}/>
          <path d={`M${HX-HR*1.1},${HY-HR*0.5} C${W*.02},${H*.36} ${W*.06},${H*.52} ${W*.04},${H*.65} C${W*.02},${H*.75} ${W*.08},${H*.83} ${W*.1},${H*.94}`} stroke={p.hair} strokeWidth={W*.22} fill="none" strokeLinecap="round"/>
          <path d={`M${HX+HR*1.1},${HY-HR*0.5} C${W*.98},${H*.36} ${W*.94},${H*.52} ${W*.96},${H*.65} C${W*.98},${H*.75} ${W*.92},${H*.83} ${W*.9},${H*.94}`} stroke={p.hair} strokeWidth={W*.22} fill="none" strokeLinecap="round"/>
          {[-.8,-.5,-.2,.1,.4,.7].map((x,i)=>(<ellipse key={i} cx={HX+HR*x} cy={HY-HR*1.02} rx={HR*0.22} ry={HR*0.18} fill={p.hair}/>))}
        </g>
      )}

      {/* ── HEAD CIRCLE — on top of back hair ── */}
      <circle cx={HX} cy={HY} r={HR} fill={p.skin}/>
      <circle cx={HX} cy={HY} r={HR} fill={`url(#sg${id})`}/>
      {/* ── HAIR CAP — covers full forehead down to just above eyes ── */}
      <path d={`
        M ${HX - HR * 0.96} ${HY - HR * 0.22}
        C ${HX - HR * 0.96} ${HY - HR * 1.7}
          ${HX + HR * 0.96} ${HY - HR * 1.7}
          ${HX + HR * 0.96} ${HY - HR * 0.22}
        Z
      `} fill={p.hair}/>
      <ellipse cx={HX} cy={HY - HR * 0.22} rx={HR * 0.96} ry={HR * 0.12} fill={p.hair}/>

      {/* ── FACE — positioned in LOWER 50% of head ── */}
      {/* Face center Y is 65% down the head */}
      {(() => {
        const faceY = HY + HR * 0.18; // face center, lower half of head
        const eyeY = faceY - HR * 0.05;
        const eyeSpread = HR * 0.45;
        const eyeRX = HR * 0.27;
        const eyeRY = HR * 0.255;

        return (
          <g>
            {/* Eye whites */}
            <ellipse cx={HX - eyeSpread} cy={eyeY} rx={eyeRX} ry={eyeRY} fill="white"/>
            <ellipse cx={HX + eyeSpread} cy={eyeY} rx={eyeRX} ry={eyeRY} fill="white"/>
            {/* Eye shadow above */}
            <ellipse cx={HX - eyeSpread} cy={eyeY - eyeRY*0.7} rx={eyeRX*1.05} ry={eyeRY*0.35} fill={p.blush} opacity={.4}/>
            <ellipse cx={HX + eyeSpread} cy={eyeY - eyeRY*0.7} rx={eyeRX*1.05} ry={eyeRY*0.35} fill={p.blush} opacity={.4}/>
            {/* Iris */}
            <ellipse cx={HX - eyeSpread + eyeRX*0.12} cy={eyeY} rx={eyeRX*0.74} ry={eyeRY*0.82} fill={p.eye}/>
            <ellipse cx={HX + eyeSpread - eyeRX*0.12} cy={eyeY} rx={eyeRX*0.74} ry={eyeRY*0.82} fill={p.eye}/>
            {/* Pupil */}
            <circle cx={HX - eyeSpread + eyeRX*0.15} cy={eyeY + eyeRY*0.05} r={eyeRX*0.36} fill="#080308"/>
            <circle cx={HX + eyeSpread - eyeRX*0.15} cy={eyeY + eyeRY*0.05} r={eyeRX*0.36} fill="#080308"/>
            {/* Eye shines */}
            <circle cx={HX - eyeSpread + eyeRX*0.28} cy={eyeY - eyeRY*0.22} r={eyeRX*0.18} fill="white"/>
            <circle cx={HX + eyeSpread - eyeRX*0.28} cy={eyeY - eyeRY*0.22} r={eyeRX*0.18} fill="white"/>
            <circle cx={HX - eyeSpread} cy={eyeY + eyeRY*0.25} r={eyeRX*0.09} fill="white" opacity={.65}/>
            <circle cx={HX + eyeSpread} cy={eyeY + eyeRY*0.25} r={eyeRX*0.09} fill="white" opacity={.65}/>
            {/* Eye outlines */}
            <ellipse cx={HX - eyeSpread} cy={eyeY} rx={eyeRX} ry={eyeRY} fill="none" stroke="#18080a" strokeWidth={1.6}/>
            <ellipse cx={HX + eyeSpread} cy={eyeY} rx={eyeRX} ry={eyeRY} fill="none" stroke="#18080a" strokeWidth={1.6}/>
            {/* TOP LASHES — straight across, Blythe signature */}
            <rect x={HX - eyeSpread - eyeRX} y={eyeY - eyeRY - 1} width={eyeRX*2} height={eyeRY*0.13} rx={eyeRY*0.06} fill="#18080a"/>
            <rect x={HX + eyeSpread - eyeRX} y={eyeY - eyeRY - 1} width={eyeRX*2} height={eyeRY*0.13} rx={eyeRY*0.06} fill="#18080a"/>
            {/* Lash spikes */}
            {[-0.9,-0.6,-0.3,0,0.3,0.6,0.9].map((t,i)=>(
              <g key={i}>
                <line x1={HX - eyeSpread + t*eyeRX} y1={eyeY - eyeRY - 1} x2={HX - eyeSpread + t*eyeRX*0.95} y2={eyeY - eyeRY - eyeRY*0.28} stroke="#18080a" strokeWidth={1.4} strokeLinecap="round"/>
                <line x1={HX + eyeSpread + t*eyeRX} y1={eyeY - eyeRY - 1} x2={HX + eyeSpread + t*eyeRX*0.95} y2={eyeY - eyeRY - eyeRY*0.28} stroke="#18080a" strokeWidth={1.4} strokeLinecap="round"/>
              </g>
            ))}
            {/* Eyebrows */}
            <path d={`M${HX-eyeSpread-eyeRX*0.9},${eyeY-eyeRY*1.48} C${HX-eyeSpread-eyeRX*0.3},${eyeY-eyeRY*1.65} ${HX-eyeSpread+eyeRX*0.5},${eyeY-eyeRY*1.55} ${HX-eyeSpread+eyeRX*0.85},${eyeY-eyeRY*1.4}`} stroke="#18080a" strokeWidth={2.2} fill="none" strokeLinecap="round"/>
            <path d={`M${HX+eyeSpread-eyeRX*0.85},${eyeY-eyeRY*1.4} C${HX+eyeSpread-eyeRX*0.5},${eyeY-eyeRY*1.55} ${HX+eyeSpread+eyeRX*0.3},${eyeY-eyeRY*1.65} ${HX+eyeSpread+eyeRX*0.9},${eyeY-eyeRY*1.48}`} stroke="#18080a" strokeWidth={2.2} fill="none" strokeLinecap="round"/>
            {/* Blush circles — very round, high */}
            <circle cx={HX - eyeSpread - eyeRX*0.2} cy={eyeY + eyeRY*1.1} r={eyeRX*0.6} fill={p.blush} opacity={.38}/>
            <circle cx={HX + eyeSpread + eyeRX*0.2} cy={eyeY + eyeRY*1.1} r={eyeRX*0.6} fill={p.blush} opacity={.38}/>
            {/* Nose — just two tiny dots */}
            <circle cx={HX - HR*0.06} cy={faceY + HR*0.16} r={HR*0.025} fill={p.blush} opacity={.45}/>
            <circle cx={HX + HR*0.06} cy={faceY + HR*0.16} r={HR*0.025} fill={p.blush} opacity={.45}/>
            {/* Mouth — full rosebud lips, lowered, no liner */}
            {/* Upper lip — cupid's bow */}
            <path d={`M${HX - HR*0.26},${faceY + HR*0.42} C${HX - HR*0.18},${faceY + HR*0.34} ${HX - HR*0.08},${faceY + HR*0.37} ${HX},${faceY + HR*0.33} C${HX + HR*0.08},${faceY + HR*0.37} ${HX + HR*0.18},${faceY + HR*0.34} ${HX + HR*0.26},${faceY + HR*0.42}`} fill={p.lip} opacity={.92}/>
            {/* Lower lip — plump */}
            <path d={`M${HX - HR*0.26},${faceY + HR*0.42} C${HX - HR*0.18},${faceY + HR*0.57} ${HX + HR*0.18},${faceY + HR*0.57} ${HX + HR*0.26},${faceY + HR*0.42}`} fill={p.lip} opacity={.88}/>
            {/* Soft centre line — same colour as lip, not black */}
            <path d={`M${HX - HR*0.24},${faceY + HR*0.42} L${HX + HR*0.24},${faceY + HR*0.42}`} stroke={p.lip} strokeWidth={1} strokeLinecap="round" opacity={.6}/>
            {/* Gloss */}
            <ellipse cx={HX - HR*0.07} cy={faceY + HR*0.49} rx={HR*0.08} ry={HR*0.032} fill="white" opacity={.4}/>
            <ellipse cx={HX + HR*0.07} cy={faceY + HR*0.49} rx={HR*0.055} ry={HR*0.024} fill="white" opacity={.26}/>

            {/* Glasses */}
            {p.glassesOn && (
              <g>
                <ellipse cx={HX-eyeSpread} cy={eyeY} rx={eyeRX*1.12} ry={eyeRY*1.1} fill="none" stroke={p.glassColor} strokeWidth={2.5}/>
                <ellipse cx={HX+eyeSpread} cy={eyeY} rx={eyeRX*1.12} ry={eyeRY*1.1} fill="none" stroke={p.glassColor} strokeWidth={2.5}/>
                <path d={`M${HX-eyeSpread+eyeRX*1.12},${eyeY} L${HX+eyeSpread-eyeRX*1.12},${eyeY}`} stroke={p.glassColor} strokeWidth={2} strokeLinecap="round"/>
                <line x1={HX-eyeSpread-eyeRX*1.12} y1={eyeY+eyeRY*0.1} x2={HX-eyeSpread-eyeRX*1.4} y2={eyeY-eyeRY*0.2} stroke={p.glassColor} strokeWidth={2} strokeLinecap="round"/>
                <line x1={HX+eyeSpread+eyeRX*1.12} y1={eyeY+eyeRY*0.1} x2={HX+eyeSpread+eyeRX*1.4} y2={eyeY-eyeRY*0.2} stroke={p.glassColor} strokeWidth={2} strokeLinecap="round"/>
              </g>
            )}
          </g>
        );
      })()}

      {/* Head sheen */}
      <ellipse cx={HX-HR*0.2} cy={HY-HR*0.3} rx={HR*0.35} ry={HR*0.22} fill="white" opacity={.07} transform={`rotate(-20,${HX-HR*0.2},${HY-HR*0.3})`}/>

      {/* Badge */}
      <text x={W*.87} y={H*.06} fontSize={W*.09} fill={a.accent} opacity={.8} fontFamily="Georgia,serif" textAnchor="middle">{a.badge}</text>
    </svg>
  );
}

const ALL = Object.keys(ARCHETYPES);

export function DollRegistry({ initialArchetype = "The Dionysian", onBack, showPicker = true }) {
  const [active, setActive] = useState(
    ARCHETYPES[initialArchetype] ? initialArchetype : "The Dionysian"
  );
  const a = ARCHETYPES[active];

  useEffect(() => {
    if (ARCHETYPES[initialArchetype]) setActive(initialArchetype);
  }, [initialArchetype]);

  return (
    <div style={{
      minHeight:"100vh",
      background:`radial-gradient(ellipse at 35% 45%, ${a.glow}18 0%, transparent 55%), radial-gradient(ellipse at 65% 55%, ${a.accent}0a 0%, transparent 50%), ${a.bg}`,
      transition:"background 0.7s",
      display:"flex", flexDirection:"column", alignItems:"center",
      padding:"24px 16px 48px",
      fontFamily:"Georgia,serif",
      overflow:"hidden", position:"relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Bebas+Neue&display=swap');
        @keyframes sway{0%,100%{transform:translateY(0) rotate(-.5deg)}50%{transform:translateY(-9px) rotate(.5deg)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .pill{transition:all .2s}.pill:hover{opacity:1!important;transform:translateY(-2px)!important}
        div[style*="scanlines"]{pointer-events:none}
      `}</style>

      {/* subtle vignette only — no scanlines on doll */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:99,
        background:"radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.35) 100%)"}}/>

      {onBack && (
        <button onClick={onBack} style={{
          position:"fixed", top:16, left:20, zIndex:200,
          background:"rgba(0,0,0,0.7)", color:a.accent,
          border:`1px solid ${a.accent}44`, padding:"8px 18px",
          fontFamily:"'Bebas Neue',sans-serif", fontSize:14,
          letterSpacing:"0.2em", cursor:"pointer",
        }}>
          ← BACK
        </button>
      )}

      {/* Header */}
      <div style={{textAlign:"center",marginBottom:20,zIndex:10,animation:"fadeUp .5s ease"}}>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontSize:10,letterSpacing:".42em",color:a.accent,opacity:.6,marginBottom:9}}>
          SIGNAL CITY FM — DOLL REGISTRY
        </div>
        <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(34px,5.5vw,60px)",color:"#f0e8d8",letterSpacing:".05em",lineHeight:1,margin:0,textShadow:`0 0 35px ${a.glow}44`}}>
          YOUR SIGNAL DOLL
        </h1>
        <div style={{width:32,height:2,background:a.accent,margin:"11px auto 0",opacity:.55,transition:"background .6s"}}/>
      </div>

      {/* Pills */}
      {showPicker && <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center",maxWidth:720,marginBottom:26,zIndex:10}}>
        {ALL.map(n=>(
          <button key={n} className="pill" onClick={()=>setActive(n)} style={{
            background:active===n?`${ARCHETYPES[n].accent}18`:"transparent",
            color:ARCHETYPES[n].accent,
            border:`1px solid ${ARCHETYPES[n].accent}${active===n?"aa":"33"}`,
            padding:"4px 11px",
            fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",
            fontSize:13,cursor:"pointer",
            opacity:active===n?1:.4,letterSpacing:".05em",
          }}>
            {ARCHETYPES[n].badge} {n}
          </button>
        ))}
      </div>}

      {/* Stage */}
      <div style={{display:"flex",gap:32,alignItems:"flex-start",justifyContent:"center",flexWrap:"wrap",maxWidth:780,width:"100%",zIndex:10,animation:"fadeUp .4s ease"}}>
        {/* Doll */}
        <div style={{animation:"sway 4.5s ease-in-out infinite",filter:`drop-shadow(0 0 22px ${a.glow}77)`,flexShrink:0}}>
          <BlytheDoll name={active} size={210}/>
        </div>

        {/* Info panel */}
        <div style={{maxWidth:320,borderLeft:`3px solid ${a.accent}`,padding:"26px 24px",background:"rgba(255,255,255,0.022)",boxShadow:`0 0 36px ${a.glow}14`,flex:"1 1 240px",transition:"border-color .6s"}}>
          <div style={{fontFamily:"Georgia,serif",fontSize:36,color:a.accent,lineHeight:1,marginBottom:7,textShadow:`0 0 16px ${a.glow}`}}>{a.badge}</div>
          <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(26px,4vw,42px)",color:"#f0e8d8",letterSpacing:".04em",margin:"0 0 4px",lineHeight:1,textShadow:`0 0 20px ${a.glow}55`}}>{active}</h2>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontSize:14,color:a.accent,margin:"0 0 14px",lineHeight:1.5,opacity:.88}}>{a.subtitle}</p>
          <div style={{width:26,height:1,background:a.accent,opacity:.3,marginBottom:14}}/>

          <div style={{marginBottom:14}}>
            <div style={{fontSize:9,letterSpacing:".36em",color:a.accent,fontFamily:"'Cormorant Garamond',serif",textTransform:"uppercase",opacity:.5,marginBottom:6}}>Philosophy</div>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontSize:13,color:"#a09080",lineHeight:1.7,margin:0}}>{a.philosophy}</p>
          </div>

          <div style={{marginBottom:14}}>
            <div style={{fontSize:9,letterSpacing:".36em",color:a.accent,fontFamily:"'Cormorant Garamond',serif",textTransform:"uppercase",opacity:.5,marginBottom:6}}>Wearing</div>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontSize:13,color:a.accent,lineHeight:1.65,margin:0,opacity:.8}}>{a.designer} — {a.look}</p>
          </div>

          <div>
            <div style={{fontSize:9,letterSpacing:".36em",color:a.accent,fontFamily:"'Cormorant Garamond',serif",textTransform:"uppercase",opacity:.5,marginBottom:6}}>District</div>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,background:`${a.accent}14`,border:`1px solid ${a.accent}33`,padding:"4px 10px"}}>
              <span style={{fontSize:10}}>📍</span>
              <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:a.accent,letterSpacing:".18em",textTransform:"uppercase"}}>{a.neighborhood}</span>
            </div>
          </div>
        </div>
      </div>

      {showPicker && <p style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontSize:11,color:"#2a1a0a",marginTop:24,zIndex:10,letterSpacing:".1em"}}>
        select an archetype above
      </p>}
    </div>
  );
}

export default DollRegistry;
