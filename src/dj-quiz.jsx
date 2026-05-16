import { useState, useEffect } from "react";

const QUESTIONS = [
  {
    id: "philosophy",
    category: "LIFE PHILOSOPHY",
    question: "When the world ends, you're the one who...",
    options: [
      { label: "Plays the last record while the city burns", value: "chaos_romantic" },
      { label: "Was already underground before it happened", value: "underground_prophet" },
      { label: "Documented everything on a disposable camera", value: "archivist_soul" },
      { label: "Started a commune in the wreckage", value: "rebel_builder" },
    ],
  },
  {
    id: "aesthetic",
    category: "AESTHETIC FREQUENCY",
    question: "Your bedroom wall is covered in...",
    options: [
      { label: "Tour posters, setlists, ticket stubs", value: "concert_devotee" },
      { label: "Film stills, magazine cutouts, color theory", value: "visual_obsessive" },
      { label: "Nothing. The chaos IS the decor.", value: "void_aesthetic" },
      { label: "Everything. Layered. Chaotic. Sacred.", value: "maximalist_altar" },
    ],
  },
  {
    id: "music",
    category: "SONIC IDENTITY",
    question: "The song that changed you was playing...",
    options: [
      { label: "At 2am from a stranger's window", value: "nocturnal_seeker" },
      { label: "On a burned CD with no label", value: "underground_prophet" },
      { label: "In a film that made you cry in public", value: "cinematic_soul" },
      { label: "So loud it damaged something", value: "chaos_romantic" },
    ],
  },
  {
    id: "film",
    category: "CINEMATIC SOUL",
    question: "The film that lives in your bones is...",
    options: [
      { label: "Raw, grainy, feels like it shouldn't exist", value: "underground_prophet" },
      { label: "Neon-lit, dangerous, beautiful people making bad choices", value: "neon_deviant" },
      { label: "A cult classic no one talks about anymore", value: "archivist_soul" },
      { label: "Whatever destroyed your sense of reality", value: "void_aesthetic" },
    ],
  },
  {
    id: "energy",
    category: "CROWD ENERGY",
    question: "At a show, you're...",
    options: [
      { label: "Front row, bleeding, transcendent", value: "chaos_romantic" },
      { label: "Back wall, observing, knowing", value: "archivist_soul" },
      { label: "Onstage somehow, you don't know how", value: "neon_deviant" },
      { label: "Outside talking to the opening act", value: "rebel_builder" },
    ],
  },
  {
    id: "time",
    category: "TEMPORAL FREQUENCY",
    question: "You live most fully at...",
    options: [
      { label: "3am — when everyone else is gone", value: "nocturnal_seeker" },
      { label: "Golden hour — everything is almost over", value: "cinematic_soul" },
      { label: "The moment before the drop", value: "chaos_romantic" },
      { label: "Somewhere between 1994 and 2003", value: "archivist_soul" },
    ],
  },
];

function getTopArchetype(answers) {
  const counts = {};
  Object.values(answers).forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function ScanlineOverlay() {
  return (
    <div style={{
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9998,
      background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)",
    }} />
  );
}

function GrainOverlay() {
  return (
    <div style={{
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9997,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
      opacity: 0.4,
      mixBlendMode: "overlay",
    }} />
  );
}

function DecoShapes() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      <div style={{ position:"absolute", top:"8%", left:"5%", width:52, height:52, borderRadius:"50%", background:"#D94F1E", opacity:0.55, animation:"float0 5s ease-in-out infinite" }} />
      <div style={{ position:"absolute", bottom:"12%", right:"6%", width:38, height:38, borderRadius:"50%", background:"#1A4FBF", opacity:0.5, animation:"float1 6s ease-in-out infinite" }} />
      <div style={{ position:"absolute", top:"15%", right:"8%", width:24, height:24, background:"#E8C840", opacity:0.65, transform:"rotate(18deg)", animation:"float2 4.5s ease-in-out infinite" }} />
      <div style={{ position:"absolute", bottom:"20%", left:"4%", width:16, height:16, borderRadius:"50%", background:"#E8C840", opacity:0.45, animation:"float0 7s ease-in-out infinite" }} />
      <div style={{ position:"absolute", top:"55%", left:"3%", fontSize:26, color:"#1A4FBF", opacity:0.35, animation:"float1 5.5s ease-in-out infinite" }}>★</div>
      <div style={{ position:"absolute", top:"40%", right:"4%", width:12, height:12, background:"#D94F1E", opacity:0.4, borderRadius:"50%", animation:"float2 6.5s ease-in-out infinite" }} />
    </div>
  );
}

function FadeWrapper({ children, visible }) {
  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(10px)",
      transition: "opacity 0.4s ease, transform 0.4s ease",
    }}>
      {children}
    </div>
  );
}

export default function DJQuiz() {
  const [screen, setScreen] = useState("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [visible, setVisible] = useState(true);

  const q = QUESTIONS[current];

  function transition(fn) {
    setVisible(false);
    setTimeout(() => { fn(); setVisible(true); }, 360);
  }

  function handleNext() {
    if (!selected) return;
    const newAnswers = { ...answers, [q.id]: selected };
    setAnswers(newAnswers);
    transition(() => {
      if (current < QUESTIONS.length - 1) {
        setCurrent(current + 1);
        setSelected(null);
      } else {
        setScreen("loading");
        generateResult(newAnswers);
      }
    });
  }

  async function generateResult(finalAnswers) {
    const archetype = getTopArchetype(finalAnswers);
    const answerSummary = QUESTIONS.map(
      (q) => `${q.category}: "${q.options.find((o) => o.value === finalAnswers[q.id])?.label}"`
    ).join("\n");

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are the narrator of a Y2K rock/MTV-era underground city — warm, sun-drenched but edgy. Part Dazed and Confused, part Almost Famous, sprinkle of Pierrot le Fou. A new citizen has arrived.

Their answers:
${answerSummary}
Primary archetype key: ${archetype}

Respond ONLY with a JSON object (no markdown, no backticks):
{
  "archetype": "Their archetype name (one of: Chaos Romantic, Underground Prophet, Archivist Soul, Void Aesthete, Neon Deviant, Nocturnal Seeker, Cinematic Soul, Rebel Builder, Maximalist Altar, Concert Devotee, Visual Obsessive)",
  "tagline": "A 6-10 word poetic, punchy tagline — warm but with edge",
  "neighborhood": "Name of their district in the city (evocative, Y2K-coded, warm — like 'The Amber Quarter' or 'Vinyl Meadows')",
  "dollDescription": "2-3 sentences: their doll avatar. Specific textures, outfit, era. Film-photography warmth but rock-n-roll attitude.",
  "manifestoLine": "One sentence: their personal manifesto. Dark, poetic, honest.",
  "djGreeting": "The DJ welcoming them. 2-3 sentences. Late-night radio warmth. References their specific vibe. Slightly cryptic."
}`
          }],
        }),
      });
      const data = await response.json();
      const text = data.content?.map((b) => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      setResult(JSON.parse(clean));
    } catch (e) {
      setResult({
        archetype: "Archivist Soul",
        tagline: "Keeper of beautiful, forgotten things",
        neighborhood: "The Amber Quarter",
        dollDescription: "Worn denim jacket heavy with patches, a disposable camera always around their neck. Hair like a summer that refused to end. The kind of person who finds the b-side first.",
        manifestoLine: "Everything worth remembering was almost missed.",
        djGreeting: "Hey. You made it. I've been saving this frequency for someone like you. Pull up a chair — we've got records to get through tonight.",
      });
    }
    transition(() => setScreen("result"));
  }

  // Warm dark palette — tobacco, amber, rust. NOT cold black.
  const C = {
    bg: "#1E1610",          // warm dark tobacco
    bgMid: "#2A1E14",       // slightly lighter panel
    bgCard: "#241A10",      // card background
    border: "#4A3520",      // warm brown border
    borderBright: "#6B4A28",
    orange: "#D94F1E",      // MTV burnt orange
    yellow: "#E8C840",      // signal yellow
    blue: "#1A4FBF",        // Pierrot cobalt
    cream: "#F0E2C8",       // warm cream text
    muted: "#A08060",       // warm muted
    mutedDark: "#5C4030",   // very muted
    accent: "#C4391A",      // deep rust
  };

  const card = {
    maxWidth: 660, width: "100%",
    background: C.bgCard,
    border: `2px solid ${C.border}`,
    padding: "50px 46px",
    position: "relative", zIndex: 10,
    boxShadow: `5px 5px 0 #0E0A06, 0 0 40px rgba(217,79,30,0.08)`,
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: C.bg,
      backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(217,79,30,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(26,79,191,0.05) 0%, transparent 50%)`,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "32px 20px",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');
        @keyframes float0 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }
        @keyframes float2 { 0%,100%{transform:rotate(18deg) translateY(0)} 50%{transform:rotate(22deg) translateY(-7px)} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes blink { 50%{opacity:0} }
        @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(217,79,30,0.4)} 50%{box-shadow:0 0 0 8px rgba(217,79,30,0)} }
        .opt-btn:hover { border-color: #E8C840 !important; color: #E8C840 !important; background: rgba(232,200,64,0.06) !important; }
        .cta:hover { background: #C4391A !important; box-shadow: 4px 4px 0 #0E0A06 !important; }
        .ghost:hover { border-color: #E8C840 !important; color: #E8C840 !important; }
      `}</style>

      <ScanlineOverlay />
      <GrainOverlay />
      <DecoShapes />

      {/* Station tag */}
      <div style={{ position:"fixed", top:18, left:0, right:0, display:"flex", justifyContent:"center", zIndex:20, pointerEvents:"none" }}>
        <span style={{ fontSize:10, letterSpacing:"0.38em", color:C.mutedDark, fontFamily:"'EB Garamond', Georgia, serif", fontStyle:"italic" }}>
          SIGNAL CITY FM — broadcasting live
        </span>
      </div>

      {/* INTRO */}
      {screen === "intro" && (
        <FadeWrapper visible={visible}>
          <div style={{ ...card, borderTop:`5px solid ${C.orange}` }}>
            <div style={{ position:"absolute", top:0, right:50, width:3, height:"100%", background:C.blue, opacity:0.3 }} />

            <div style={{ fontSize:10, letterSpacing:"0.42em", color:C.orange, fontFamily:"'EB Garamond', Georgia, serif", marginBottom:16, textTransform:"uppercase" }}>
              ◈ Incoming Transmission
            </div>

            <h1 style={{
              fontFamily:"'Bebas Neue', 'Impact', sans-serif",
              fontSize:"clamp(48px, 8vw, 88px)",
              lineHeight:0.95, color:C.cream,
              letterSpacing:"0.02em",
              marginBottom:6,
            }}>
              WHO ARE<br />
              <span style={{ color:C.orange, WebkitTextStroke:`1px ${C.accent}` }}>YOU, REALLY?</span>
            </h1>

            <div style={{ width:52, height:3, background:C.yellow, margin:"22px 0" }} />

            <p style={{ fontFamily:"'EB Garamond', Georgia, serif", fontSize:17, lineHeight:1.8, color:C.muted, maxWidth:400, marginBottom:10 }}>
              Before we assign you a frequency, a neighborhood, a face —
              we need to know what kind of soul walked through the static.
            </p>
            <p style={{ fontFamily:"'EB Garamond', Georgia, serif", fontStyle:"italic", fontSize:14, color:C.mutedDark, marginBottom:40 }}>
              {QUESTIONS.length} questions. The city is watching.
            </p>

            <button className="cta" onClick={() => transition(() => setScreen("quiz"))} style={{
              background:C.orange, color:C.cream,
              border:`2px solid #0E0A06`,
              padding:"14px 40px",
              fontFamily:"'Bebas Neue', 'Impact', sans-serif",
              fontSize:18, letterSpacing:"0.18em",
              cursor:"pointer",
              boxShadow:`3px 3px 0 #0E0A06`,
              transition:"all 0.15s",
            }}>
              ENTER THE SIGNAL →
            </button>

            <div style={{
              position:"absolute", bottom:18, right:28,
              fontFamily:"'Bebas Neue', sans-serif",
              fontSize:80, color:C.yellow, opacity:0.08,
              lineHeight:1, userSelect:"none", letterSpacing:"-0.05em",
            }}>FM</div>
          </div>
        </FadeWrapper>
      )}

      {/* QUIZ */}
      {screen === "quiz" && (
        <FadeWrapper visible={visible}>
          <div style={card}>
            {/* Progress bars */}
            <div style={{ display:"flex", gap:4, marginBottom:38 }}>
              {QUESTIONS.map((_, i) => (
                <div key={i} style={{
                  flex:1, height:3,
                  background: i < current ? C.orange : i === current ? C.yellow : C.mutedDark,
                  transition:"background 0.4s",
                }} />
              ))}
            </div>

            <div style={{ fontSize:10, letterSpacing:"0.42em", color:C.blue, fontFamily:"'EB Garamond', Georgia, serif", textTransform:"uppercase", marginBottom:14, fontStyle:"italic" }}>
              {q.category}
            </div>

            <h2 style={{
              fontFamily:"'Bebas Neue', 'Impact', sans-serif",
              fontSize:"clamp(26px, 4.5vw, 40px)",
              lineHeight:1.1, color:C.cream,
              letterSpacing:"0.03em", marginBottom:30,
            }}>
              {q.question}
            </h2>

            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {q.options.map((opt) => {
                const chosen = selected === opt.value;
                return (
                  <button key={opt.value} className="opt-btn" onClick={() => setSelected(opt.value)} style={{
                    display:"flex", alignItems:"center", gap:14,
                    background: chosen ? "rgba(217,79,30,0.1)" : "transparent",
                    border:`1.5px solid ${chosen ? C.orange : C.border}`,
                    color: chosen ? C.cream : C.muted,
                    padding:"13px 18px", textAlign:"left",
                    fontFamily:"'EB Garamond', Georgia, serif",
                    fontSize:16, cursor:"pointer",
                    letterSpacing:"0.02em", lineHeight:1.4,
                    transition:"all 0.18s",
                  }}>
                    <span style={{
                      width:18, height:18, borderRadius:"50%", flexShrink:0,
                      border:`2px solid ${chosen ? C.orange : C.mutedDark}`,
                      background: chosen ? C.orange : "transparent",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      transition:"all 0.18s",
                      animation: chosen ? "pulse 1.5s ease-in-out" : "none",
                    }}>
                      {chosen && <span style={{ width:6, height:6, borderRadius:"50%", background:C.cream }} />}
                    </span>
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:28 }}>
              <span style={{ fontFamily:"'EB Garamond', Georgia, serif", fontStyle:"italic", fontSize:13, color:C.mutedDark }}>
                {current + 1} / {QUESTIONS.length}
              </span>
              <button className="cta" onClick={handleNext} style={{
                background: selected ? C.orange : C.mutedDark,
                color: selected ? C.cream : "#3A2A1A",
                border:`2px solid ${selected ? "#0E0A06" : "transparent"}`,
                padding:"12px 30px",
                fontFamily:"'Bebas Neue', 'Impact', sans-serif",
                fontSize:16, letterSpacing:"0.18em",
                cursor: selected ? "pointer" : "default",
                boxShadow: selected ? `3px 3px 0 #0E0A06` : "none",
                transition:"all 0.2s",
              }}>
                {current < QUESTIONS.length - 1 ? "NEXT →" : "TRANSMIT →"}
              </button>
            </div>
          </div>
        </FadeWrapper>
      )}

      {/* LOADING */}
      {screen === "loading" && (
        <FadeWrapper visible={true}>
          <div style={{ ...card, textAlign:"center", padding:"72px 48px" }}>
            <div style={{
              width:70, height:70, borderRadius:"50%",
              border:`3px solid ${C.border}`,
              borderTop:`3px solid ${C.orange}`,
              margin:"0 auto 30px",
              animation:"spin 1.1s linear infinite",
            }} />
            <h2 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:34, color:C.cream, letterSpacing:"0.05em", marginBottom:12 }}>
              READING YOUR FREQUENCY<span style={{ color:C.orange, animation:"blink 1s step-end infinite" }}>_</span>
            </h2>
            <p style={{ fontFamily:"'EB Garamond', Georgia, serif", fontStyle:"italic", fontSize:15, color:C.muted }}>
              The DJ is tuning in. Sit tight.
            </p>
          </div>
        </FadeWrapper>
      )}

      {/* RESULT */}
      {screen === "result" && result && (
        <FadeWrapper visible={visible}>
          <div style={{ ...card, maxWidth:700, borderTop:`5px solid ${C.blue}` }}>
            <div style={{ position:"absolute", top:0, left:50, width:3, height:"100%", background:C.yellow, opacity:0.2 }} />

            <div style={{ fontSize:10, letterSpacing:"0.42em", color:C.blue, fontFamily:"'EB Garamond', Georgia, serif", textTransform:"uppercase", fontStyle:"italic", marginBottom:16 }}>
              ◈ Transmission Complete
            </div>

            <h1 style={{
              fontFamily:"'Bebas Neue', 'Impact', sans-serif",
              fontSize:"clamp(42px, 7vw, 72px)",
              lineHeight:0.95, color:C.cream,
              letterSpacing:"0.02em", marginBottom:8,
            }}>
              {result.archetype}
            </h1>

            <p style={{ fontFamily:"'EB Garamond', Georgia, serif", fontStyle:"italic", fontSize:17, color:C.orange, marginBottom:22 }}>
              {result.tagline}
            </p>

            <div style={{
              display:"inline-flex", alignItems:"center", gap:8,
              background:C.blue, color:C.cream,
              padding:"5px 14px",
              fontFamily:"'EB Garamond', Georgia, serif",
              fontSize:12, letterSpacing:"0.22em", textTransform:"uppercase", marginBottom:28,
            }}>
              📍 {result.neighborhood}
            </div>

            {/* DJ box */}
            <div style={{
              background:"rgba(232,200,64,0.05)",
              border:`1px solid ${C.borderBright}`,
              borderLeft:`4px solid ${C.orange}`,
              padding:"18px 22px", marginBottom:24,
            }}>
              <div style={{ fontSize:9, letterSpacing:"0.42em", color:C.orange, fontFamily:"'EB Garamond', Georgia, serif", textTransform:"uppercase", marginBottom:10 }}>
                🎙 The DJ Speaks
              </div>
              <p style={{ fontFamily:"'EB Garamond', Georgia, serif", fontStyle:"italic", fontSize:16, color:C.muted, lineHeight:1.75, margin:0 }}>
                {result.djGreeting}
              </p>
            </div>

            {/* Manifesto */}
            <div style={{ borderTop:`1px solid ${C.border}`, borderBottom:`1px solid ${C.border}`, padding:"18px 0", marginBottom:24, textAlign:"center" }}>
              <p style={{ fontFamily:"'Bebas Neue', 'Impact', sans-serif", fontSize:"clamp(16px, 2.8vw, 22px)", color:C.cream, letterSpacing:"0.04em", lineHeight:1.4, margin:0 }}>
                "{result.manifestoLine}"
              </p>
            </div>

            {/* Doll */}
            <div style={{ marginBottom:32 }}>
              <div style={{ fontSize:9, letterSpacing:"0.42em", color:C.muted, fontFamily:"'EB Garamond', Georgia, serif", textTransform:"uppercase", marginBottom:10 }}>
                Your Doll
              </div>
              <p style={{ fontFamily:"'EB Garamond', Georgia, serif", fontSize:16, color:C.muted, lineHeight:1.75, margin:0 }}>
                {result.dollDescription}
              </p>
            </div>

            <button className="ghost" onClick={() => {
              transition(() => { setScreen("intro"); setAnswers({}); setCurrent(0); setSelected(null); setResult(null); });
            }} style={{
              background:"transparent", color:C.muted,
              border:`2px solid ${C.border}`,
              padding:"11px 28px",
              fontFamily:"'Bebas Neue', 'Impact', sans-serif",
              fontSize:16, letterSpacing:"0.18em",
              cursor:"pointer",
              transition:"all 0.15s",
            }}>
              ↺ RETUNE SIGNAL
            </button>
          </div>
        </FadeWrapper>
      )}
    </div>
  );
}
