import { useState, useEffect, useRef } from "react";
import { DollRegistry } from "./signal-city";
import DistrictView from "./signal-city-districts";

const C = {
  bg:       "#080510",
  panel:    "#0e0a1a",
  teal:     "#00e5cc",
  tealDim:  "#007a6e",
  red:      "#c41230",
  redDim:   "#7a0a20",
  pink:     "#ff3d8f",
  yellow:   "#f5d020",
  lime:     "#80ff40",
  white:    "#f5f0ff",
  muted:    "#5a5070",
  ink:      "#f0eaff",
};

const QUESTIONS = [
  {
    id:"wound", cat:"THE WOUND",
    q:"The thing that made you who you are was...",
    sub:"Everyone has one. The thing that cracked you open.",
    opts:[
      { l:"Loving someone who didn't love you back the same way", v:"erotics" },
      { l:"Realising the world wasn't as good as you'd been told", v:"stoic" },
      { l:"Being too much for every room you walked into", v:"dionysian" },
      { l:"Feeling invisible in a crowd that should have seen you", v:"katabatic" },
    ]
  },
  {
    id:"secret", cat:"THE SECRET",
    q:"What do you do that nobody knows about?",
    sub:"Your private world. Everyone has one.",
    opts:[
      { l:"Spend hours researching something deeply obscure", v:"hermetic" },
      { l:"Replay conversations in your head and rewrite them perfectly", v:"apollonian" },
      { l:"Feel things so intensely it scares you a little", v:"dionysian" },
      { l:"Know exactly what's wrong with the room but say nothing", v:"socratic" },
    ]
  },
  {
    id:"philosophy", cat:"LIFE PHILOSOPHY",
    q:"When the world ends, you're the one who...",
    sub:"Not if — when. What do you do?",
    opts:[
      { l:"Plays the last record while the city burns", v:"dionysian" },
      { l:"Was already underground before it happened", v:"hermetic" },
      { l:"Documented everything on a disposable camera", v:"stoic" },
      { l:"Started a commune in the wreckage", v:"socratic" },
    ]
  },
  {
    id:"body", cat:"IN YOUR BODY",
    q:"Where do you feel things first?",
    sub:"Emotion has a geography. Where does yours live?",
    opts:[
      { l:"Chest — it opens or collapses, never in between", v:"erotics" },
      { l:"Stomach — a knot that knows before your brain does", v:"katabatic" },
      { l:"Throat — something always unsaid, right there", v:"apollonian" },
      { l:"Everywhere at once — you're one big antenna", v:"dionysian" },
    ]
  },
  {
    id:"aesthetic", cat:"AESTHETIC FREQUENCY",
    q:"Your bedroom wall is covered in...",
    sub:"Your wall is your mind made visible.",
    opts:[
      { l:"Tour posters, setlists, ticket stubs from shows that changed you", v:"dionysian" },
      { l:"Film stills, magazine cutouts, a very specific colour palette", v:"platonic" },
      { l:"Nothing. You haven't decided yet. Everything is temporary.", v:"katabatic" },
      { l:"Everything. Layered. Nothing matches. It's a shrine.", v:"erotics" },
    ]
  },
  {
    id:"music", cat:"SONIC IDENTITY",
    q:"The song that changed you was playing...",
    sub:"You remember exactly. You always will.",
    opts:[
      { l:"At 2am, from a stranger's window — you never found out what it was", v:"katabatic" },
      { l:"On a burned CD with no label, someone made it just for you", v:"hermetic" },
      { l:"In a film that wrecked you so badly you had to sit in the dark after", v:"apollonian" },
      { l:"At a show so loud it felt like it was reorganising your cells", v:"dionysian" },
    ]
  },
  {
    id:"film", cat:"CINEMATIC SOUL",
    q:"The film that lives in your bones is...",
    sub:"Not your favourite. The one that got under your skin.",
    opts:[
      { l:"Shot on film, raw, feels like it shouldn't exist — you found it at the right moment", v:"hermetic" },
      { l:"Neon-lit, dangerous, beautiful people making choices you'd make too", v:"erotics" },
      { l:"A cult classic nobody talks about anymore and you're fine with that", v:"stoic" },
      { l:"Something that broke your reality so cleanly you haven't fully recovered", v:"katabatic" },
    ]
  },
  {
    id:"love", cat:"HOW YOU LOVE",
    q:"When you care about someone, you...",
    sub:"Not what you say. What you actually do.",
    opts:[
      { l:"Remember every small thing they mentioned once and bring it up months later", v:"apollonian" },
      { l:"Make yourself available at 3am without question or resentment", v:"erotics" },
      { l:"Push them to be better even when it costs you the relationship", v:"socratic" },
      { l:"Disappear for a bit and come back with something you made", v:"hermetic" },
    ]
  },
  {
    id:"energy", cat:"CROWD ENERGY",
    q:"At a show, you're the one who...",
    sub:"Where do you actually end up?",
    opts:[
      { l:"Front row every time. Bleeding, sweating, transcendent.", v:"dionysian" },
      { l:"Back wall, arms crossed, knowing. You saw everything.", v:"stoic" },
      { l:"Somehow ended up onstage. You still don't know how.", v:"erotics" },
      { l:"Left early and wrote about it on the way home.", v:"apollonian" },
    ]
  },
  {
    id:"time", cat:"WHEN YOU'RE MOST ALIVE",
    q:"You live most fully at...",
    sub:"Not when you should be. When you actually are.",
    opts:[
      { l:"3am — everyone else is gone and you can finally think", v:"katabatic" },
      { l:"Golden hour — everything's about to end and it's unbearably beautiful", v:"platonic" },
      { l:"The moment before the drop — pure anticipation, nothing has happened yet", v:"dionysian" },
      { l:"Somewhere between 1994 and 2003 — you don't know why, you just do", v:"stoic" },
    ]
  },
];

function getTop(a) {
  const c={};
  Object.values(a).forEach(v=>{c[v]=(c[v]||0)+1;});
  return Object.entries(c).sort((a,b)=>b[1]-a[1])[0]?.[0];
}

const ARCHETYPE_META = {
  dionysian:  { label:"The Dionysian",  neighborhood:"The Bacchic Quarter",    districtId:"bacchic" },
  apollonian: { label:"The Apollonian", neighborhood:"The Solar Meridian",     districtId:"solar" },
  hermetic:   { label:"The Hermetic",   neighborhood:"The Liminal District",     districtId:"liminal" },
  stoic:      { label:"The Stoic",      neighborhood:"The Granite Garden",       districtId:"granite" },
  platonic:   { label:"The Platonic",   neighborhood:"The Upper Cave",           districtId:"upper_cave" },
  erotics:    { label:"The Erotics",    neighborhood:"The Rose Labyrinth",       districtId:"rose_labyrinth" },
  katabatic:  { label:"The Katabatic",  neighborhood:"The Styx Corridor",        districtId:"styx" },
  socratic:   { label:"The Socratic",   neighborhood:"The Agora Underground",    districtId:"agora" },
};

function getMeta(answers) {
  const key = getTop(answers) || "dionysian";
  return { key, ...(ARCHETYPE_META[key] || ARCHETYPE_META.dionysian) };
}

// ── NEON GRID BG ──
function NeonBG() {
  return (
    <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,background:C.bg}}/>
      {/* Teal bloom */}
      <div style={{position:"absolute",top:"-15%",left:"-10%",width:"60%",height:"60%",
        background:`radial-gradient(ellipse, ${C.teal}1a 0%, transparent 60%)`,
        animation:"bgPulse 9s ease-in-out infinite"}}/>
      {/* Red bloom */}
      <div style={{position:"absolute",bottom:"-10%",right:"-5%",width:"55%",height:"55%",
        background:`radial-gradient(ellipse, ${C.red}18 0%, transparent 60%)`,
        animation:"bgPulse 11s ease-in-out 3s infinite"}}/>
      {/* Pink accent */}
      <div style={{position:"absolute",top:"40%",right:"10%",width:"30%",height:"30%",
        background:`radial-gradient(ellipse, ${C.pink}10 0%, transparent 65%)`,
        animation:"bgPulse 7s ease-in-out 1.5s infinite"}}/>
      {/* Grid */}
      <div style={{position:"absolute",inset:0,
        backgroundImage:`linear-gradient(${C.teal}08 1px, transparent 1px),linear-gradient(90deg,${C.teal}08 1px,transparent 1px)`,
        backgroundSize:"52px 52px"}}/>
      {/* Horizontal scan line */}
      <div style={{position:"absolute",left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${C.teal}44,transparent)`,
        animation:"scanLine 6s linear infinite",top:0}}/>
    </div>
  );
}

// ── MARQUEE ──
function Marquee({items,color,bg}) {
  return (
    <div style={{overflow:"hidden",background:bg||`${C.red}dd`,padding:"8px 0",whiteSpace:"nowrap",zIndex:10,position:"relative",
      borderTop:`1px solid ${color||C.red}`,borderBottom:`1px solid ${color||C.red}`}}>
      <div style={{display:"inline-flex",animation:"marqueeRoll 18s linear infinite"}}>
        {[...items,...items,...items].map((t,i)=>(
          <span key={i} style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:13,color:color||C.white,
            letterSpacing:"0.18em",paddingRight:32,opacity:0.9}}>
            {t} ◈
          </span>
        ))}
      </div>
    </div>
  );
}

// ── LANDING ──
function Landing({onEnter}) {
  const [hov,setHov]=useState(false);
  return (
    <div style={{minHeight:"100vh",position:"relative",overflow:"hidden",display:"flex",flexDirection:"column"}}>
      <NeonBG/>
      {/* Top bar */}
      <div style={{position:"relative",zIndex:10,display:"flex",justifyContent:"space-between",alignItems:"center",
        padding:"18px 36px",borderBottom:`1px solid ${C.teal}22`}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:C.teal,letterSpacing:"0.22em",
          textShadow:`0 0 20px ${C.teal}88`}}>
          SIGNAL CITY FM
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:7,height:7,borderRadius:"50%",background:C.teal,
            boxShadow:`0 0 10px ${C.teal}`,animation:"blinkDot 1.4s step-end infinite"}}/>
          <span style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:10,color:C.teal,
            letterSpacing:"0.25em",textTransform:"uppercase"}}>LIVE</span>
        </div>
      </div>

      {/* Hero */}
      <div style={{flex:1,position:"relative",zIndex:10,display:"flex",flexDirection:"column",
        alignItems:"center",justifyContent:"center",padding:"40px 24px",textAlign:"center"}}>

        {/* Eyebrow */}
        <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:10,color:C.teal,
          letterSpacing:"0.42em",textTransform:"uppercase",marginBottom:20,opacity:0.8,
          animation:"fadeUp 0.5s ease both"}}>
          ◈ A CITY OF FREQUENCIES ◈
        </div>

        {/* Title */}
        <div style={{animation:"fadeUp 0.5s 0.1s ease both",marginBottom:6}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",
            fontSize:"clamp(80px,18vw,200px)",lineHeight:0.82,letterSpacing:"0.04em",
            color:C.white,textShadow:`0 0 60px ${C.teal}55,0 0 120px ${C.teal}22`}}>
            SIGNAL
          </div>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",
            fontSize:"clamp(80px,18vw,200px)",lineHeight:0.82,letterSpacing:"0.04em",
            WebkitTextStroke:`2px ${C.red}`,color:"transparent",
            textShadow:`0 0 60px ${C.red}66`}}>
            CITY
          </div>
        </div>

        {/* FM tag */}
        <div style={{display:"inline-block",background:C.red,padding:"5px 18px",
          marginBottom:30,animation:"fadeUp 0.5s 0.18s ease both",
          boxShadow:`0 0 30px ${C.red}66`}}>
          <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:14,
            color:C.white,letterSpacing:"0.3em"}}>F M</span>
        </div>

        <p style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(14px,2vw,16px)",
          color:C.white,opacity:0.5,maxWidth:360,lineHeight:1.85,marginBottom:44,
          animation:"fadeUp 0.5s 0.22s ease both"}}>
          A city of archetypes, frequencies & beautiful strangers.<br/>
          Find out who you really are. Find your people.
        </p>

        <button onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={onEnter}
          style={{
            background:hov?C.teal:"transparent",
            color:hov?C.bg:C.teal,
            border:`2px solid ${C.teal}`,
            padding:"16px 52px",
            fontFamily:"'Bebas Neue',sans-serif",
            fontSize:18,letterSpacing:"0.25em",cursor:"pointer",
            boxShadow:hov?`0 0 60px ${C.teal}cc,0 0 120px ${C.teal}44`:`0 0 24px ${C.teal}44`,
            transition:"all 0.18s",
            animation:"fadeUp 0.5s 0.3s ease both",
          }}>
          ENTER THE SIGNAL
        </button>

        {/* Side labels */}
        <div style={{position:"absolute",right:24,top:"50%",transform:"translateY(-50%)",
          fontFamily:"'Space Grotesk',sans-serif",fontSize:8,color:C.teal,opacity:0.3,
          writingMode:"vertical-rl",letterSpacing:"0.35em",textTransform:"uppercase"}}>
          TUNE IN // DROP OUT // FIND YOURSELF
        </div>
        <div style={{position:"absolute",left:24,top:"50%",transform:"translateY(-50%)",
          fontFamily:"'Space Grotesk',sans-serif",fontSize:8,color:C.red,opacity:0.35,
          writingMode:"vertical-rl",letterSpacing:"0.35em",textTransform:"uppercase"}}>
          10 QUESTIONS // 8 ARCHETYPES // 1 CITY
        </div>
      </div>

      <Marquee items={["SIGNAL CITY FM","FIND YOUR FREQUENCY","10 QUESTIONS","8 ARCHETYPES","YOUR DOLL AWAITS","THE DJ IS WATCHING"]}/>

      {/* Bottom strip */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",
        borderTop:`1px solid ${C.teal}18`,position:"relative",zIndex:10}}>
        {[
          {icon:"◉",label:"8 ARCHETYPES",c:C.teal},
          {icon:"♡",label:"YOUR DOLL",c:C.pink},
          {icon:"⌘",label:"YOUR CITY",c:C.yellow},
          {icon:"♪",label:"DAILY DROPS",c:C.lime},
        ].map((item,i)=>(
          <div key={i} style={{padding:"16px",textAlign:"center",
            borderRight:i<3?`1px solid ${C.teal}14`:"none"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,
              color:item.c,marginBottom:4,textShadow:`0 0 12px ${item.c}88`}}>{item.icon}</div>
            <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:8,
              color:item.c,letterSpacing:"0.18em",opacity:0.8}}>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── QUIZ ──
function Quiz({onComplete}) {
  const [curr,setCurr]=useState(0);
  const [answers,setAnswers]=useState({});
  const [sel,setSel]=useState(null);
  const [vis,setVis]=useState(true);
  const q=QUESTIONS[curr];
  const pct=Math.round(((curr)/QUESTIONS.length)*100);
  const cardColors=[C.teal,C.pink,C.yellow,C.lime];
  const cardIcons=["◈","♡","✦","◉"];

  function next(){
    if(!sel)return;
    const a={...answers,[q.id]:sel};
    setAnswers(a);
    setVis(false);
    setTimeout(()=>{
      if(curr<QUESTIONS.length-1){setCurr(curr+1);setSel(null);setVis(true);}
      else onComplete(a);
    },260);
  }

  return (
    <div style={{minHeight:"100vh",position:"relative",overflow:"hidden",display:"flex",flexDirection:"column"}}>
      <NeonBG/>

      {/* Header */}
      <div style={{position:"relative",zIndex:10,padding:"14px 36px",
        borderBottom:`1px solid ${C.teal}20`,display:"flex",alignItems:"center",gap:16}}>
        <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:C.teal,
          letterSpacing:"0.2em",opacity:0.7}}>SCF</span>
        <div style={{flex:1,height:2,background:`${C.white}0a`,borderRadius:1,overflow:"hidden"}}>
          <div style={{height:"100%",background:`linear-gradient(90deg,${C.teal},${C.pink},${C.red})`,
            width:`${pct}%`,transition:"width 0.4s ease",
            boxShadow:`0 0 12px ${C.teal}88`}}/>
        </div>
        <span style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:10,color:C.muted,
          letterSpacing:"0.2em"}}>{curr+1}/{QUESTIONS.length}</span>
      </div>

      <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",
        padding:"28px 20px",position:"relative",zIndex:10}}>
        <div style={{maxWidth:640,width:"100%",opacity:vis?1:0,
          transform:vis?"translateY(0)":"translateY(10px)",transition:"all 0.26s"}}>

          {/* Category */}
          <div style={{display:"inline-flex",alignItems:"center",gap:10,
            background:`${C.red}22`,border:`1px solid ${C.red}44`,
            padding:"5px 14px",marginBottom:20}}>
            <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:11,
              color:C.red,letterSpacing:"0.28em"}}>{q.cat}</span>
          </div>

          {/* Question */}
          <h2 style={{fontFamily:"'Bebas Neue',sans-serif",
            fontSize:"clamp(28px,5.5vw,56px)",color:C.white,lineHeight:1.05,
            marginBottom:8,letterSpacing:"0.02em",
            textShadow:`0 0 30px ${C.teal}33`}}>
            {q.q}
          </h2>

          {/* Sub */}
          <p style={{fontFamily:"'Space Grotesk',sans-serif",fontStyle:"italic",
            fontSize:13,color:C.muted,marginBottom:28,lineHeight:1.6,letterSpacing:"0.02em"}}>
            {q.sub}
          </p>

          {/* Options 2×2 */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {q.opts.map((opt,oi)=>{
              const chosen=sel===opt.v;
              const ac=cardColors[oi];
              return (
                <button key={opt.v} onClick={()=>setSel(opt.v)} style={{
                  background:chosen?`${ac}15`:`${C.white}04`,
                  border:`1.5px solid ${chosen?ac:`${C.white}10`}`,
                  padding:"20px 18px",textAlign:"left",cursor:"pointer",
                  transition:"all 0.18s",
                  boxShadow:chosen?`0 0 30px ${ac}44,inset 0 0 20px ${ac}0a`:"none",
                  transform:chosen?"translateY(-3px) scale(1.01)":"none",
                  position:"relative",overflow:"hidden",
                }}>
                  {/* Glow corner */}
                  {chosen&&<div style={{position:"absolute",top:-20,right:-20,width:60,height:60,
                    borderRadius:"50%",background:ac,opacity:0.15,filter:"blur(20px)"}}/>}
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,
                    color:chosen?ac:`${ac}55`,marginBottom:10,
                    textShadow:chosen?`0 0 12px ${ac}`:"none"}}>
                    {cardIcons[oi]}
                  </div>
                  <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:13,
                    fontWeight:chosen?600:400,
                    color:chosen?C.white:`${C.white}66`,lineHeight:1.5}}>
                    {opt.l}
                  </div>
                  {chosen&&<div style={{position:"absolute",bottom:10,right:12,
                    width:8,height:8,borderRadius:"50%",background:ac,
                    boxShadow:`0 0 10px ${ac}`}}/>}
                </button>
              );
            })}
          </div>

          {/* Next */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:20}}>
            <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:10,
              color:C.muted,letterSpacing:"0.1em"}}>
              {Array(QUESTIONS.length).fill(0).map((_,i)=>(
                <span key={i} style={{display:"inline-block",width:6,height:6,
                  borderRadius:"50%",marginRight:4,
                  background:i<curr?C.teal:i===curr?C.pink:`${C.white}18`}}/>
              ))}
            </div>
            <button onClick={next} style={{
              background:sel?C.red:"transparent",
              color:sel?C.white:`${C.white}20`,
              border:`2px solid ${sel?C.red:`${C.white}10`}`,
              padding:"12px 36px",
              fontFamily:"'Bebas Neue',sans-serif",fontSize:16,letterSpacing:"0.2em",
              cursor:sel?"pointer":"default",
              boxShadow:sel?`0 0 30px ${C.red}88`:"none",
              transition:"all 0.18s",
            }}>
              {curr<QUESTIONS.length-1?"NEXT →":"TRANSMIT →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── LOADING ──
function Loading() {
  const [i,setI]=useState(0);
  const msgs=["CROSS-REFERENCING SOUL DATABASE","SCANNING FREQUENCY PATTERNS","TUNING TO YOUR WAVELENGTH","ASSIGNING YOUR NEIGHBOURHOOD","WAKING THE DJ","ALMOST THERE"];
  useEffect(()=>{ const id=setInterval(()=>setI(x=>(x+1)%msgs.length),800); return()=>clearInterval(id); },[]);
  return (
    <div style={{minHeight:"100vh",position:"relative",overflow:"hidden",display:"flex",
      flexDirection:"column",alignItems:"center",justifyContent:"center",gap:24}}>
      <NeonBG/>
      <div style={{position:"relative",zIndex:10,textAlign:"center"}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:14,color:C.teal,
          letterSpacing:"0.32em",textTransform:"uppercase",marginBottom:20,
          textShadow:`0 0 20px ${C.teal}`}}>
          ◈ READING YOUR SIGNAL ◈
        </div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",
          fontSize:"clamp(36px,7vw,72px)",color:C.white,letterSpacing:"0.05em",
          marginBottom:28,minHeight:80,
          textShadow:`0 0 40px ${C.teal}44`}}>
          {msgs[i]}
        </div>
        <div style={{display:"flex",gap:8,justifyContent:"center"}}>
          {[C.teal,C.pink,C.yellow,C.lime,C.red].map((c,j)=>(
            <div key={j} style={{width:8,height:8,borderRadius:"50%",background:c,
              animation:`loadDot 1.2s ease-in-out ${j*0.18}s infinite`,
              boxShadow:`0 0 10px ${c}`}}/>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── RESULT ──
function Result({answers,onReset,onMeetDoll,onEnterCity}) {
  const [result,setResult]=useState(null);
  const meta = getMeta(answers);

  useEffect(() => {
    setResult({
      archetype: meta.label,
      neighborhood: meta.neighborhood,
      tagline: "You feel everything and apologise for none of it",
      manifesto: "You are not too much. The rooms have been too small.",
      djGreeting: "You made it here. We've been watching your frequency. Pull up a chair — we've got records to get through tonight.",
      truth: "The thing you call a flaw is the most interesting thing about you.",
      film: "Dazed and Confused (1993) — it completely understands your energy landscape.",
      song: "Gimme Shelter — for the beautiful, chaotic fire burning inside you."
    });
  }, [meta.label, meta.neighborhood]);

  if(!result)return<Loading/>;

  return (
    <div style={{minHeight:"100vh",position:"relative",overflow:"hidden"}}>
      <NeonBG/>
      <Marquee items={[result.archetype,result.neighborhood,"◈ SIGNAL CITY FM ◈","TRANSMISSION COMPLETE","YOU HAVE BEEN SEEN"]} color={C.teal} bg={`${C.teal}18`}/>

      <div style={{maxWidth:720,margin:"0 auto",padding:"40px 24px 80px",position:"relative",zIndex:10}}>

        {/* Header */}
        <div style={{textAlign:"center",marginBottom:36,animation:"fadeUp 0.5s ease both"}}>
          <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:9,color:C.teal,
            letterSpacing:"0.42em",textTransform:"uppercase",marginBottom:14,opacity:0.7}}>
            ◈ TRANSMISSION COMPLETE ◈
          </div>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",
            fontSize:"clamp(52px,12vw,120px)",color:C.white,lineHeight:0.87,
            letterSpacing:"0.04em",textShadow:`0 0 60px ${C.teal}66,0 0 120px ${C.teal}22`,
            marginBottom:10}}>
            {result.archetype}
          </h1>
          <p style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:15,fontWeight:500,
            color:C.teal,marginBottom:16,lineHeight:1.5,letterSpacing:"0.02em"}}>
            {result.tagline}
          </p>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,
            background:C.red,padding:"6px 18px",
            boxShadow:`0 0 24px ${C.red}66`}}>
            <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:12,
              color:C.white,letterSpacing:"0.22em"}}>📍 {result.neighborhood.toUpperCase()}</span>
          </div>
        </div>

        {/* DJ — direct address */}
        <div style={{background:`${C.teal}0c`,border:`1px solid ${C.teal}33`,
          borderLeft:`3px solid ${C.teal}`,padding:"22px 24px",marginBottom:16,
          animation:"fadeUp 0.5s 0.1s ease both",
          boxShadow:`0 0 40px ${C.teal}0a`}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:11,color:C.teal,
            letterSpacing:"0.28em",marginBottom:12,opacity:0.8}}>🎙 THE DJ SPEAKS</div>
          <p style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:15,fontWeight:400,
            color:C.ink,lineHeight:1.8,margin:0,opacity:0.9}}>{result.djGreeting}</p>
        </div>

        {/* The truth */}
        <div style={{background:`${C.red}0c`,border:`1px solid ${C.red}33`,
          borderLeft:`3px solid ${C.red}`,padding:"18px 24px",marginBottom:16,
          animation:"fadeUp 0.5s 0.15s ease both"}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:11,color:C.red,
            letterSpacing:"0.28em",marginBottom:10,opacity:0.8}}>◈ THE TRUTH</div>
          <p style={{fontFamily:"'Space Grotesk',sans-serif",fontStyle:"italic",fontSize:14,
            color:C.ink,lineHeight:1.75,margin:0,opacity:0.85}}>{result.truth}</p>
        </div>

        {/* Manifesto */}
        <div style={{border:`1px solid ${C.white}10`,padding:"20px 0",marginBottom:20,
          textAlign:"center",animation:"fadeUp 0.5s 0.18s ease both"}}>
          <p style={{fontFamily:"'Bebas Neue',sans-serif",
            fontSize:"clamp(18px,3.5vw,26px)",color:C.white,lineHeight:1.4,
            margin:0,letterSpacing:"0.04em",
            textShadow:`0 0 20px ${C.pink}44`}}>
            "{result.manifesto}"
          </p>
        </div>

        {/* Drops */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:24,
          animation:"fadeUp 0.5s 0.22s ease both"}}>
          {[
            {label:"🎬 YOUR FILM",val:result.film,c:C.pink},
            {label:"🎵 YOUR SONG",val:result.song,c:C.yellow},
          ].map((item,i)=>(
            <div key={i} style={{background:`${item.c}0c`,border:`1px solid ${item.c}33`,
              borderTop:`3px solid ${item.c}`,padding:"18px 18px"}}>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:11,
                color:item.c,letterSpacing:"0.22em",marginBottom:10}}>{item.label}</div>
              <p style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:13,
                color:C.ink,lineHeight:1.65,margin:0,opacity:0.85}}>{item.val}</p>
            </div>
          ))}
        </div>

        <div style={{display:"flex",flexWrap:"wrap",gap:12,justifyContent:"center",
          marginBottom:16,animation:"fadeUp 0.5s 0.24s ease both"}}>
          <button onClick={onMeetDoll} style={{background:C.pink,color:C.white,border:"none",
            padding:"12px 24px",fontFamily:"'Bebas Neue',sans-serif",fontSize:14,
            letterSpacing:"0.18em",cursor:"pointer",boxShadow:`0 0 24px ${C.pink}55`}}>
            ♡ MEET YOUR DOLL
          </button>
          <button onClick={onEnterCity} style={{background:C.yellow,color:"#1a0a08",border:"none",
            padding:"12px 24px",fontFamily:"'Bebas Neue',sans-serif",fontSize:14,
            letterSpacing:"0.18em",cursor:"pointer",boxShadow:`0 0 24px ${C.yellow}55`}}>
            ⌘ ENTER YOUR DISTRICT
          </button>
        </div>

        <div style={{textAlign:"center",animation:"fadeUp 0.5s 0.26s ease both"}}>
          <button onClick={onReset} style={{background:"transparent",color:C.muted,
            border:`1px solid ${C.white}15`,padding:"10px 28px",
            fontFamily:"'Bebas Neue',sans-serif",fontSize:14,letterSpacing:"0.18em",
            cursor:"pointer",transition:"all 0.15s"}}>
            ↺ RETUNE SIGNAL
          </button>
        </div>
      </div>
    </div>
  );
}

// ── APP ──
export default function App() {
  const [screen,setScreen]=useState("landing");
  const [answers,setAnswers]=useState({});
  const [fade,setFade]=useState(false);
  const meta = getMeta(answers);

  function goTo(next,ans){
    setFade(true);
    setTimeout(()=>{setScreen(next);if(ans)setAnswers(ans);setFade(false);},300);
  }

  return (
    <div style={{opacity:fade?0:1,transition:"opacity 0.3s"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes bgPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
        @keyframes marqueeRoll{from{transform:translateX(0)}to{transform:translateX(-33.33%)}}
        @keyframes blinkDot{50%{opacity:0}}
        @keyframes scanLine{0%{top:-2px}100%{top:100%}}
        @keyframes loadDot{0%,100%{transform:scale(1);opacity:0.5}50%{transform:scale(1.4);opacity:1}}
        *{box-sizing:border-box;margin:0;padding:0}
        button:focus{outline:none}
        ::-webkit-scrollbar{width:3px;background:#080510}
        ::-webkit-scrollbar-thumb{background:#00e5cc}
        ::selection{background:#00e5cc33;color:#f5f0ff}
        button:hover{filter:brightness(1.08)}
      `}</style>
      {screen==="landing"&&<Landing onEnter={()=>goTo("quiz")}/>}
      {screen==="quiz"&&<Quiz onComplete={a=>goTo("result",a)}/>}
      {screen==="result"&&<Result answers={answers} onReset={()=>goTo("landing")}
        onMeetDoll={()=>goTo("doll")} onEnterCity={()=>goTo("city")}/>}
      {screen==="doll"&&<DollRegistry initialArchetype={meta.label} showPicker={false}
        onBack={()=>goTo("result")}/>}
      {screen==="city"&&<DistrictView districtId={meta.districtId} onBack={()=>goTo("result")}/>}
    </div>
  );
}
