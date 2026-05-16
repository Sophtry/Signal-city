import { useState, useEffect, useRef } from "react";

const C = {
  bg:"#120a06", amber:"#e8880a", teal:"#00c9b4",
  cobalt:"#2050c8", red:"#d42020", gold:"#d4a820",
  pink:"#e8306a", white:"#fff8ee", muted:"#8a6a50", ink:"#ffeedd",
};

const DISTRICTS = [
  {
    id:"bacchic", name:"The Bacchic Quarter", archetype:"The Dionysian",
    x:22, y:18, size:130, color:"#c43030", accent:"#e8c840",
    desc:"Where the music never stops and the beautiful people ruin each other sweetly.",
    mood:"Ecstatic", pop:312, vibe:"Chaotic warmth",
    buildings: [
      { x:0, y:30, w:28, h:55, c:"#8b1a1a" },
      { x:32, y:10, w:22, h:75, c:"#6a1010" },
      { x:58, y:25, w:30, h:60, c:"#9b2020" },
      { x:92, y:15, w:24, h:70, c:"#7a1515" },
    ],
    lights:["#c43030","#e8c840","#ff6040"],
    icon:"𝛀",
  },
  {
    id:"solar", name:"The Solar Meridian", archetype:"The Apollonian",
    x:62, y:12, size:110, color:"#4a7bc4", accent:"#e8c840",
    desc:"Glass towers catch every angle of light. Order made beautiful here.",
    mood:"Luminous", pop:284, vibe:"Precise beauty",
    buildings: [
      { x:5, y:20, w:20, h:65, c:"#2a3a6b" },
      { x:30, y:5, w:18, h:80, c:"#1a2848" },
      { x:52, y:18, w:22, h:67, c:"#2a3a6b" },
      { x:78, y:12, w:16, h:73, c:"#1a2040" },
    ],
    lights:["#4a7bc4","#e8c840","#88aaee"],
    icon:"☀",
  },
  {
    id:"liminal", name:"The Liminal District", archetype:"The Hermetic",
    x:14, y:52, size:120, color:"#8a4abf", accent:"#c882e8",
    desc:"The in-between place. Doorways that lead somewhere else. You know the way.",
    mood:"Threshold", pop:198, vibe:"Hidden knowledge",
    buildings: [
      { x:2, y:25, w:25, h:60, c:"#2a1040" },
      { x:31, y:8, w:20, h:77, c:"#1a0828" },
      { x:55, y:20, w:28, h:65, c:"#3a1850" },
      { x:87, y:15, w:18, h:70, c:"#2a1038" },
    ],
    lights:["#8a4abf","#c882e8","#6020a0"],
    icon:"☿",
  },
  {
    id:"granite", name:"The Granite Garden", archetype:"The Stoic",
    x:70, y:55, size:105, color:"#5abf3a", accent:"#a8e878",
    desc:"Slow and quiet. The people here chose presence. Nothing wasted.",
    mood:"Still", pop:156, vibe:"Quiet strength",
    buildings: [
      { x:5, y:28, w:22, h:57, c:"#1a2010" },
      { x:31, y:12, w:18, h:73, c:"#0a1808" },
      { x:53, y:22, w:26, h:63, c:"#2a3020" },
      { x:83, y:18, w:20, h:67, c:"#1a2818" },
    ],
    lights:["#5abf3a","#a8e878","#40a020"],
    icon:"⊕",
  },
  {
    id:"upper_cave", name:"The Upper Cave", archetype:"The Platonic",
    x:42, y:30, size:100, color:"#e87a20", accent:"#f0a840",
    desc:"Built on the ridge above the city. They came up and never came back down.",
    mood:"Visionary", pop:221, vibe:"Idealised clarity",
    buildings: [
      { x:0, y:20, w:24, h:65, c:"#5a2a0a" },
      { x:28, y:5, w:20, h:80, c:"#8a3810" },
      { x:52, y:15, w:28, h:70, c:"#6a3008" },
      { x:84, y:10, w:22, h:75, c:"#4a2008" },
    ],
    lights:["#e87a20","#f0a840","#d06010"],
    icon:"△",
  },
  {
    id:"rose_labyrinth", name:"The Rose Labyrinth", archetype:"The Erotics",
    x:52, y:68, size:115, color:"#e8204a", accent:"#ff5888",
    desc:"Everyone who enters leaves changed. The streets rearrange at night.",
    mood:"Longing", pop:267, vibe:"Beautiful ruin",
    buildings: [
      { x:3, y:22, w:26, h:63, c:"#280018" },
      { x:33, y:8, w:22, h:77, c:"#3a0020" },
      { x:59, y:18, w:24, h:67, c:"#2a0015" },
      { x:87, y:12, w:20, h:73, c:"#380018" },
    ],
    lights:["#e8204a","#ff5888","#c01038"],
    icon:"♡",
  },
  {
    id:"styx", name:"The Styx Corridor", archetype:"The Katabatic",
    x:28, y:74, size:108, color:"#4a6abf", accent:"#7088e8",
    desc:"Underground and proud of it. The ones who descended and chose to stay.",
    mood:"Depth", pop:189, vibe:"Underworld cool",
    buildings: [
      { x:4, y:30, w:20, h:55, c:"#0a0820" },
      { x:28, y:10, w:18, h:75, c:"#080618" },
      { x:50, y:22, w:24, h:63, c:"#101028" },
      { x:78, y:15, w:22, h:70, c:"#0a0818" },
    ],
    lights:["#4a6abf","#7088e8","#2040a0"],
    icon:"↓",
  },
  {
    id:"agora", name:"The Agora Underground", archetype:"The Socratic",
    x:78, y:30, size:95, color:"#c8a840", accent:"#e8d060",
    desc:"The loudest silences in the city. Someone's always asking the right question.",
    mood:"Inquiring", pop:203, vibe:"Beautiful pest energy",
    buildings: [
      { x:2, y:25, w:22, h:60, c:"#201408" },
      { x:28, y:8, w:20, h:77, c:"#2a1a08" },
      { x:52, y:20, w:24, h:65, c:"#181008" },
      { x:80, y:14, w:20, h:71, c:"#241808" },
    ],
    lights:["#c8a840","#e8d060","#a08020"],
    icon:"?",
  },
];

// ── DISTRICT BUILDING SVG ──
function DistrictBuildings({ district, active }) {
  const d = district;
  return (
    <svg viewBox="0 0 120 90" width="100%" height="100%"
      style={{ position:"absolute", inset:0, overflow:"visible" }}>
      <defs>
        <filter id={`glow_${d.id}`}>
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* Ground */}
      <rect x={0} y={82} width={120} height={8} fill={d.color} opacity={0.15}/>
      {/* Buildings */}
      {d.buildings.map((b, i) => (
        <g key={i}>
          {/* Building body */}
          <rect x={b.x} y={90-b.h} width={b.w} height={b.h} fill={b.c}/>
          {/* Window grid */}
          {Array.from({length: Math.floor(b.h/10)}).map((_,row) =>
            Array.from({length: Math.floor(b.w/8)}).map((_,col) => (
              <rect key={`${row}-${col}`}
                x={b.x + col*8 + 2} y={90-b.h + row*10 + 3}
                width={3} height={4}
                fill={d.accent}
                opacity={active ? (Math.random() > 0.4 ? 0.8 : 0.15) : 0.2}
              />
            ))
          )}
          {/* Rooftop glow when active */}
          {active && <rect x={b.x} y={90-b.h-1} width={b.w} height={2}
            fill={d.color} opacity={0.9} filter={`url(#glow_${d.id})`}/>}
        </g>
      ))}
      {/* Street lights */}
      {[20, 55, 90].map((x, i) => (
        <g key={i}>
          <line x1={x} y1={82} x2={x} y2={72} stroke={d.lights[i%d.lights.length]} strokeWidth={1} opacity={0.6}/>
          <circle cx={x} cy={71} r={2} fill={d.lights[i%d.lights.length]}
            opacity={active ? 1 : 0.3}
            filter={active ? `url(#glow_${d.id})` : undefined}/>
        </g>
      ))}
      {/* District icon */}
      {active && (
        <text x={60} y={45} textAnchor="middle" fontSize={22}
          fill={d.color} opacity={0.15} fontFamily="Georgia,serif">
          {d.icon}
        </text>
      )}
    </svg>
  );
}

// ── CITY MAP ──
function CityMap({ activeDistrict, onSelect, userDistrict }) {
  const mapRef = useRef(null);
  const [hovered, setHovered] = useState(null);

  // Road network paths between districts
  const roads = [
    { d:`M 22 18 Q 42 25 62 12`, w:1.5, o:0.2 },
    { d:`M 22 18 Q 18 35 14 52`, w:1.5, o:0.2 },
    { d:`M 22 18 Q 32 24 42 30`, w:2, o:0.25 },
    { d:`M 62 12 Q 70 20 78 30`, w:1.5, o:0.2 },
    { d:`M 62 12 Q 55 21 42 30`, w:2, o:0.25 },
    { d:`M 42 30 Q 46 42 52 68`, w:1.5, o:0.18 },
    { d:`M 42 30 Q 56 42 70 55`, w:1.5, o:0.18 },
    { d:`M 14 52 Q 21 63 28 74`, w:1.5, o:0.2 },
    { d:`M 14 52 Q 33 53 42 30`, w:1, o:0.15 },
    { d:`M 70 55 Q 61 61 52 68`, w:1.5, o:0.18 },
    { d:`M 28 74 Q 40 71 52 68`, w:2, o:0.22 },
    { d:`M 78 30 Q 74 42 70 55`, w:1.5, o:0.2 },
  ];

  return (
    <div ref={mapRef} style={{ width:"100%", height:"100%", position:"relative" }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%"
        style={{ position:"absolute", inset:0 }}>
        <defs>
          {DISTRICTS.map(d => (
            <radialGradient key={d.id} id={`dg_${d.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={d.color} stopOpacity={d.id===activeDistrict?.id||d.id===hovered?"0.35":"0.12"}/>
              <stop offset="100%" stopColor={d.color} stopOpacity="0"/>
            </radialGradient>
          ))}
          <filter id="mapGlow">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* City base */}
        <rect x={0} y={0} width={100} height={100}
          fill="url(#cityBase)" opacity={1}/>

        {/* Roads */}
        {roads.map((r, i) => (
          <path key={i} d={r.d} stroke={C.amber} strokeWidth={r.w}
            fill="none" opacity={r.o} strokeLinecap="round"/>
        ))}

        {/* District zones */}
        {DISTRICTS.map(d => {
          const isActive = activeDistrict?.id === d.id;
          const isHov = hovered === d.id;
          const isUser = userDistrict === d.id;
          const r = (d.size/10) * (isActive || isHov ? 1.15 : 1);
          return (
            <g key={d.id} style={{ cursor:"pointer" }}
              onClick={() => onSelect(d)}
              onMouseEnter={() => setHovered(d.id)}
              onMouseLeave={() => setHovered(null)}>
              {/* Zone glow */}
              <circle cx={d.x} cy={d.y} r={r*1.4}
                fill={`url(#dg_${d.id})`}/>
              {/* Zone border */}
              <circle cx={d.x} cy={d.y} r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={isActive || isHov ? 0.8 : 0.4}
                opacity={isActive || isHov ? 0.9 : 0.4}
                strokeDasharray={isUser ? "none" : "2,1.5"}
                filter={isActive ? "url(#mapGlow)" : undefined}/>
              {/* Zone fill */}
              <circle cx={d.x} cy={d.y} r={r*0.85}
                fill={d.color}
                opacity={isActive || isHov ? 0.18 : 0.08}/>
              {/* Icon */}
              <text x={d.x} y={d.y+1} textAnchor="middle"
                fontSize={3.5} fill={d.color}
                opacity={isActive || isHov ? 1 : 0.6}
                fontFamily="Georgia,serif"
                filter={isActive ? "url(#mapGlow)" : undefined}>
                {d.icon}
              </text>
              {/* Label */}
              <text x={d.x} y={d.y + r + 3.5} textAnchor="middle"
                fontSize={2.2} fill={d.color}
                opacity={isActive || isHov ? 0.9 : 0.5}
                fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.3">
                {d.name.toUpperCase().replace("THE ","")}
              </text>
              {/* User marker */}
              {isUser && (
                <circle cx={d.x} cy={d.y-r*0.5} r={1.2}
                  fill={C.amber}
                  filter="url(#mapGlow)"
                  style={{animation:"mapPulse 1.5s ease-in-out infinite"}}/>
              )}
            </g>
          );
        })}

        {/* City title */}
        <text x={50} y={6} textAnchor="middle" fontSize={4}
          fill={C.amber} opacity={0.5} fontFamily="sans-serif"
          fontWeight="bold" letterSpacing="1">
          SIGNAL CITY
        </text>
        <text x={50} y={97} textAnchor="middle" fontSize={2.5}
          fill={C.muted} opacity={0.4} fontFamily="sans-serif" letterSpacing="0.5">
          8 DISTRICTS · POPULATION: 1,830
        </text>
      </svg>
    </div>
  );
}

// ── CITY PAGE ──
export default function SignalCity({ userArchetype }) {
  const [selected, setSelected] = useState(null);
  const [entered, setEntered] = useState(false);

  // Map archetype name to district id
  const archetypeToDistrict = {
    "The Dionysian":"bacchic","The Apollonian":"solar","The Hermetic":"liminal",
    "The Stoic":"granite","The Platonic":"upper_cave","The Erotics":"rose_labyrinth",
    "The Katabatic":"styx","The Socratic":"agora",
  };
  const userDistrictId = archetypeToDistrict[userArchetype] || null;
  const userDistrict = DISTRICTS.find(d => d.id === userDistrictId);

  useEffect(() => {
    setTimeout(() => setEntered(true), 100);
    if (userDistrict) setSelected(userDistrict);
  }, []);

  const sel = selected;

  return (
    <div style={{ minHeight:"100vh", background:C.bg, position:"relative",
      overflow:"hidden", display:"flex", flexDirection:"column", fontFamily:"Georgia,serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes mapPulse{0%,100%{opacity:1;r:1.2}50%{opacity:0.4;r:2}}
        @keyframes cityGlow{0%,100%{opacity:0.6}50%{opacity:1}}
        @keyframes districtFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
      `}</style>

      {/* WKW background */}
      <div style={{position:"fixed",inset:0,zIndex:0,
        background:"linear-gradient(160deg,#1a0808 0%,#0e0a18 60%,#120a06 100%)",
        pointerEvents:"none"}}/>
      <div style={{position:"fixed",top:"-10%",left:"-5%",width:"50%",height:"50%",
        background:"radial-gradient(ellipse,#c8600a22 0%,transparent 65%)",
        zIndex:0,pointerEvents:"none",animation:"cityGlow 8s ease-in-out infinite"}}/>
      {sel && <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",
        background:`radial-gradient(ellipse at 60% 50%,${sel.color}14 0%,transparent 60%)`,
        transition:"background 0.8s"}}/>}

      {/* Header */}
      <div style={{position:"relative",zIndex:10,display:"flex",justifyContent:"space-between",
        alignItems:"center",padding:"16px 32px",
        borderBottom:`1px solid ${C.amber}22`}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:C.amber,
          letterSpacing:"0.22em",textShadow:`0 0 20px ${C.amber}66`}}>
          SIGNAL CITY
        </div>
        {userDistrict && (
          <div style={{display:"flex",alignItems:"center",gap:8,
            background:`${C.amber}15`,border:`1px solid ${C.amber}33`,
            padding:"5px 14px"}}>
            <span style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:9,
              color:C.amber,letterSpacing:"0.3em",textTransform:"uppercase"}}>
              YOUR HOME: {userDistrict.name.toUpperCase()}
            </span>
          </div>
        )}
        <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:10,
          color:C.muted,letterSpacing:"0.18em",textTransform:"uppercase"}}>
          8 Districts
        </div>
      </div>

      {/* Main layout */}
      <div style={{flex:1,display:"grid",gridTemplateColumns:"1fr 360px",
        gap:0,position:"relative",zIndex:10,minHeight:0}}>

        {/* MAP */}
        <div style={{position:"relative",padding:"24px",
          borderRight:`1px solid ${C.amber}18`,
          opacity:entered?1:0,transition:"opacity 0.8s"}}>
          <div style={{width:"100%",paddingBottom:"100%",position:"relative"}}>
            <div style={{position:"absolute",inset:0}}>
              <CityMap
                activeDistrict={sel}
                onSelect={setSelected}
                userDistrict={userDistrictId}
              />
            </div>
          </div>
          <p style={{textAlign:"center",fontFamily:"'Space Grotesk',sans-serif",
            fontStyle:"italic",fontSize:12,color:C.muted,marginTop:8,opacity:0.6}}>
            Click any district to explore
          </p>
        </div>

        {/* SIDEBAR */}
        <div style={{padding:"28px 24px",overflowY:"auto",
          background:`linear-gradient(to right,transparent,${C.amber}04)`}}>

          {sel ? (
            <div style={{animation:"fadeUp 0.5s ease both"}}>
              {/* District header */}
              <div style={{marginBottom:24}}>
                <div style={{fontFamily:"Georgia,serif",fontSize:36,
                  color:sel.color,lineHeight:1,marginBottom:8,
                  textShadow:`0 0 20px ${sel.color}88`,
                  animation:"districtFloat 4s ease-in-out infinite"}}>
                  {sel.icon}
                </div>
                <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:9,
                  color:sel.color,letterSpacing:"0.38em",textTransform:"uppercase",
                  marginBottom:6,opacity:0.7}}>
                  {sel.archetype}
                </div>
                <h2 style={{fontFamily:"'Bebas Neue',sans-serif",
                  fontSize:"clamp(22px,3.5vw,34px)",color:C.white,
                  letterSpacing:"0.05em",lineHeight:1,marginBottom:10,
                  textShadow:`0 0 30px ${sel.color}66`}}>
                  {sel.name}
                </h2>
                <p style={{fontFamily:"'Space Grotesk',sans-serif",fontStyle:"italic",
                  fontSize:14,color:C.ink,lineHeight:1.7,opacity:0.85,marginBottom:16}}>
                  {sel.desc}
                </p>

                {/* Is user's home? */}
                {sel.id === userDistrictId && (
                  <div style={{background:`${C.amber}18`,border:`1px solid ${C.amber}44`,
                    padding:"8px 14px",marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:14}}>🏠</span>
                    <span style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:11,
                      color:C.amber,letterSpacing:"0.15em",textTransform:"uppercase"}}>
                      This is your home district
                    </span>
                  </div>
                )}
              </div>

              {/* Stats */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
                {[
                  {label:"Mood",val:sel.mood,c:sel.color},
                  {label:"Population",val:sel.pop,c:sel.accent},
                  {label:"Vibe",val:sel.vibe,c:sel.color},
                  {label:"Archetype",val:sel.archetype.replace("The ",""),c:sel.accent},
                ].map((s,i)=>(
                  <div key={i} style={{background:`${s.c}0c`,
                    border:`1px solid ${s.c}28`,padding:"12px 14px"}}>
                    <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:8,
                      color:s.c,letterSpacing:"0.3em",textTransform:"uppercase",
                      marginBottom:5,opacity:0.7}}>{s.label}</div>
                    <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,
                      color:C.white,letterSpacing:"0.04em"}}>{s.val}</div>
                  </div>
                ))}
              </div>

              {/* Mini building preview */}
              <div style={{marginBottom:20}}>
                <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:9,
                  color:sel.color,letterSpacing:"0.3em",textTransform:"uppercase",
                  marginBottom:10,opacity:0.7}}>District View</div>
                <div style={{height:100,position:"relative",
                  background:`${sel.color}08`,
                  border:`1px solid ${sel.color}22`}}>
                  <DistrictBuildings district={sel} active={true}/>
                </div>
              </div>

              {/* Light colour swatches */}
              <div style={{display:"flex",gap:8,marginBottom:24}}>
                {sel.lights.map((l,i)=>(
                  <div key={i} style={{flex:1,height:4,background:l,
                    opacity:0.7,boxShadow:`0 0 8px ${l}88`}}/>
                ))}
              </div>

              <button style={{width:"100%",background:sel.color,color:"#000",
                border:"none",padding:"14px",cursor:"pointer",
                fontFamily:"'Bebas Neue',sans-serif",fontSize:16,
                letterSpacing:"0.22em",
                boxShadow:`0 0 30px ${sel.color}77`,
                transition:"all 0.18s"}}>
                ENTER {sel.name.replace("The ","").toUpperCase()} →
              </button>
            </div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",
              justifyContent:"center",height:"100%",textAlign:"center",opacity:0.5}}>
              <div style={{fontFamily:"Georgia,serif",fontSize:32,color:C.amber,marginBottom:12}}>◈</div>
              <p style={{fontFamily:"'Space Grotesk',sans-serif",fontStyle:"italic",
                fontSize:14,color:C.muted,lineHeight:1.7}}>
                Select a district<br/>to explore the city
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
