import { useState, useEffect, useRef } from "react";

// ── SHARED UTILITIES ──
function useAnimFrame(cb) {
  const ref = useRef();
  useEffect(() => {
    let id;
    const loop = (t) => { cb(t); id = requestAnimationFrame(loop); };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);
}

function Stars({ count = 60, color = "#fff8ee" }) {
  const stars = useRef([...Array(count)].map(() => ({ x: Math.random()*100, y: Math.random()*60, r: 0.3+Math.random()*0.9, twinkle: Math.random()*Math.PI*2 })));
  return (
    <svg style={{ position:"fixed", inset:0, width:"100%", height:"100%", pointerEvents:"none" }} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      {stars.current.map((s,i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={color} opacity={0.4 + Math.sin(s.twinkle + i)*0.4} style={{ animation:`twinkle ${2+i%3}s ease-in-out ${(i%7)*0.3}s infinite` }}/>
      ))}
    </svg>
  );
}

// ── THE DIONYSIAN — Greek village at dusk ──
function Dionysian() {
  const [drops, setDrops] = useState([]);
  const [torch, setTorch] = useState([0,1,2,3,4,5]);

  useEffect(() => {
    const id = setInterval(() => {
      setDrops(d => [...d.slice(-12), { id:Math.random(), x:15+Math.random()*70, size:3+Math.random()*5 }]);
    }, 600);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(180deg,#1a0408 0%,#2a0610 30%,#380a08 60%,#1e0604 100%)", position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>

      {/* Night sky — deep indigo bleeding to warm horizon */}
      <div style={{ position:"fixed", inset:0, background:"linear-gradient(180deg,#0e0418 0%,#1a0828 25%,#2a1008 65%,#3a1808 85%,#1a0604 100%)", zIndex:0 }}/>

      {/* Moon */}
      <div style={{ position:"fixed", top:"6%", right:"12%", width:60, height:60, borderRadius:"50%", background:"radial-gradient(circle at 40% 40%,#f5e8c0,#d4b870)", boxShadow:"0 0 40px #d4b87099, 0 0 80px #c8a05033", zIndex:1 }}/>

      {/* Stars */}
      <Stars count={80} color="#f0e8d0"/>

      {/* Falling wine drops from moon */}
      {drops.map(d => (
        <div key={d.id} style={{ position:"fixed", left:`${d.x}%`, top:"8%", width:d.size, height:d.size*2.2, borderRadius:"50% 50% 50% 50% / 60% 60% 40% 40%", background:"linear-gradient(180deg,#7b0018,#c43030,#a02020)", opacity:0.8, animation:"wineFall 2.2s ease-in forwards", zIndex:3, pointerEvents:"none" }}/>
      ))}

      {/* Distant hills — layered silhouettes */}
      <svg style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:1, pointerEvents:"none" }} viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">

        {/* Sky gradient behind hills */}
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0e0418" stopOpacity="0"/>
            <stop offset="60%" stopColor="#3a1808" stopOpacity="0.5"/>
            <stop offset="100%" stopColor="#2a0e06" stopOpacity="1"/>
          </linearGradient>
          <linearGradient id="hillFar" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a0820"/>
            <stop offset="100%" stopColor="#0e0410"/>
          </linearGradient>
          <linearGradient id="hillMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2a1008"/>
            <stop offset="100%" stopColor="#180804"/>
          </linearGradient>
          <linearGradient id="ground" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3a1808"/>
            <stop offset="100%" stopColor="#1a0804"/>
          </linearGradient>
          <radialGradient id="torchGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e8880a" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#e8880a" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Far hills */}
        <path d="M0 200 Q30 150 70 160 Q110 145 150 155 Q190 140 230 150 Q270 135 310 145 Q350 130 400 140 L400 300 L0 300 Z" fill="url(#hillFar)"/>
        {/* Olive trees on far hill */}
        {[40,90,140,200,260,330,380].map((x,i) => (
          <g key={i} transform={`translate(${x},${148+Math.sin(i)*5})`}>
            <rect x={-1.5} y={0} width={3} height={12} fill="#1a1a08"/>
            <ellipse cx={0} cy={-4} rx={8} ry={10} fill="#2a3a10" opacity={0.7}/>
            <ellipse cx={-3} cy={-1} rx={5} ry={7} fill="#1e2c0c" opacity={0.6}/>
          </g>
        ))}

        {/* Mid hills */}
        <path d="M0 220 Q50 175 100 185 Q150 165 200 175 Q250 160 300 172 Q350 158 400 168 L400 300 L0 300 Z" fill="url(#hillMid)"/>

        {/* Vineyard rows on mid hill */}
        {[0,1,2,3,4,5].map(row => (
          <g key={row} opacity={0.45}>
            {[0,1,2,3,4,5,6,7,8,9].map(col => (
              <g key={col} transform={`translate(${col*40+10},${185+row*6})`}>
                <rect x={-1} y={0} width={2} height={5} fill="#3a2010"/>
                <path d="M-6 2 Q0 -2 6 2" stroke="#4a3810" strokeWidth={1} fill="none"/>
              </g>
            ))}
          </g>
        ))}

        {/* VILLAGE — whitewashed Greek houses */}
        {/* House cluster 1 */}
        <g transform="translate(30,195)">
          {/* Main house */}
          <rect x={0} y={-40} width={45} height={42} fill="#e8dcc8" rx={1}/>
          {/* Flat roof with low parapet */}
          <rect x={-2} y={-44} width={49} height={6} fill="#d4c8b0"/>
          {/* Door — arched */}
          <path d="M18 0 L18 -18 Q22.5 -24 27 -18 L27 0 Z" fill="#6b3010"/>
          {/* Windows with wooden shutters */}
          <rect x={3} y={-32} width={10} height={10} fill="#4a6888" rx={0.5}/>
          <rect x={32} y={-32} width={10} height={10} fill="#4a6888" rx={0.5}/>
          {/* Blue shutters */}
          <rect x={1} y={-33} width={4} height={12} fill="#2a5888" rx={0.5} opacity={0.8}/>
          <rect x={16} y={-33} width={4} height={12} fill="#2a5888" rx={0.5} opacity={0.8}/>
          {/* White dome annex */}
          <ellipse cx={60} cy={-28} rx={14} ry={16} fill="#e0d8c8"/>
          <ellipse cx={60} cy={-44} rx={14} ry={4} fill="#d0c8b8"/>
          {/* Dome cross/ornament */}
          <line x1={60} y1={-52} x2={60} y2={-46} stroke="#8a6040" strokeWidth={1.5}/>
          <line x1={56} y1={-50} x2={64} y2={-50} stroke="#8a6040" strokeWidth={1.5}/>
        </g>

        {/* House cluster 2 — stepped up the hill */}
        <g transform="translate(100,180)">
          <rect x={0} y={-35} width={38} height={37} fill="#ece0cc" rx={1}/>
          <rect x={-2} y={-38} width={42} height={5} fill="#d8ccb8"/>
          {/* Arch windows */}
          <path d="M8 0 L8 -16 Q13 -22 18 -16 L18 0 Z" fill="#5a2808" opacity={0.9}/>
          <path d="M22 -28 L22 -20 Q26 -24 30 -20 L30 -28 Z" fill="#4a6888" opacity={0.8}/>
          {/* Flower pots on steps */}
          <rect x={38} y={-6} width={6} height={7} fill="#8b3010" rx={1}/>
          <ellipse cx={41} cy={-7} rx={4} ry={3} fill="#c43030"/>
          <rect x={44} y={-3} width={5} height={4} fill="#8b3010" rx={1}/>
          <ellipse cx={46.5} cy={-4} rx={3} ry={2} fill="#e8c840"/>
        </g>

        {/* House cluster 3 */}
        <g transform="translate(170,172)">
          <rect x={0} y={-42} width={50} height={44} fill="#e4d8c4" rx={1}/>
          <rect x={-2} y={-46} width={54} height={6} fill="#d0c4b0"/>
          {/* Pergola/terrace */}
          <rect x={50} y={-30} width={30} height={2} fill="#8b6030"/>
          {[50,57,64,71,76].map((x,i)=>(<rect key={i} x={x} y={-30} width={2} height={32} fill="#7a5028" rx={0.5}/>))}
          {/* Vine climbing */}
          <path d="M52 0 Q55 -15 58 -20 Q62 -25 65 -18 Q68 -10 72 -8" stroke="#2a5010" strokeWidth={1.5} fill="none"/>
          <ellipse cx={58} cy={-18} rx={5} ry={4} fill="#3a6818" opacity={0.7}/>
          <ellipse cx={68} cy={-12} rx={4} ry={3} fill="#3a6818" opacity={0.6}/>
          {/* Blue door */}
          <rect x={18} y={-20} width={14} height={22} fill="#1a4888" rx={1}/>
          <path d="M18 -20 Q25 -28 32 -20" fill="#1a4888"/>
          {/* Terracotta pots */}
          {[3,14,36,43].map((x,i)=>(<ellipse key={i} cx={x} cy={0} rx={3} ry={2} fill="#8b4020" opacity={0.8}/>))}
        </g>

        {/* House cluster 4 — highest on hill */}
        <g transform="translate(265,165)">
          <rect x={0} y={-38} width={42} height={40} fill="#ecdfc8" rx={1}/>
          <rect x={-2} y={-42} width={46} height={5} fill="#d8ccb4"/>
          <rect x={10} y={-18} width={12} height={20} fill="#2a5070" rx={0.5}/>
          <path d="M10 -18 Q16 -26 22 -18" fill="#2a5070"/>
          <rect x={4} y={-30} width={9} height={9} fill="#5888a0" rx={0.3}/>
          <rect x={30} y={-30} width={9} height={9} fill="#5888a0" rx={0.3}/>
          {/* Bell tower */}
          <rect x={42} y={-55} width={14} height={17} fill="#e0d4c0"/>
          <path d="M40 -55 Q49 -65 58 -55" fill="#d0c4b0"/>
          <line x1={49} y1={-68} x2={49} y2={-62} stroke="#8a6040" strokeWidth={1}/>
        </g>

        {/* House cluster 5 */}
        <g transform="translate(330,170)">
          <rect x={0} y={-36} width={40} height={38} fill="#e8dcc8" rx={1}/>
          <rect x={-2} y={-40} width={44} height={5} fill="#d4c8b4"/>
          <rect x={12} y={-16} width={10} height={18} fill="#3a5828" rx={0.5}/>
          <path d="M12 -16 Q17 -23 22 -16" fill="#3a5828"/>
          {[4,26].map((x,i)=>(<rect key={i} x={x} y={-28} width={8} height={8} fill="#4a7888" rx={0.3}/>))}
          {/* Cats on roof */}
          <ellipse cx={5} cy={-41} rx={3} ry={2} fill="#6a4820"/>
          <path d="M3 -43 L4 -46 M7 -43 L6 -46" stroke="#6a4820" strokeWidth={0.8}/>
        </g>

        {/* STREET SCENE */}
        {/* Cobblestone path */}
        <path d="M80 250 Q150 230 230 235 Q300 228 380 240" stroke="#6a5040" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7}/>
        {/* Cobble detail */}
        {[90,110,130,155,180,205,230,255,275,300,320,345].map((x,i)=>(
          <ellipse key={i} cx={x} cy={242+Math.sin(i)*3} rx={5} ry={3} fill="#5a4030" opacity={0.5}/>
        ))}

        {/* Marketplace table */}
        <rect x={140} y={225} width={40} height={5} fill="#8b5030" rx={1}/>
        <rect x={142} y={230} width={2} height={12} fill="#6a3818"/>
        <rect x={176} y={230} width={2} height={12} fill="#6a3818"/>
        {/* Amphorae on table */}
        {[148,158,168].map((x,i)=>(
          <g key={i} transform={`translate(${x},218)`}>
            <path d="M0 0 Q-3 4 -2 10 Q0 12 2 10 Q3 4 0 0Z" fill={i%2===0?"#8b3010":"#6b4820"}/>
            <path d="M-3 3 L-5 3 M3 3 L5 3" stroke={i%2===0?"#8b3010":"#6b4820"} strokeWidth={1}/>
          </g>
        ))}

        {/* Well */}
        <ellipse cx={280} cy={233} rx={10} ry={6} fill="#5a4030" stroke="#7a6040" strokeWidth={1}/>
        <rect x={273} y={215} width={3} height={18} fill="#6a4820"/>
        <rect x={284} y={215} width={3} height={18} fill="#6a4820"/>
        <rect x={272} y={212} width={16} height={3} fill="#5a3818" rx={0.5}/>

        {/* TORCH LIGHTS on walls */}
        {[60,155,250,350].map((x,i)=>(
          <g key={i} transform={`translate(${x},195)`}>
            <rect x={-1} y={-8} width={2} height={8} fill="#6a4820"/>
            {/* Flame */}
            <path d="M0 -8 Q-3 -16 0 -20 Q3 -16 0 -8Z" fill="#f5a020" opacity={0.9}/>
            <path d="M0 -9 Q-2 -15 0 -18 Q2 -15 0 -9Z" fill="#f5d020" opacity={0.8}/>
            {/* Glow */}
            <ellipse cx={0} cy={-14} rx={8} ry={8} fill="#e8880a" opacity={0.2}/>
          </g>
        ))}

        {/* Grape vines climbing walls */}
        <path d="M28 185 Q22 175 18 160 Q14 148 20 140" stroke="#3a5010" strokeWidth={2} fill="none"/>
        {[0,1,2,3].map(i=>(
          <ellipse key={i} cx={20+i*2} cy={165-i*7} rx={5+i} ry={4+i} fill="#2a5008" opacity={0.5}/>
        ))}
        <path d="M168 175 Q162 163 158 148" stroke="#3a5010" strokeWidth={1.5} fill="none"/>
        {[0,1,2].map(i=>(
          <ellipse key={i} cx={160+i} cy={163-i*7} rx={4+i} ry={3+i} fill="#2a5008" opacity={0.4}/>
        ))}

        {/* Foreground — stone path, lavender bushes, olive tree */}
        <path d="M0 270 Q100 255 200 260 Q300 255 400 265 L400 300 L0 300 Z" fill="url(#ground)"/>
        {/* Lavender */}
        {[20,55,85,290,330,370].map((x,i)=>(
          <g key={i} transform={`translate(${x},262)`}>
            {[...Array(5)].map((_,j)=>(
              <rect key={j} x={j*2-4} y={-8-j%2*3} width={1.5} height={8} fill="#8070c0" opacity={0.7} rx={0.5}/>
            ))}
          </g>
        ))}
        {/* Foreground olive tree */}
        <g transform="translate(120,255)">
          <path d="M0 0 Q-2 -20 0 -35 Q2 -20 0 0" stroke="#4a3818" strokeWidth={4} fill="none" strokeLinecap="round"/>
          <path d="M0 -20 Q-8 -30 -15 -25" stroke="#3a2810" strokeWidth={2} fill="none" strokeLinecap="round"/>
          <path d="M0 -25 Q8 -35 14 -30" stroke="#3a2810" strokeWidth={2} fill="none" strokeLinecap="round"/>
          <ellipse cx={-10} cy={-28} rx={12} ry={9} fill="#3a5018" opacity={0.8}/>
          <ellipse cx={12} cy={-33} rx={10} ry={8} fill="#2e4414" opacity={0.8}/>
          <ellipse cx={0} cy={-38} rx={8} ry={7} fill="#3a5018" opacity={0.7}/>
        </g>
        {/* Another olive */}
        <g transform="translate(360,258)">
          <path d="M0 0 Q-1 -18 0 -30 Q1 -18 0 0" stroke="#4a3818" strokeWidth={3.5} fill="none" strokeLinecap="round"/>
          <ellipse cx={-8} cy={-24} rx={11} ry={8} fill="#3a5018" opacity={0.75}/>
          <ellipse cx={9} cy={-28} rx={9} ry={7} fill="#2e4414" opacity={0.75}/>
        </g>

        {/* Figma tree */}
        <g transform="translate(230,258)">
          <rect x={-3} y={-28} width={6} height={28} fill="#5a3820" rx={1}/>
          <ellipse cx={0} cy={-32} rx={14} ry={12} fill="#3a6020" opacity={0.85}/>
          <ellipse cx={-6} cy={-28} rx={9} ry={8} fill="#2e5018" opacity={0.7}/>
          <ellipse cx={7} cy={-30} rx={9} ry={8} fill="#2e5018" opacity={0.7}/>
          {/* Figs */}
          {[[-4,-26],[-8,-20],[6,-24],[10,-18],[1,-32]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r={2} fill="#8b3050" opacity={0.7}/>
          ))}
        </g>

        {/* Ground overlay */}
        <rect x={0} y={270} width={400} height={30} fill="url(#ground)"/>
      </svg>

      {/* Content overlay */}
      <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", minHeight:"100vh", padding:"0 24px 48px", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(to top,rgba(26,4,8,0.98),rgba(26,4,8,0.7),transparent)", padding:"40px 32px 0", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#e8c840", letterSpacing:"0.42em", marginBottom:10, opacity:0.8 }}>THE BACCHIC QUARTER</div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(42px,8vw,80px)", color:"#fff8ee", lineHeight:0.88, letterSpacing:"0.04em", textShadow:"0 0 50px #c4303099", marginBottom:14 }}>THE DIONYSIAN</h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:15, color:"#e8a070", lineHeight:1.85, marginBottom:20, opacity:0.9 }}>
            A Greek hillside village where the wine flows and the torches never go out. The whitewashed houses smell of rosemary and old festivals. Every wall has a vine climbing it. Every door has been left open at least once for someone who needed it.
          </p>
          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["Population: 312","Open All Night","Wine flows uphill here","Everyone's invited","Always a festival somewhere"].map((tag,i) => (
              <div key={i} style={{ background:"#c4303020", border:"1px solid #c4303055", padding:"5px 12px", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#e8c840", letterSpacing:"0.12em" }}>{tag}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── THE APOLLONIAN — Marble city of light ──
function Apollonian() {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(180deg,#040812 0%,#0a1428 30%,#0e1c3a 60%,#060e20 100%)", position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>
      <div style={{ position:"fixed", inset:0, background:"linear-gradient(180deg,#04060e 0%,#0c1428 40%,#181e30 70%,#080e1c 100%)", zIndex:0 }}/>
      <Stars count={50} color="#c0d4f0"/>
      {/* Blue-white moon */}
      <div style={{ position:"fixed", top:"5%", left:"50%", transform:"translateX(-50%)", width:55, height:55, borderRadius:"50%", background:"radial-gradient(circle at 40% 35%,#e8f0ff,#b0c8e8)", boxShadow:"0 0 50px #4a7bc499, 0 0 100px #2a4a8833", zIndex:1 }}/>

      <svg style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:1, pointerEvents:"none" }} viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="marbGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c0cce0"/>
            <stop offset="100%" stopColor="#8898b8"/>
          </linearGradient>
          <linearGradient id="marbLight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e8f0ff" stopOpacity="0.9"/>
            <stop offset="60%" stopColor="#c0d0e8" stopOpacity="0.95"/>
            <stop offset="100%" stopColor="#9aaac8" stopOpacity="0.9"/>
          </linearGradient>
          <linearGradient id="seaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a3a6a"/>
            <stop offset="100%" stopColor="#0a1a38"/>
          </linearGradient>
          <filter id="marbGlow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>

        {/* Sea */}
        <path d="M0 240 Q100 230 200 235 Q300 228 400 234 L400 300 L0 300Z" fill="url(#seaGrad)"/>
        {/* Sea shimmer */}
        {[0,1,2,3,4].map(i=>(
          <path key={i} d={`M${i*80} 238 Q${i*80+20} 234 ${i*80+40} 238`} stroke="#4a7bc4" strokeWidth={0.8} fill="none" opacity={0.3}/>
        ))}

        {/* Acropolis hill */}
        <path d="M60 230 Q120 180 200 170 Q280 162 340 190 Q370 205 400 220 L400 300 L0 300 Z" fill="#1a2848"/>
        <path d="M80 220 Q140 175 200 168 Q260 160 320 182" fill="none" stroke="#2a3a68" strokeWidth={1.5}/>

        {/* PARTHENON-STYLE TEMPLE — centrepiece */}
        <g transform="translate(130,90)">
          {/* Stylobate (base steps) */}
          <rect x={0} y={75} width={140} height={5} fill="url(#marbLight)"/>
          <rect x={-4} y={80} width={148} height={5} fill="#b0bcd4"/>
          <rect x={-8} y={85} width={156} height={5} fill="#a0aec8"/>
          {/* Columns — 8 across */}
          {[0,17,34,51,68,85,102,119].map((x,i)=>(
            <g key={i}>
              <rect x={x+3} y={18} width={11} height={57} fill="url(#marbGrad)" rx={0.5}/>
              {/* Flutes */}
              {[1,3,5,7,9].map(f=>(<line key={f} x1={x+3+f} y1={18} x2={x+3+f} y2={75} stroke="#8898b8" strokeWidth={0.4} opacity={0.5}/>))}
              {/* Capital */}
              <rect x={x+1} y={14} width={15} height={4} fill="#c0cce0"/>
              <rect x={x} y={11} width={17} height={3} fill="#d0dce8"/>
            </g>
          ))}
          {/* Entablature */}
          <rect x={-4} y={6} width={148} height={5} fill="#d0dce8"/>
          <rect x={-4} y={2} width={148} height={4} fill="#c8d4e4"/>
          {/* Pediment / triangular gable */}
          <path d="M-6 2 L70 -28 L146 2 Z" fill="#d8e4f0" stroke="#b0c0d8" strokeWidth={0.8}/>
          {/* Pediment sculpture suggestion */}
          <ellipse cx={70} cy={-8} rx={15} ry={10} fill="#c8d4e4" opacity={0.6}/>
          <ellipse cx={40} cy={-2} rx={8} ry={6} fill="#c8d4e4" opacity={0.5}/>
          <ellipse cx={100} cy={-2} rx={8} ry={6} fill="#c8d4e4" opacity={0.5}/>
          {/* Roof ridge ornaments */}
          <path d="M68 -28 L70 -36 L72 -28" fill="#e8f0ff" stroke="#b0c0d8" strokeWidth={0.5}/>
          <path d="M-8 2 Q-10 -2 -6 0" fill="#d0dce8"/>
          <path d="M148 2 Q150 -2 146 0" fill="#d0dce8"/>
          {/* Moonlight glow on temple */}
          <rect x={-8} y={-36} width={156} height={162} fill="#e8f0ff" opacity={0.05}/>
        </g>

        {/* SMALLER TREASURY buildings */}
        <g transform="translate(40,175)">
          <rect x={0} y={30} width={4} height={4} fill="#b0bcd4"/>
          {[0,10,20,30].map((x,i)=>(<g key={i}><rect x={x+1} y={5} width={7} height={25} fill="#c0cce0"/><rect x={x} y={3} width={9} height={3} fill="#d0dce8"/></g>))}
          <rect x={-2} y={33} width={44} height={3} fill="#a0b0c8"/>
          <path d="M-3 3 L20 -8 L43 3 Z" fill="#ccd8e8"/>
        </g>

        <g transform="translate(315,180)">
          {[0,10,20].map((x,i)=>(<g key={i}><rect x={x+1} y={5} width={7} height={22} fill="#c0cce0"/><rect x={x} y={3} width={9} height={3} fill="#d0dce8"/></g>))}
          <rect x={-2} y={27} width={32} height={3} fill="#a0b0c8"/>
          <path d="M-2 3 L15 -7 L32 3 Z" fill="#ccd8e8"/>
        </g>

        {/* Sacred olive grove */}
        {[20,50,80,340,365,390].map((x,i)=>(
          <g key={i} transform={`translate(${x},${210+i%2*5})`}>
            <path d="M0 0 Q-1 -14 0 -22 Q1 -14 0 0" stroke="#2a3810" strokeWidth={2.5} fill="none" strokeLinecap="round"/>
            <ellipse cx={-5} cy={-18} rx={8} ry={7} fill="#3a5820" opacity={0.7}/>
            <ellipse cx={5} cy={-20} rx={7} ry={6} fill="#2e4a18" opacity={0.7}/>
          </g>
        ))}

        {/* AGORA — paved plaza */}
        <ellipse cx={200} cy={215} rx={60} ry={15} fill="#1a2840" stroke="#2a3a60" strokeWidth={0.8}/>
        {/* Statue on plinth */}
        <rect x={193} y={200} width={14} height={4} fill="#c0cce0" opacity={0.8}/>
        <rect x={196} y={186} width={8} height={14} fill="#d0dce8" opacity={0.9}/>
        <ellipse cx={200} cy={184} rx={5} ry={5} fill="#c8d4e4" opacity={0.9}/>

        {/* Torch flames reflected in sea */}
        {[80,160,240,320].map((x,i)=>(
          <g key={i}>
            <path d={`M${x} 240 Q${x+3} 248 ${x} 255`} stroke="#e8c84055" strokeWidth={1.5} fill="none"/>
          </g>
        ))}

        {/* Laurel wreath details scattered */}
        {[30,370].map((x,i)=>(
          <g key={i} transform={`translate(${x},205)`} opacity={0.3}>
            <path d="M0 0 Q-8 -8 -5 -15 Q0 -10 0 0Z" fill="#3a6020"/>
            <path d="M0 0 Q8 -8 5 -15 Q0 -10 0 0Z" fill="#3a6020"/>
          </g>
        ))}
      </svg>

      <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", minHeight:"100vh", padding:"0 24px 48px", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(to top,rgba(4,8,18,0.98),rgba(4,8,18,0.7),transparent)", padding:"40px 32px 0", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#e8c840", letterSpacing:"0.42em", marginBottom:10, opacity:0.8 }}>THE SOLAR MERIDIAN</div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(42px,8vw,80px)", color:"#e8f0ff", lineHeight:0.88, letterSpacing:"0.04em", textShadow:"0 0 50px #4a7bc499", marginBottom:14 }}>THE APOLLONIAN</h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:15, color:"#a0c0e8", lineHeight:1.85, marginBottom:20, opacity:0.9 }}>
            A marble city on a cliff above the sea. Every building is a theorem made stone. The Parthenon sits at the crown, its columns catching moonlight like a musical instrument catches sound. The people here believe that beauty and truth are the same word in a better language.
          </p>
          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["Population: 284","Marble & Moonlight","The Acropolis","Sacred Olive Grove","Architecture as Truth"].map((tag,i) => (
              <div key={i} style={{ background:"#4a7bc420", border:"1px solid #4a7bc455", padding:"5px 12px", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#e8c840", letterSpacing:"0.12em" }}>{tag}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── THE HERMETIC — Hidden library city between dimensions ──
function Hermetic() {
  const [candle, setCandle] = useState(0);
  useEffect(() => { const id = setInterval(() => setCandle(c => c + 1), 100); return () => clearInterval(id); }, []);

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(180deg,#060008 0%,#0e0818 40%,#180e28 70%,#0c0818 100%)", position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>
      <div style={{ position:"fixed", inset:0, background:"radial-gradient(ellipse at 50% 40%,#4a1a6a22 0%,transparent 60%)", zIndex:0 }}/>
      <Stars count={40} color="#c8a0e8"/>

      <svg style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:1, pointerEvents:"none" }} viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="stoneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2a1840"/>
            <stop offset="100%" stopColor="#180c28"/>
          </linearGradient>
          <radialGradient id="candleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e8880a" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#e8880a" stopOpacity="0"/>
          </radialGradient>
          <filter id="hermGlow"><feGaussianBlur stdDeviation="3"/></filter>
        </defs>

        {/* Misty ground */}
        <path d="M0 240 Q200 230 400 238 L400 300 L0 300Z" fill="#0e0820"/>
        {/* Mist layers */}
        {[0,1,2].map(i=>(
          <path key={i} d={`M0 ${245+i*5} Q100 ${240+i*5} 200 ${243+i*5} Q300 ${238+i*5} 400 ${244+i*5}`} stroke="#8a60a0" strokeWidth={3+i*2} fill="none" opacity={0.06}/>
        ))}

        {/* GREAT LIBRARY — central building */}
        <g transform="translate(100,80)">
          {/* Foundation */}
          <rect x={-5} y={155} width={210} height={8} fill="#1a0c28"/>
          {/* Main body */}
          <rect x={0} y={40} width={200} height={115} fill="#221038"/>
          {/* Stone texture */}
          {[0,1,2,3,4,5,6,7,8,9,10].map(r=>(
            <rect key={r} x={0} y={40+r*12} width={200} height={1} fill="#2e1848" opacity={0.6}/>
          ))}
          {/* Massive arched entrance */}
          <path d="M75 155 L75 90 Q100 65 125 90 L125 155 Z" fill="#12082a"/>
          <path d="M75 90 Q100 65 125 90" stroke="#8a4abf" strokeWidth={2} fill="none"/>
          {/* Pilasters on facade */}
          {[10,45,80,115,150,180].map((x,i)=>(
            <g key={i}>
              <rect x={x} y={38} width={8} height={117} fill="#2e1848"/>
              <rect x={x-2} y={35} width={12} height={5} fill="#3a2050"/>
              <rect x={x-2} y={153} width={12} height={4} fill="#3a2050"/>
            </g>
          ))}
          {/* Rose window */}
          <circle cx={100} cy={65} r={18} fill="#12082a" stroke="#8a4abf" strokeWidth={1.5}/>
          {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg,i)=>(
            <line key={i} x1={100+Math.cos(deg*Math.PI/180)*8} y1={65+Math.sin(deg*Math.PI/180)*8} x2={100+Math.cos(deg*Math.PI/180)*17} y2={65+Math.sin(deg*Math.PI/180)*17} stroke="#c882e8" strokeWidth={0.8} opacity={0.7}/>
          ))}
          <circle cx={100} cy={65} r={5} fill="#8a4abf" opacity={0.8}/>
          {/* Lit windows — candle flicker */}
          {[[15,80],[35,95],[155,80],[175,95],[15,110],[175,110]].map(([x,y],i)=>(
            <g key={i}>
              <rect x={x} y={y} width={18} height={22} fill="#12082a" rx={1}/>
              <path d={`M${x+2} ${y+22} L${x+2} ${y+8} Q${x+9} ${y+3} ${x+16} ${y+8} L${x+16} ${y+22}Z`} fill="#e8880a" opacity={0.15+Math.sin(candle*0.1+i)*0.08}/>
              <ellipse cx={x+9} cy={y+10} rx={6} ry={4} fill="#e8c840" opacity={0.08+Math.sin(candle*0.08+i)*0.04}/>
            </g>
          ))}
          {/* Pediment */}
          <path d="M-8 38 L100 5 L208 38Z" fill="#2a1440" stroke="#8a4abf" strokeWidth={1}/>
          <text x={100} y={28} textAnchor="middle" fontSize={14} fill="#c882e8" fontFamily="Georgia,serif" opacity={0.7}>☿</text>
          {/* Towers */}
          <rect x={-15} y={0} width={24} height={38} fill="#221038"/>
          <path d="M-16 0 L-3 -20 L10 0Z" fill="#2a1848"/>
          <rect x={191} y={0} width={24} height={38} fill="#221038"/>
          <path d="M190 0 L203 -20 L216 0Z" fill="#2a1848"/>
        </g>

        {/* SECONDARY BUILDINGS — smaller libraries, archives */}
        <g transform="translate(30,160)">
          <rect x={0} y={0} width={55} height={75} fill="#1e0c30"/>
          {[0,12,24,36,48,60].map(y=>(<rect key={y} x={0} y={y} width={55} height={0.8} fill="#2a1440" opacity={0.5}/>))}
          {[8,22,38].map((x,i)=>(<rect key={i} x={x} y={15} width={10} height={14} fill="#12082a" rx={0.5}/>))}
          <path d="M-2 0 L27.5 -18 L57 0Z" fill="#281440"/>
          <text x={28} y={-6} textAnchor="middle" fontSize={8} fill="#8a4abf" fontFamily="Georgia,serif" opacity={0.6}>△</text>
        </g>
        <g transform="translate(318,165)">
          <rect x={0} y={0} width={52} height={70} fill="#1e0c30"/>
          {[8,22,38].map((x,i)=>(<rect key={i} x={x} y={15} width={10} height={13} fill="#12082a" rx={0.5}/>))}
          <path d="M-2 0 L26 -16 L54 0Z" fill="#281440"/>
        </g>

        {/* Cobblestone plaza with alchemical circle */}
        <ellipse cx={200} cy={232} rx={55} ry={14} fill="#180c28" stroke="#3a1850" strokeWidth={0.8}/>
        <ellipse cx={200} cy={232} rx={35} ry={9} fill="none" stroke="#8a4abf" strokeWidth={0.5} opacity={0.4}/>
        <ellipse cx={200} cy={232} rx={18} ry={5} fill="none" stroke="#c882e8" strokeWidth={0.5} opacity={0.4}/>
        {/* Alchemical symbols at cardinal points */}
        {["☿","△","☽","☉"].map((s,i)=>(
          <text key={i} x={200+Math.cos(i*Math.PI/2)*28} y={234+Math.sin(i*Math.PI/2)*8} textAnchor="middle" fontSize={5} fill="#8a4abf" fontFamily="Georgia,serif" opacity={0.5}>{s}</text>
        ))}

        {/* Street lamps — purple glow */}
        {[60,140,260,340].map((x,i)=>(
          <g key={i} transform={`translate(${x},220)`}>
            <rect x={-1} y={-22} width={2} height={22} fill="#3a2050"/>
            <ellipse cx={0} cy={-24} rx={8} ry={8} fill="#8a4abf" opacity={0.15+Math.sin(candle*0.05+i)*0.05} filter="url(#hermGlow)"/>
            <path d="M-2 -22 Q0 -28 2 -22" fill="#c882e8" opacity={0.8}/>
          </g>
        ))}

        {/* Strange plants — night-blooming */}
        {[25,90,310,375].map((x,i)=>(
          <g key={i} transform={`translate(${x},238)`}>
            <path d="M0 0 Q-2 -12 0 -18" stroke="#4a2060" strokeWidth={2} fill="none"/>
            {[0,1,2].map(j=>(<ellipse key={j} cx={-4+j*4} cy={-10-j*3} rx={4+j} ry={3+j} fill="#4a1860" opacity={0.5}/>))}
            {/* Glowing bloom */}
            <circle cx={0} cy={-20} r={3} fill="#8a4abf" opacity={0.6+Math.sin(candle*0.07+i)*0.2}/>
          </g>
        ))}

        {/* Floating lanterns */}
        {[0,1,2,3].map(i=>(
          <g key={i} transform={`translate(${80+i*70},${160-i*15})`} style={{ animation:`lanternFloat ${4+i}s ease-in-out ${i*0.8}s infinite` }}>
            <rect x={-4} y={-8} width={8} height={10} fill="#c882e8" opacity={0.3} rx={1}/>
            <ellipse cx={0} cy={-8} rx={4} ry={2} fill="#c882e8" opacity={0.4}/>
            <ellipse cx={0} cy={2} rx={4} ry={2} fill="#c882e8" opacity={0.4}/>
            <ellipse cx={0} cy={-3} rx={3} ry={3} fill="#e8880a" opacity={0.4+Math.sin(candle*0.1+i)*0.2}/>
          </g>
        ))}
      </svg>

      <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", minHeight:"100vh", padding:"0 24px 48px", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(to top,rgba(6,0,8,0.98),rgba(6,0,8,0.7),transparent)", padding:"40px 32px 0", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#c882e8", letterSpacing:"0.42em", marginBottom:10, opacity:0.8 }}>THE LIMINAL DISTRICT</div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(42px,8vw,80px)", color:"#f0e8ff", lineHeight:0.88, letterSpacing:"0.04em", textShadow:"0 0 50px #8a4abf99", marginBottom:14 }}>THE HERMETIC</h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:15, color:"#c8a0d8", lineHeight:1.85, marginBottom:20, opacity:0.9 }}>
            A city of libraries, archways, and streets that don't follow maps. The Great Library at the centre holds every book that was ever lost or burned. Candlelight flickers in every window at every hour. The streets rearrange slightly each night — only initiates can navigate by morning.
          </p>
          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["Population: 198","The Great Library","Streets Shift at Night","All Candles Lit","Hidden Thresholds"].map((tag,i) => (
              <div key={i} style={{ background:"#8a4abf20", border:"1px solid #8a4abf55", padding:"5px 12px", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#c882e8", letterSpacing:"0.12em" }}>{tag}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── THE STOIC — Quiet mountain monastery ──
function Stoic() {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(180deg,#040a04 0%,#0a1408 40%,#101c0c 70%,#060c04 100%)", position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>
      <div style={{ position:"fixed", inset:0, background:"linear-gradient(180deg,#040804 0%,#0c1608 45%,#182010 70%,#0e140a 100%)", zIndex:0 }}/>
      <Stars count={70} color="#d0e8c0"/>
      {/* Pale cold moon */}
      <div style={{ position:"fixed", top:"7%", right:"18%", width:45, height:45, borderRadius:"50%", background:"radial-gradient(circle at 45% 40%,#e0ecd8,#a8c098)", boxShadow:"0 0 30px #5abf3a44, 0 0 60px #3a8a2022", zIndex:1 }}/>

      <svg style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:1, pointerEvents:"none" }} viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="stoneMtn" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a2a10"/>
            <stop offset="100%" stopColor="#0a1408"/>
          </linearGradient>
          <linearGradient id="snowCap" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0ead8"/>
            <stop offset="100%" stopColor="#c0d0b8"/>
          </linearGradient>
        </defs>

        {/* Far mountain range */}
        <path d="M0 220 Q40 150 80 165 Q120 140 160 158 Q200 130 240 148 Q280 120 320 138 Q360 110 400 130 L400 300 L0 300Z" fill="#0e1808"/>
        {/* Snow caps */}
        <path d="M80 165 Q90 152 100 158 Q110 145 120 152 Q115 165 105 168 Q95 170 80 165Z" fill="url(#snowCap)" opacity={0.5}/>
        <path d="M200 130 Q212 118 224 125 Q218 138 208 140 Q200 138 200 130Z" fill="url(#snowCap)" opacity={0.45}/>
        <path d="M320 138 Q330 126 342 132 Q336 144 326 145 Q320 143 320 138Z" fill="url(#snowCap)" opacity={0.4}/>

        {/* Mid mountain */}
        <path d="M0 240 Q60 190 120 200 Q180 182 240 195 Q300 178 360 192 Q380 200 400 205 L400 300 L0 300Z" fill="#121e0a"/>

        {/* Pine forest */}
        {[10,30,50,70,90,310,330,350,370,390].map((x,i)=>(
          <g key={i} transform={`translate(${x},${195+i%2*5})`}>
            <polygon points="0,-28 -7,0 7,0" fill="#1a2e0e"/>
            <polygon points="0,-20 -9,5 9,5" fill="#162808"/>
            <polygon points="0,-10 -11,10 11,10" fill="#1e3410"/>
            <rect x={-2} y={10} width={4} height={5} fill="#2a1808"/>
          </g>
        ))}

        {/* MONASTERY COMPLEX on plateau */}
        <g transform="translate(140,155)">
          {/* Plateau */}
          <rect x={-10} y={60} width={130} height={8} fill="#1a2810"/>

          {/* Main hall */}
          <rect x={20} y={10} width={70} height={52} fill="#1e2c14"/>
          {/* Stone coursing */}
          {[0,1,2,3,4].map(r=>(<rect key={r} x={20} y={10+r*10} width={70} height={0.8} fill="#2a3c1a" opacity={0.5}/>))}
          {/* Roof */}
          <path d="M18 10 L55 -8 L92 10Z" fill="#162010"/>
          <path d="M18 10 L55 -8 L92 10" stroke="#2a3818" strokeWidth={0.8} fill="none"/>
          {/* Bell */}
          <rect x={51} y={-22} width={8} height={14} fill="#1e2c10"/>
          <path d="M50 -22 Q55 -28 60 -22" fill="#283818"/>

          {/* Windows with warm light */}
          {[28,48,68].map((x,i)=>(<rect key={i} x={x} y={22} width={12} height={16} fill="#e8880a" opacity={0.12} rx={0.5}/>))}
          {[28,48,68].map((x,i)=>(<rect key={i} x={x} y={22} width={12} height={16} fill="none" stroke="#2a3c1a" strokeWidth={0.8} rx={0.5}/>))}

          {/* Meditation garden — raked gravel */}
          <rect x={0} y={32} width={18} height={28} fill="#1a2810"/>
          {[0,1,2,3,4].map(i=>(<path key={i} d={`M1 ${36+i*5} Q9 ${34+i*5} 17 ${36+i*5}`} stroke="#2a3c18" strokeWidth={0.6} fill="none" opacity={0.6}/>))}
          {/* Single stone */}
          <ellipse cx={9} cy={44} rx={3} ry={2} fill="#2a3c18"/>

          {/* Cloister walk */}
          <rect x={90} y={20} width={20} height={40} fill="#182210"/>
          {[20,28,36,44].map((y,i)=>(<rect key={i} x={91} y={y} width={18} height={0.6} fill="#223018" opacity={0.5}/>))}

          {/* Cells/rooms row */}
          {[0,1,2,3].map(i=>(<g key={i} transform={`translate(${i*14},50)`}><rect x={0} y={0} width={12} height={10} fill="#1a2810"/><rect x={3} y={2} width={6} height={6} fill="#e8880a" opacity={0.08}/><rect x={3} y={2} width={6} height={6} fill="none" stroke="#2a3c1a" strokeWidth={0.5}/></g>))}
        </g>

        {/* Stone path down mountain */}
        <path d="M196 215 Q190 230 185 245 Q180 260 178 275" stroke="#2a3c18" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round"/>
        {/* Path stones */}
        {[0,1,2,3,4,5].map(i=>(<ellipse key={i} cx={194-i*3} cy={218+i*10} rx={4} ry={2.5} fill="#2a3c18" opacity={0.4}/>))}

        {/* Solitary figures — meditating */}
        {[110,280].map((x,i)=>(
          <g key={i} transform={`translate(${x},230)`} opacity={0.5}>
            <ellipse cx={0} cy={0} rx={5} ry={3} fill="#1a2810"/>
            <circle cx={0} cy={-7} r={3} fill="#3a2818"/>
          </g>
        ))}

        {/* Wild herbs in foreground */}
        {[20,60,100,280,320,370].map((x,i)=>(
          <g key={i} transform={`translate(${x},252)`}>
            {[...Array(4)].map((_,j)=>(<rect key={j} x={j*3-4} y={-6-j%2*3} width={1.5} height={6} fill="#4a7828" opacity={0.6} rx={0.5}/>))}
          </g>
        ))}

        {/* Single fire — lone hearth */}
        <g transform="translate(200,248)">
          <path d="M0 0 Q-3 -8 0 -12 Q3 -8 0 0Z" fill="#f5a020" opacity={0.85}/>
          <path d="M0 0 Q-2 -6 0 -9 Q2 -6 0 0Z" fill="#f5d020" opacity={0.8}/>
          <ellipse cx={0} cy={1} rx={4} ry={1.5} fill="#3a1808" opacity={0.6}/>
        </g>

        {/* Ground */}
        <rect x={0} y={265} width={400} height={35} fill="#101808"/>
      </svg>

      <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", minHeight:"100vh", padding:"0 24px 48px", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(to top,rgba(4,10,4,0.98),rgba(4,10,4,0.7),transparent)", padding:"40px 32px 0", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#a8e878", letterSpacing:"0.42em", marginBottom:10, opacity:0.8 }}>THE GRANITE GARDEN</div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(42px,8vw,80px)", color:"#e8ffe0", lineHeight:0.88, letterSpacing:"0.04em", textShadow:"0 0 50px #5abf3a88", marginBottom:14 }}>THE STOIC</h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:15, color:"#a0c880", lineHeight:1.85, marginBottom:20, opacity:0.9 }}>
            A mountain monastery above the treeline. The cells are simple. The meditation garden has one stone. The path down is long enough that you know yourself by the time you arrive. The people here are terrifyingly calm. They have a single fire that never goes out.
          </p>
          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["Population: 156","One Fire Always Burning","The Meditation Garden","Stone Path Only","Silence is the Point"].map((tag,i) => (
              <div key={i} style={{ background:"#5abf3a20", border:"1px solid #5abf3a55", padding:"5px 12px", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#a8e878", letterSpacing:"0.12em" }}>{tag}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── STUBS FOR REMAINING 4 — Platonic, Erotics, Katabatic, Socratic ──
// (built with full scenes like the above)
function Platonic() {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(180deg,#120a02 0%,#1e1004 50%,#160c02 100%)", position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>
      <div style={{ position:"fixed", inset:0, background:"radial-gradient(ellipse at 50% 30%,#e87a2022 0%,transparent 60%)", zIndex:0 }}/>
      <Stars count={60} color="#f0c880"/>
      <div style={{ position:"fixed", top:"4%", left:"50%", transform:"translateX(-50%)", width:65, height:65, borderRadius:"50%", background:"radial-gradient(circle at 38% 35%,#f5e0a0,#d4a840)", boxShadow:"0 0 60px #e87a2088, 0 0 120px #e87a2033", zIndex:1 }}/>

      <svg style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:1, pointerEvents:"none" }} viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="platoHill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2a1808"/>
            <stop offset="100%" stopColor="#140c04"/>
          </linearGradient>
        </defs>
        {/* Ridge — high plateau */}
        <path d="M0 230 Q80 175 160 168 Q240 158 320 172 Q370 182 400 195 L400 300 L0 300Z" fill="#1a0e06"/>
        {/* Far ridge even higher */}
        <path d="M0 250 Q100 195 200 185 Q300 175 400 200 L400 300 L0 300Z" fill="#100a04"/>

        {/* CAVE ENTRANCE — allegorical */}
        <g transform="translate(160,158)">
          <path d="M0 80 Q0 20 40 10 Q80 20 80 80Z" fill="#0e0806"/>
          <path d="M5 80 Q5 25 40 15 Q75 25 75 80Z" fill="#1a0e08"/>
          {/* Shadow puppets on cave wall */}
          <ellipse cx={25} cy={55} rx={12} ry={16} fill="#e87a20" opacity={0.06}/>
          <ellipse cx={55} cy={50} rx={10} ry={18} fill="#e87a20" opacity={0.05}/>
          {/* Dim firelight inside */}
          <ellipse cx={40} cy={70} rx={15} ry={8} fill="#e8880a" opacity={0.1}/>
        </g>

        {/* Hilltop town — built high above */}
        {/* Houses with orange-painted walls, flat roofs */}
        {[
          [40,165,38,45],[90,158,32,42],[145,152,42,50],[240,160,36,44],[300,162,40,48],[355,168,34,42]
        ].map(([x,y,w,h],i)=>(
          <g key={i} transform={`translate(${x},${y})`}>
            <rect x={0} y={-h} width={w} height={h} fill={i%2===0?"#5a2e08":"#7a3a08"}/>
            <rect x={-2} y={-h-4} width={w+4} height={5} fill={i%2===0?"#6a3808":"#8a4008"}/>
            {/* Window */}
            <rect x={w/2-4} y={-h+8} width={8} height={10} fill="#12080a" rx={0.5}/>
            {/* Lit warm */}
            <rect x={w/2-3} y={-h+9} width={6} height={8} fill="#e8880a" opacity={0.15}/>
          </g>
        ))}

        {/* Golden ratio spiral path */}
        <path d="M200 185 Q180 200 175 220 Q170 240 185 252 Q210 260 230 250 Q255 240 255 220 Q255 198 238 190 Q218 182 205 188" stroke="#e87a20" strokeWidth={0.8} fill="none" opacity={0.2}/>

        {/* Philosophers walking */}
        {[80,200,320].map((x,i)=>(
          <g key={i} transform={`translate(${x},230)`} opacity={0.5}>
            <rect x={-2} y={-18} width={4} height={12} fill="#6a4020"/>
            <circle cx={0} cy={-20} r={3.5} fill="#c8a070"/>
            <path d="M-4 -10 L-8 0 M4 -10 L8 0" stroke="#6a4020" strokeWidth={1.5}/>
          </g>
        ))}

        {/* Poppy fields */}
        {[20,40,60,340,360,380].map((x,i)=>(
          <g key={i} transform={`translate(${x},248)`}>
            <rect x={-1} y={-8} width={2} height={8} fill="#3a5010" rx={0.5}/>
            <circle cx={0} cy={-9} r={2.5} fill="#c43010" opacity={0.7}/>
          </g>
        ))}
        <rect x={0} y={265} width={400} height={35} fill="#140e06"/>
      </svg>

      <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", minHeight:"100vh", padding:"0 24px 48px", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(to top,rgba(18,10,2,0.98),rgba(18,10,2,0.7),transparent)", padding:"40px 32px 0", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#f0a840", letterSpacing:"0.42em", marginBottom:10, opacity:0.8 }}>THE UPPER CAVE</div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(42px,8vw,80px)", color:"#fff8ee", lineHeight:0.88, letterSpacing:"0.04em", textShadow:"0 0 50px #e87a2099", marginBottom:14 }}>THE PLATONIC</h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:15, color:"#e8b880", lineHeight:1.85, marginBottom:20, opacity:0.9 }}>
            A hilltop town above the cave mouth. The residents came up from the cave below and built their houses facing outward — toward the sun. The golden light here is different. Walls are painted warm ochre. Philosophers walk the spiral path at dusk. The cave entrance still gapes below.
          </p>
          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["Population: 221","The Cave Below","Golden Hour Eternal","Poppy Fields","The Spiral Path"].map((tag,i) => (
              <div key={i} style={{ background:"#e87a2020", border:"1px solid #e87a2055", padding:"5px 12px", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#f0a840", letterSpacing:"0.12em" }}>{tag}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Erotics() {
  const [petals, setPetals] = useState([]);
  useEffect(() => {
    const id = setInterval(() => setPetals(p => [...p.slice(-20), { id:Math.random(), x:5+Math.random()*90, rot:Math.random()*360 }]), 400);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(180deg,#0e0008 0%,#1a0012 40%,#220818 70%,#160008 100%)", position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>
      <div style={{ position:"fixed", inset:0, background:"radial-gradient(ellipse at 50% 40%,#c8103822 0%,transparent 55%)", zIndex:0 }}/>
      <Stars count={55} color="#f0a0b8"/>
      {petals.map(p => (<div key={p.id} style={{ position:"fixed", left:`${p.x}%`, top:"-3%", width:10, height:7, borderRadius:"50% 0 50% 0", background:"linear-gradient(135deg,#c43030,#8b0030)", opacity:0.7, animation:"petalFall 3.8s ease-in forwards", transform:`rotate(${p.rot}deg)`, pointerEvents:"none", zIndex:3 }}/>))}
      <div style={{ position:"fixed", top:"5%", right:"15%", width:52, height:52, borderRadius:"50%", background:"radial-gradient(circle at 38% 35%,#ffe0e8,#e8a0b0)", boxShadow:"0 0 40px #e8204a77, 0 0 80px #c8103833", zIndex:1 }}/>

      <svg style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:1, pointerEvents:"none" }} viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
        {/* Rose garden city */}
        <path d="M0 240 Q100 220 200 225 Q300 218 400 228 L400 300 L0 300Z" fill="#1a0810"/>
        <path d="M0 255 Q100 240 200 244 Q300 238 400 248 L400 300 L0 300Z" fill="#140608"/>

        {/* Labyrinthine hedge walls */}
        {[[20,200,8,60],[40,200,80,8],[40,252,80,8],[120,200,8,60],[120,220,50,8],[170,220,8,40],[100,228,8,32]].map(([x,y,w,h],i)=>(
          <rect key={i} x={x} y={y} width={w} height={h} fill="#3a1820" rx={0.5}/>
        ))}
        {[[220,200,8,60],[220,200,80,8],[300,200,8,60],[240,252,60,8],[240,228,50,8],[290,220,8,40]].map(([x,y,w,h],i)=>(
          <rect key={i} x={x} y={y} width={w} height={h} fill="#3a1820" rx={0.5}/>
        ))}

        {/* Rose bushes on hedges */}
        {[[24,195],[44,195],[80,195],[122,195],[125,218],[175,218],[225,195],[265,195],[303,195],[245,218]].map(([x,y],i)=>(
          <g key={i} transform={`translate(${x},${y})`}>
            <circle cx={0} cy={0} r={4} fill="#c43030" opacity={0.8}/>
            <circle cx={-3} cy={-2} r={3} fill="#8b0030" opacity={0.7}/>
            <circle cx={3} cy={-1} r={3} fill="#c43030" opacity={0.6}/>
          </g>
        ))}

        {/* MAIN PALAZZO */}
        <g transform="translate(155,148)">
          <rect x={0} y={0} width={90} height={72} fill="#2a1020"/>
          {[0,12,24,36,48,60].map(r=>(<rect key={r} x={0} y={r} width={90} height={0.8} fill="#381828" opacity={0.4}/>))}
          {/* Arched windows */}
          {[10,30,50,70].map((x,i)=>(<g key={i}><rect x={x} y={15} width={12} height={20} fill="#120808" rx={0.5}/><path d={`M${x} 15 Q${x+6} 9 ${x+12} 15`} fill="#120808"/><rect x={x+1} y={16} width={10} height={18} fill="#e8204a" opacity={0.08}/></g>))}
          {/* Ornate balcony */}
          <rect x={-5} y={35} width={100} height={4} fill="#381828"/>
          {[0,10,20,30,40,50,60,70,80,90].map((x,i)=>(<rect key={i} x={x} y={36} width={2} height={12} fill="#2a1420" rx={0.5}/>))}
          {/* Roof */}
          <path d="M-5 0 Q45 -18 95 0" fill="none" stroke="#481a28" strokeWidth={1}/>
          <rect x={35} y={-20} width={20} height={22} fill="#281018"/>
          <path d="M34 -20 Q45 -30 56 -20" fill="#2a1020"/>
        </g>

        {/* Fountain with roses */}
        <g transform="translate(195,230)">
          <ellipse cx={0} cy={0} rx={18} ry={8} fill="#1a0810" stroke="#c43030" strokeWidth={0.8}/>
          <ellipse cx={0} cy={-2} rx={12} ry={5} fill="#120608" stroke="#e8204a" strokeWidth={0.5}/>
          <rect x={-1.5} y={-18} width={3} height={18} fill="#381828"/>
          <ellipse cx={0} cy={-20} rx={5} ry={3} fill="#c43030" opacity={0.6}/>
          {/* Petals in water */}
          {[-8,-4,0,5,10].map((x,i)=>(<ellipse key={i} cx={x} cy={i%2===0?-1:1} rx={3} ry={1.5} fill="#c43030" opacity={0.4}/>))}
        </g>

        {/* Climbing roses on buildings */}
        <path d="M155 220 Q150 205 152 188 Q153 175 155 162" stroke="#3a1820" strokeWidth={2} fill="none"/>
        {[0,1,2,3].map(i=>(<circle key={i} cx={152+i*0.5} cy={210-i*12} r={4+i%2} fill="#8b0030" opacity={0.6}/>))}
        <path d="M245 220 Q250 205 248 185" stroke="#3a1820" strokeWidth={2} fill="none"/>
        {[0,1,2].map(i=>(<circle key={i} cx={249-i*0.5} cy={212-i*12} r={4} fill="#c43030" opacity={0.6}/>))}

        {/* Cypress trees */}
        {[45,350].map((x,i)=>(
          <g key={i} transform={`translate(${x},220)`}>
            <rect x={-3} y={-50} width={6} height={50} fill="#1e1818" rx={2}/>
            <ellipse cx={0} cy={-55} rx={7} ry={20} fill="#2e1820" opacity={0.9}/>
          </g>
        ))}

        <rect x={0} y={265} width={400} height={35} fill="#100608"/>
      </svg>

      <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", minHeight:"100vh", padding:"0 24px 48px", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(to top,rgba(14,0,8,0.98),rgba(14,0,8,0.7),transparent)", padding:"40px 32px 0", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#ff5888", letterSpacing:"0.42em", marginBottom:10, opacity:0.8 }}>THE ROSE LABYRINTH</div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(42px,8vw,80px)", color:"#fff0f8", lineHeight:0.88, letterSpacing:"0.04em", textShadow:"0 0 50px #e8204a99", marginBottom:14 }}>THE EROTICS</h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:15, color:"#e890a0", lineHeight:1.85, marginBottom:20, opacity:0.9 }}>
            A labyrinthine rose garden city — part palazzo, part maze. Rose petals fall constantly. The hedges rearrange at midnight. The fountain at the centre always has fresh roses floating in it. Everyone who enters leaves changed. The streets are beautiful and confusing on purpose.
          </p>
          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["Population: 267","The Maze Rearranges","Rose Petals Always Falling","Fountain of Roses","Everyone Leaves Changed"].map((tag,i) => (
              <div key={i} style={{ background:"#e8204a20", border:"1px solid #e8204a55", padding:"5px 12px", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#ff5888", letterSpacing:"0.12em" }}>{tag}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Katabatic() {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(180deg,#020208 0%,#060818 40%,#0a0c20 70%,#040610 100%)", position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>
      <div style={{ position:"fixed", inset:0, background:"radial-gradient(ellipse at 50% 60%,#2a3a7022 0%,transparent 55%)", zIndex:0 }}/>
      <Stars count={30} color="#a0b0e8"/>
      {/* Dim crescent */}
      <div style={{ position:"fixed", top:"8%", left:"14%", width:40, height:40, borderRadius:"50%", background:"radial-gradient(circle at 35% 35%,#c0c8e0,#7080a8)", boxShadow:"0 0 20px #4a6abf44", zIndex:1, clipPath:"polygon(0 0,75% 0,100% 100%,0 100%)" }}/>

      <svg style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:1, pointerEvents:"none" }} viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="styxRiver" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a2040"/>
            <stop offset="100%" stopColor="#0a1028"/>
          </linearGradient>
          <linearGradient id="caveWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0e1020"/>
            <stop offset="100%" stopColor="#080a18"/>
          </linearGradient>
        </defs>

        {/* Cave ceiling */}
        <path d="M0 0 Q50 30 100 20 Q150 10 200 25 Q250 15 300 28 Q350 18 400 22 L400 0Z" fill="#060810"/>
        {/* Stalactites */}
        {[20,55,90,130,170,205,240,280,315,350,385].map((x,i)=>(
          <path key={i} d={`M${x-3} 0 Q${x} ${8+i%3*4} ${x+3} 0`} fill="#0e1020"/>
        ))}

        {/* Underground river — Styx */}
        <path d="M0 185 Q80 175 160 180 Q240 170 320 178 Q370 183 400 178 L400 215 Q370 210 320 208 Q240 200 160 210 Q80 205 0 215Z" fill="url(#styxRiver)"/>
        {/* River shimmer */}
        {[0,1,2,3].map(i=>(<path key={i} d={`M${i*100} 190 Q${i*100+25} 186 ${i*100+50} 190`} stroke="#4a6abf" strokeWidth={1} fill="none" opacity={0.3}/>))}
        {/* Ferryman's boat */}
        <path d="M175 182 Q200 174 225 182 L222 192 L178 192Z" fill="#08081a" stroke="#4a6abf" strokeWidth={0.8}/>
        <line x1={200} y1={174} x2={200} y2={162} stroke="#3a3858" strokeWidth={1.5}/>
        {/* Figure on boat */}
        <rect x={196} y={178} width={3} height={8} fill="#1a1828"/>
        <circle cx={197.5} cy={176} r={2.5} fill="#2a2838"/>

        {/* UNDERGROUND CITY — carved into cave walls */}
        {/* Left bank buildings */}
        <g transform="translate(10,130)">
          {[[0,0,30,55],[35,8,25,47],[65,0,32,55],[100,10,22,45],[126,2,28,53]].map(([x,y,w,h],i)=>(
            <g key={i} transform={`translate(${x},${y})`}>
              <rect x={0} y={0} width={w} height={h} fill="url(#caveWall)"/>
              <rect x={0} y={0} width={w} height={0.8} fill="#2a3050" opacity={0.5}/>
              {/* Cave-carved windows */}
              {[0,1].map(j=>(<g key={j}><rect x={j*12+3} y={8} width={8} height={10} fill="#06060e" rx={0.5}/><rect x={j*12+4} y={9} width={6} height={8} fill="#4a6abf" opacity={0.12}/></g>))}
              {/* Door */}
              <path d={`M${w/2-4} ${h} L${w/2-4} ${h-16} Q${w/2} ${h-20} ${w/2+4} ${h-16} L${w/2+4} ${h}Z`} fill="#06060e"/>
            </g>
          ))}
        </g>

        {/* Right bank buildings */}
        <g transform="translate(245,135)">
          {[[0,5,28,50],[33,0,30,55],[68,8,24,47],[97,2,26,53],[128,6,25,49]].map(([x,y,w,h],i)=>(
            <g key={i} transform={`translate(${x},${y})`}>
              <rect x={0} y={0} width={w} height={h} fill="url(#caveWall)"/>
              {[0,1].map(j=>(<g key={j}><rect x={j*11+3} y={9} width={7} height={10} fill="#06060e" rx={0.5}/><rect x={j*11+4} y={10} width={5} height={8} fill="#4a6abf" opacity={0.1}/></g>))}
              <path d={`M${w/2-3} ${h} L${w/2-3} ${h-14} Q${w/2} ${h-18} ${w/2+3} ${h-14} L${w/2+3} ${h}Z`} fill="#06060e"/>
            </g>
          ))}
        </g>

        {/* Bioluminescent mushrooms */}
        {[15,35,55,345,368,388].map((x,i)=>(
          <g key={i} transform={`translate(${x},220)`}>
            <rect x={-1} y={-10} width={2} height={10} fill="#1a1828"/>
            <ellipse cx={0} cy={-10} rx={5} ry={3} fill="#4a6abf" opacity={0.5+i%2*0.2}/>
            <ellipse cx={0} cy={-10} rx={3} ry={2} fill="#7088e8" opacity={0.6}/>
          </g>
        ))}

        {/* Stone bridge over Styx */}
        <path d="M170 185 Q200 175 230 185" stroke="#1e2840" strokeWidth={5} fill="none"/>
        <path d="M170 188 Q200 178 230 188" stroke="#2a3858" strokeWidth={2} fill="none" opacity={0.5}/>

        {/* Underground market stalls */}
        {[70,100,130,260,290,320].map((x,i)=>(
          <g key={i} transform={`translate(${x},215)`}>
            <rect x={-8} y={-5} width={16} height={5} fill="#1a1828"/>
            <rect x={-9} y={-7} width={18} height={2} fill="#4a6abf" opacity={0.4}/>
          </g>
        ))}

        {/* Ground */}
        <rect x={0} y={260} width={400} height={40} fill="#06060e"/>
        {/* Path of coins — Charon's fee */}
        {[80,110,140,170,200,230,260,290,320].map((x,i)=>(
          <circle key={i} cx={x} cy={268} r={2} fill="#c8a840" opacity={0.3}/>
        ))}
      </svg>

      <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", minHeight:"100vh", padding:"0 24px 48px", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(to top,rgba(2,2,8,0.98),rgba(2,2,8,0.7),transparent)", padding:"40px 32px 0", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#7088e8", letterSpacing:"0.42em", marginBottom:10, opacity:0.8 }}>THE STYX CORRIDOR</div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(42px,8vw,80px)", color:"#f0f0ff", lineHeight:0.88, letterSpacing:"0.04em", textShadow:"0 0 50px #4a6abf99", marginBottom:14 }}>THE KATABATIC</h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:15, color:"#9090c8", lineHeight:1.85, marginBottom:20, opacity:0.9 }}>
            An underground city built into cave walls above the River Styx. Bioluminescent mushrooms light the market streets. The ferryman crosses at all hours — one coin per journey. The residents know things about the dark that the sunlit city can't understand. They chose to stay.
          </p>
          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["Population: 189","The Ferryman Runs All Night","Bioluminescent Quarter","One Coin to Cross","Chose The Dark"].map((tag,i) => (
              <div key={i} style={{ background:"#4a6abf20", border:"1px solid #4a6abf55", padding:"5px 12px", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#7088e8", letterSpacing:"0.12em" }}>{tag}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Socratic() {
  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(180deg,#0c0a02 0%,#181408 40%,#201c0a 70%,#100e04 100%)", position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>
      <div style={{ position:"fixed", inset:0, background:"radial-gradient(ellipse at 50% 40%,#c8a84018 0%,transparent 55%)", zIndex:0 }}/>
      <Stars count={65} color="#e8d888"/>
      <div style={{ position:"fixed", top:"6%", left:"50%", transform:"translateX(-50%)", width:50, height:50, borderRadius:"50%", background:"radial-gradient(circle at 42% 38%,#f5e8b0,#c8a840)", boxShadow:"0 0 40px #c8a84088", zIndex:1 }}/>

      <svg style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:1, pointerEvents:"none" }} viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
        <path d="M0 235 Q100 218 200 222 Q300 215 400 224 L400 300 L0 300Z" fill="#161008"/>
        <path d="M0 250 Q100 238 200 242 Q300 235 400 244 L400 300 L0 300Z" fill="#100c04"/>

        {/* Assembly theatre */}
        <g transform="translate(130,155)">
          {[0,1,2,3,4].map(tier=>(
            <path key={tier} d={`M${-40-tier*12} ${60-tier*8} Q0 ${40-tier*10} ${40+tier*12} ${60-tier*8}`} stroke="#2a1e08" strokeWidth={5} fill="none" opacity={0.7}/>
          ))}
          <ellipse cx={0} cy={64} rx={35} ry={10} fill="#1a1408"/>
          <rect x={-4} y={50} width={8} height={14} fill="#2a1e08"/>
          <rect x={-6} y={48} width={12} height={3} fill="#3a2810"/>
          <rect x={-2} y={42} width={4} height={10} fill="#5a4020"/>
          <circle cx={0} cy={40} r={3} fill="#c8a070"/>
          {[[-28,52],[-18,48],[-10,46],[10,46],[18,48],[28,52],[-32,44],[-22,40],[-12,38],[12,38],[22,40],[32,44]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r={2.5} fill="#8a6040" opacity={0.6}/>
          ))}
          {[-48,48].map((x,i)=>(<g key={i}><rect x={x-4} y={0} width={8} height={65} fill="#2a1e08"/><rect x={x-6} y={-3} width={12} height={4} fill="#3a2810"/></g>))}
        </g>

        {/* Stoa colonnades */}
        <g transform="translate(20,185)">
          <rect x={0} y={0} width={70} height={45} fill="#1a1408" opacity={0.8}/>
          {[0,14,28,42,56].map((x,i)=>(<g key={i}><rect x={x+2} y={-20} width={7} height={20} fill="#2a1e08"/><rect x={x} y={-23} width={11} height={3} fill="#3a2810"/></g>))}
          <rect x={-2} y={-25} width={74} height={3} fill="#3a2810"/>
          {[10,30,55].map((x,i)=>(<g key={i} transform={`translate(${x},38)`}><rect x={-2} y={-16} width={4} height={10} fill="#6a4820"/><circle cx={0} cy={-18} r={3} fill="#c8a070"/></g>))}
        </g>
        <g transform="translate(310,188)">
          <rect x={0} y={0} width={65} height={42} fill="#1a1408" opacity={0.8}/>
          {[0,13,26,39,52].map((x,i)=>(<g key={i}><rect x={x+2} y={-18} width={7} height={18} fill="#2a1e08"/><rect x={x} y={-21} width={11} height={3} fill="#3a2810"/></g>))}
          <rect x={-2} y={-23} width={69} height={3} fill="#3a2810"/>
        </g>

        {/* Market stalls with scrolls */}
        {[80,115,150,240,270,300].map((x,i)=>(
          <g key={i} transform={`translate(${x},218)`}>
            <rect x={-10} y={-8} width={20} height={8} fill="#2a1808" rx={0.5}/>
            <rect x={-12} y={-10} width={24} height={2} fill="#c8a840" opacity={0.3}/>
            <rect x={-7} y={-14} width={5} height={6} fill="#d4b060" rx={2} opacity={0.5}/>
            <rect x={1} y={-13} width={5} height={6} fill="#c8a840" rx={2} opacity={0.4}/>
          </g>
        ))}

        {/* Hemlock plant */}
        <g transform="translate(196,230)">
          <rect x={-1} y={-18} width={2} height={18} fill="#4a5820"/>
          {[0,1,2,3].map(i=>(<path key={i} d={`M0 ${-5-i*4} L${-6+i*2} ${-8-i*3}`} stroke="#5a6828" strokeWidth={1.2}/>))}
          <circle cx={-5} cy={-21} r={1.5} fill="#e8e8c8" opacity={0.8}/>
          <circle cx={5} cy={-22} r={1.5} fill="#e8e8c8" opacity={0.8}/>
        </g>

        {/* Olive tree */}
        <g transform="translate(100,225)">
          <path d="M0 0 Q-2 -20 0 -32 Q2 -20 0 0" stroke="#3a2c10" strokeWidth={3.5} fill="none" strokeLinecap="round"/>
          <ellipse cx={-8} cy={-24} rx={9} ry={7} fill="#3a5018" opacity={0.75}/>
          <ellipse cx={8} cy={-26} rx={8} ry={6} fill="#2e4414" opacity={0.7}/>
        </g>

        {/* Debate fires */}
        {[60,200,340].map((x,i)=>(
          <g key={i} transform={`translate(${x},228)`}>
            <rect x={-1.5} y={-15} width={3} height={15} fill="#3a2810"/>
            <path d="M0 -15 Q-3 -22 0 -26 Q3 -22 0 -15Z" fill="#f5a020" opacity={0.8}/>
            <path d="M0 -16 Q-2 -21 0 -24 Q2 -21 0 -16Z" fill="#f5d020" opacity={0.7}/>
            <ellipse cx={0} cy={-20} rx={6} ry={6} fill="#e8880a" opacity={0.12}/>
          </g>
        ))}

        <rect x={0} y={262} width={400} height={38} fill="#0e0c04"/>
      </svg>

      <div style={{ position:"relative", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", minHeight:"100vh", padding:"0 24px 48px", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(to top,rgba(12,10,2,0.98),rgba(12,10,2,0.7),transparent)", padding:"40px 32px 0", maxWidth:560, width:"100%" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:"#e8d060", letterSpacing:"0.42em", marginBottom:10, opacity:0.8 }}>THE AGORA UNDERGROUND</div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(42px,8vw,80px)", color:"#fffce8", lineHeight:0.88, letterSpacing:"0.04em", textShadow:"0 0 50px #c8a84099", marginBottom:14 }}>THE SOCRATIC</h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:15, color:"#c8b870", lineHeight:1.85, marginBottom:20, opacity:0.9 }}>
            An agora city built around a semicircular assembly theatre. The stoa colonnades are always full of argument. Hemlock grows quietly in the central square. The market sells mostly scrolls. The debates never resolve — that is the point.
          </p>
          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["Population: 203","The Assembly Never Adjourns","Hemlock in the Square","Scrolls at Market","The Question IS The Answer"].map((tag,i)=>(
              <div key={i} style={{ background:"#c8a84020", border:"1px solid #c8a84055", padding:"5px 12px", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#e8d060", letterSpacing:"0.12em" }}>{tag}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const MAP = {
  bacchic:Dionysian, solar:Apollonian, liminal:Hermetic,
  granite:Stoic, upper_cave:Platonic, rose_labyrinth:Erotics,
  styx:Katabatic, agora:Socratic,
};

export default function DistrictView({ districtId="bacchic", onBack }) {
  const Component = MAP[districtId] || Dionysian;
  return (
    <div style={{ position:"relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        @keyframes wineFall{0%{top:-5%;opacity:0.8}100%{top:105%;opacity:0}}
        @keyframes petalFall{0%{top:-3%;opacity:0.8;transform:rotate(0deg)}100%{top:108%;opacity:0;transform:rotate(540deg) translateX(30px)}}
        @keyframes twinkle{0%,100%{opacity:0.5}50%{opacity:1}}
        @keyframes lanternFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        *{box-sizing:border-box;margin:0;padding:0}
        button:focus{outline:none}
      `}</style>
      <button onClick={onBack} style={{ position:"fixed", top:16, left:20, zIndex:999, background:"rgba(0,0,0,0.7)", color:"#e8880a", border:"1px solid #e8880a44", padding:"8px 18px", fontFamily:"'Bebas Neue',sans-serif", fontSize:14, letterSpacing:"0.2em", cursor:"pointer" }}>
        ← CITY MAP
      </button>
      <Component/>
    </div>
  );
}
