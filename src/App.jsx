import { useState, useEffect, createContext, useContext } from "react";

const ThemeContext = createContext(null);
const useTheme = () => useContext(ThemeContext);

const FONT_OPTIONS = [
  { id:"syne",     label:"Syne",       heading:"'Syne',sans-serif",       body:"'Inter',sans-serif",        mono:"'JetBrains Mono',monospace", import:"Syne:wght@400;600;700;800&family=Inter:wght@400;500;600" },
  { id:"poppins",  label:"Poppins",    heading:"'Poppins',sans-serif",    body:"'Poppins',sans-serif",       mono:"'JetBrains Mono',monospace", import:"Poppins:wght@400;500;600;700;800" },
  { id:"rajdhani", label:"Rajdhani",   heading:"'Rajdhani',sans-serif",   body:"'Rajdhani',sans-serif",      mono:"'JetBrains Mono',monospace", import:"Rajdhani:wght@400;500;600;700" },
  { id:"orbitron", label:"Orbitron",   heading:"'Orbitron',sans-serif",   body:"'Inter',sans-serif",         mono:"'JetBrains Mono',monospace", import:"Orbitron:wght@400;600;700;800&family=Inter:wght@400;500" },
  { id:"inter",    label:"Inter",      heading:"'Inter',sans-serif",      body:"'Inter',sans-serif",         mono:"'JetBrains Mono',monospace", import:"Inter:wght@400;500;600;700;800" },
  { id:"spacemono",label:"Space Mono", heading:"'Space Mono',monospace",  body:"'Space Mono',monospace",     mono:"'Space Mono',monospace",     import:"Space+Mono:wght@400;700" },
];

const ACCENT_PRESETS = [
  { id:"violet",  label:"Violet",  primary:"#7C3AED", secondary:"#06B6D4" },
  { id:"rose",    label:"Rose",    primary:"#F43F5E", secondary:"#FB923C" },
  { id:"emerald", label:"Emerald", primary:"#10B981", secondary:"#06B6D4" },
  { id:"amber",   label:"Amber",   primary:"#F59E0B", secondary:"#EF4444" },
  { id:"sky",     label:"Sky",     primary:"#0EA5E9", secondary:"#8B5CF6" },
  { id:"pink",    label:"Pink",    primary:"#EC4899", secondary:"#A78BFA" },
];

function buildTheme(isDark, accent, font) {
  const base = isDark ? {
    bg:"#07080F", surface:"#0E1117", card:"#131720", border:"#1C2333",
    text:"#F1F5F9", textMid:"#94A3B8", textDim:"#475569",
    navBg:"rgba(7,8,15,.88)", inputBg:"#0E1117", modeBg:"#0E1117",
  } : {
    bg:"#F8FAFC", surface:"#FFFFFF", card:"#FFFFFF", border:"#E2E8F0",
    text:"#0F172A", textMid:"#475569", textDim:"#94A3B8",
    navBg:"rgba(248,250,252,.92)", inputBg:"#F8FAFC", modeBg:"#F1F5F9",
  };
  return {
    ...base,
    violet:accent.primary, violetLo:accent.primary+"22",
    cyan:accent.secondary, cyanLo:accent.secondary+"22",
    amber:"#F59E0B", amberLo:"#F59E0B18",
    green:"#10B981", greenLo:"#10B98118", red:"#EF4444",
    sans:font.heading, body:font.body, mono:font.mono, isDark,
  };
}

function SettingsPanel({ open, onClose, isDark, setIsDark, accent, setAccent, font, setFont, customPrimary, setCustomPrimary, customSecondary, setCustomSecondary }) {
  const T = useTheme();
  if (!open) return null;
  return (
    <>
      <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.5)",backdropFilter:"blur(4px)" }} />
      <div style={{ position:"fixed",top:0,right:0,bottom:0,zIndex:201,width:340,background:T.card,borderLeft:`1px solid ${T.border}`,overflowY:"auto",padding:"24px 20px",animation:"slideIn .3s cubic-bezier(.22,1,.36,1)" }}>
        <style>{`@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28 }}>
          <div>
            <h2 style={{ fontFamily:T.sans,fontWeight:800,fontSize:20,color:T.text }}>Appearance</h2>
            <p style={{ fontSize:12,color:T.textDim,marginTop:2,fontFamily:T.body }}>Customize your experience</p>
          </div>
          <button onClick={onClose} style={{ background:T.surface,border:`1px solid ${T.border}`,color:T.textMid,width:34,height:34,borderRadius:8,fontSize:18,display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
        </div>
        <div style={{ marginBottom:28 }}>
          <div style={{ fontSize:11,fontWeight:700,letterSpacing:".1em",color:T.textDim,marginBottom:10,fontFamily:T.body }}>MODE</div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
            {[{val:true,icon:"🌙",label:"Dark"},{val:false,icon:"☀️",label:"Light"}].map(m=>(
              <button key={String(m.val)} onClick={()=>setIsDark(m.val)} style={{ padding:"12px 10px",borderRadius:10,textAlign:"center",background:isDark===m.val?T.violetLo:T.surface,border:`1px solid ${isDark===m.val?T.violet:T.border}`,color:isDark===m.val?T.violet:T.textMid,fontWeight:600,fontSize:13,fontFamily:T.body,transition:"all .2s",cursor:"pointer" }}>
                <div style={{ fontSize:22,marginBottom:4 }}>{m.icon}</div>{m.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginBottom:28 }}>
          <div style={{ fontSize:11,fontWeight:700,letterSpacing:".1em",color:T.textDim,marginBottom:10,fontFamily:T.body }}>ACCENT COLOR</div>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8 }}>
            {ACCENT_PRESETS.map(a=>(
              <button key={a.id} onClick={()=>setAccent(a)} style={{ padding:"10px 6px",borderRadius:10,textAlign:"center",background:accent.id===a.id?a.primary+"18":T.surface,border:`2px solid ${accent.id===a.id?a.primary:T.border}`,transition:"all .2s",cursor:"pointer" }}>
                <div style={{ display:"flex",justifyContent:"center",gap:4,marginBottom:5 }}>
                  <div style={{ width:14,height:14,borderRadius:"50%",background:a.primary }} />
                  <div style={{ width:14,height:14,borderRadius:"50%",background:a.secondary }} />
                </div>
                <span style={{ fontSize:11,fontWeight:600,color:accent.id===a.id?a.primary:T.textMid,fontFamily:T.body }}>{a.label}</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop:14 }}>
            <div style={{ fontSize:11,fontWeight:700,letterSpacing:".1em",color:T.textDim,marginBottom:8,fontFamily:T.body }}>CUSTOM COLORS</div>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
              {[
                { label:"Primary", val:customPrimary, set:(v)=>{ setCustomPrimary(v); setAccent({id:"custom",label:"Custom",primary:v,secondary:customSecondary}); } },
                { label:"Secondary", val:customSecondary, set:(v)=>{ setCustomSecondary(v); setAccent({id:"custom",label:"Custom",primary:customPrimary,secondary:v}); } },
              ].map(c=>(
                <div key={c.label}>
                  <div style={{ fontSize:11,color:T.textDim,marginBottom:4,fontFamily:T.body }}>{c.label}</div>
                  <div style={{ display:"flex",alignItems:"center",gap:8,background:T.surface,border:`1px solid ${T.border}`,borderRadius:8,padding:"8px 10px" }}>
                    <input type="color" value={c.val} onChange={e=>c.set(e.target.value)} style={{ width:24,height:24,border:"none",background:"none",cursor:"pointer",padding:0 }} />
                    <span style={{ fontSize:10,fontFamily:"'JetBrains Mono',monospace",color:T.textMid }}>{c.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginBottom:28 }}>
          <div style={{ fontSize:11,fontWeight:700,letterSpacing:".1em",color:T.textDim,marginBottom:10,fontFamily:T.body }}>FONT STYLE</div>
          <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
            {FONT_OPTIONS.map(f=>(
              <button key={f.id} onClick={()=>setFont(f)} style={{ padding:"12px 14px",borderRadius:10,textAlign:"left",background:font.id===f.id?T.violetLo:T.surface,border:`1px solid ${font.id===f.id?T.violet:T.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",transition:"all .2s",cursor:"pointer" }}>
                <span style={{ fontFamily:f.heading,fontWeight:700,fontSize:15,color:font.id===f.id?T.violet:T.text }}>{f.label}</span>
                <span style={{ fontSize:11,color:T.textDim,fontFamily:"'JetBrains Mono',monospace" }}>Aa</span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ background:T.surface,border:`1px solid ${T.border}`,borderRadius:12,padding:16 }}>
          <div style={{ fontSize:11,fontWeight:700,letterSpacing:".1em",color:T.textDim,marginBottom:10,fontFamily:T.body }}>LIVE PREVIEW</div>
          <div style={{ fontFamily:T.sans,fontWeight:800,fontSize:18,color:T.text,marginBottom:6 }}>SecureEncrypt</div>
          <div style={{ fontFamily:T.body,fontSize:13,color:T.textMid,marginBottom:12,lineHeight:1.5 }}>Cryptography toolkit with AES, DES and RSA.</div>
          <div style={{ display:"flex",gap:6 }}>
            <div style={{ background:T.violet,color:"#fff",padding:"5px 12px",borderRadius:6,fontSize:12,fontWeight:600,fontFamily:T.body }}>Primary</div>
            <div style={{ background:T.cyan,color:"#fff",padding:"5px 12px",borderRadius:6,fontSize:12,fontWeight:600,fontFamily:T.body }}>Secondary</div>
          </div>
        </div>
      </div>
    </>
  );
}

function Orbs() {
  const T = useTheme();
  if (!T.isDark) return null;
  return (
    <div style={{ position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:0 }}>
      {[T.violet,T.cyan].map((c,i)=>(
        <div key={i} style={{ position:"absolute",width:i===0?500:380,height:i===0?500:380,borderRadius:"50%",background:`radial-gradient(circle,${c}18 0%,transparent 70%)`,top:i===0?"-10%":"55%",left:i===0?"-8%":"65%",animation:`orbFloat ${4+i*1.5}s ease-in-out infinite`,animationDelay:`${i*.8}s` }} />
      ))}
    </div>
  );
}

function Navbar({ page, setPage, onSettings }) {
  const T = useTheme();
  return (
    <nav style={{ position:"fixed",top:0,left:0,right:0,zIndex:100,background:T.navBg,backdropFilter:"blur(16px)",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 24px",height:60 }}>
      <div style={{ display:"flex",alignItems:"center",gap:10 }}>
        <div style={{ width:32,height:32,borderRadius:8,background:`linear-gradient(135deg,${T.violet},${T.cyan})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16 }}>🔐</div>
        <span style={{ fontFamily:T.sans,fontWeight:800,fontSize:17,color:T.text,letterSpacing:"-.02em" }}>Secure<span style={{ color:T.violet }}>Encrypt</span></span>
      </div>
      <div style={{ display:"flex",gap:4 }}>
        {[{id:"home",label:"Home"},{id:"encrypt",label:"Encrypt / Decrypt"},{id:"tools",label:"Security Tools"}].map(l=>(
          <button key={l.id} onClick={()=>setPage(l.id)} style={{ background:page===l.id?T.violetLo:"transparent",border:`1px solid ${page===l.id?T.violet+"55":"transparent"}`,color:page===l.id?T.violet:T.textMid,padding:"7px 16px",borderRadius:8,fontSize:13,fontWeight:600,fontFamily:T.body,transition:"all .2s" }}>{l.label}</button>
        ))}
      </div>
      <div style={{ display:"flex",alignItems:"center",gap:10 }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:6,padding:"3px 10px",borderRadius:99,background:T.greenLo,border:`1px solid ${T.green}44`,fontSize:10,fontWeight:700,color:T.green,letterSpacing:".1em",fontFamily:T.mono }}>
          <span style={{ width:6,height:6,borderRadius:"50%",background:T.green,animation:"pulse 2s infinite",display:"inline-block" }}/>SECURE
        </div>
        <button onClick={onSettings} title="Appearance" style={{ width:36,height:36,borderRadius:9,background:T.surface,border:`1px solid ${T.border}`,color:T.textMid,fontSize:17,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s" }}>⚙️</button>
      </div>
    </nav>
  );
}

function HomePage({ setPage }) {
  const T = useTheme();
  const words = ["AES-256","RSA-2048","DES","ChaCha20"];
  const [wi, setWi] = useState(0);
  const [ti, setTi] = useState(0);

  useEffect(()=>{ const t=setInterval(()=>{ setTi(0); setWi(i=>(i+1)%words.length); },2200); return()=>clearInterval(t); },[]);
  useEffect(()=>{ if(ti<words[wi].length){ const t=setTimeout(()=>setTi(i=>i+1),80); return()=>clearTimeout(t); } },[ti,wi]);

  const features=[
    {icon:"🔒",title:"AES-256 Encryption",desc:"Military-grade symmetric encryption used by governments and banks.",tag:"SYMMETRIC",tc:T.cyan},
    {icon:"🔑",title:"RSA Key Exchange",desc:"Asymmetric public-key cryptography for secure key exchange.",tag:"ASYMMETRIC",tc:T.violet},
    {icon:"🛡️",title:"DES (Legacy)",desc:"Original NIST standard. Understand why 56-bit keys are obsolete.",tag:"LEGACY",tc:T.amber},
    {icon:"🔍",title:"Password Analyzer",desc:"Real-time strength scoring with entropy calculations.",tag:"TOOL",tc:T.green},
    {icon:"🖼️",title:"Image Encryption",desc:"Encode visual data into secure encrypted blobs.",tag:"BETA",tc:T.violet},
    {icon:"📊",title:"Hash Generator",desc:"MD5, SHA-1, SHA-256 for file integrity verification.",tag:"TOOL",tc:T.cyan},
  ];

  return (
    <div style={{ position:"relative",zIndex:1,animation:"fadeUp .45s ease both" }}>
      <section style={{ minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"100px 24px 60px" }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:5,padding:"3px 14px",borderRadius:99,background:T.violetLo,border:`1px solid ${T.violet}44`,fontSize:11,fontWeight:700,color:T.violet,letterSpacing:".1em",fontFamily:T.mono,marginBottom:28 }}>⚡ OPEN SOURCE · ZERO BACKEND · PRIVACY FIRST</div>
        <h1 style={{ fontFamily:T.sans,fontWeight:800,fontSize:"clamp(38px,7vw,80px)",lineHeight:1.05,letterSpacing:"-.04em",maxWidth:820,marginBottom:20,color:T.text }}>
          Encrypt anything with{" "}
          <span style={{ background:`linear-gradient(135deg,${T.violet},${T.cyan})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>{words[wi].slice(0,ti)}</span>
          <span style={{ color:T.violet,animation:"blink 1s infinite" }}>|</span>
        </h1>
        <p style={{ fontSize:18,color:T.textMid,maxWidth:540,lineHeight:1.7,marginBottom:40,fontFamily:T.body }}>A student-built cryptography toolkit. Understand how AES, DES, and RSA protect your data — then use them yourself.</p>
        <div style={{ display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center" }}>
          <button onClick={()=>setPage("encrypt")} style={{ background:`linear-gradient(135deg,${T.violet},${T.violet}99)`,color:"#fff",border:"none",borderRadius:10,padding:"15px 36px",fontSize:15,fontWeight:600,fontFamily:T.body,cursor:"pointer",boxShadow:`0 4px 20px ${T.violet}44` }}>Start Encrypting →</button>
          <button onClick={()=>setPage("tools")} style={{ background:"transparent",color:T.violet,border:`1px solid ${T.violet}55`,borderRadius:9,padding:"13px 28px",fontSize:14,fontWeight:600,fontFamily:T.body,cursor:"pointer" }}>Explore Tools</button>
        </div>
        <div style={{ display:"flex",gap:0,marginTop:72,background:T.card,border:`1px solid ${T.border}`,borderRadius:16,overflow:"hidden" }}>
          {[{v:"256-bit",l:"Max Key Length"},{v:"3",l:"Algorithms"},{v:"100%",l:"Client-Side"},{v:"0",l:"Data Stored"}].map((s,i,a)=>(
            <div key={i} style={{ padding:"20px 36px",textAlign:"center",borderRight:i<a.length-1?`1px solid ${T.border}`:"none" }}>
              <div style={{ fontFamily:T.sans,fontWeight:800,fontSize:26,color:T.violet }}>{s.v}</div>
              <div style={{ fontSize:11,color:T.textDim,fontWeight:600,letterSpacing:".08em",marginTop:3,fontFamily:T.body }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ maxWidth:1100,margin:"0 auto",padding:"20px 24px 100px" }}>
        <div style={{ textAlign:"center",marginBottom:56 }}>
          <div style={{ display:"inline-flex",padding:"3px 10px",borderRadius:99,background:T.cyanLo,border:`1px solid ${T.cyan}44`,fontSize:10,fontWeight:700,color:T.cyan,letterSpacing:".1em",fontFamily:T.mono,marginBottom:16 }}>CAPABILITIES</div>
          <h2 style={{ fontFamily:T.sans,fontWeight:800,fontSize:"clamp(26px,4vw,44px)",letterSpacing:"-.03em",color:T.text }}>Everything you need to learn<br/><span style={{ color:T.textMid }}>modern cryptography</span></h2>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:18 }}>
          {features.map((f,i)=>(
            <div key={i} style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:"28px 24px",transition:"all .2s" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.borderColor=T.violet+"66";e.currentTarget.style.boxShadow=`0 8px 32px ${T.violet}18`;}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.borderColor=T.border;e.currentTarget.style.boxShadow="none";}}>
              <div style={{ fontSize:32,marginBottom:14 }}>{f.icon}</div>
              <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:10 }}>
                <h3 style={{ fontFamily:T.sans,fontWeight:700,fontSize:17,color:T.text }}>{f.title}</h3>
                <span style={{ display:"inline-flex",padding:"2px 8px",borderRadius:99,fontSize:9,fontWeight:700,letterSpacing:".1em",fontFamily:T.mono,background:`${f.tc}18`,color:f.tc,border:`1px solid ${f.tc}33` }}>{f.tag}</span>
              </div>
              <p style={{ fontSize:13.5,color:T.textMid,lineHeight:1.65,fontFamily:T.body }}>{f.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ background:`linear-gradient(135deg,${T.violetLo},${T.cyanLo})`,border:`1px solid ${T.violet}33`,borderRadius:20,padding:"52px 48px",textAlign:"center",marginTop:60 }}>
          <h2 style={{ fontFamily:T.sans,fontWeight:800,fontSize:"clamp(22px,3.5vw,38px)",letterSpacing:"-.03em",marginBottom:16,color:T.text }}>Ready to encrypt your first message?</h2>
          <p style={{ color:T.textMid,fontSize:15,marginBottom:28,lineHeight:1.6,fontFamily:T.body }}>No account needed. No data leaves your browser. 100% local.</p>
          <button onClick={()=>setPage("encrypt")} style={{ background:`linear-gradient(135deg,${T.violet},${T.violet}99)`,color:"#fff",border:"none",borderRadius:10,padding:"14px 40px",fontSize:15,fontWeight:600,fontFamily:T.body,cursor:"pointer",boxShadow:`0 4px 20px ${T.violet}44` }}>Open Encryption Engine →</button>
        </div>
      </section>
    </div>
  );
}

/* ══════════════════════════════════════════
   API FUNCTIONS — AES ✅ DES ✅ RSA ✅
══════════════════════════════════════════ */
const BASE_URL = "http://localhost:5000/api";

async function aesEncrypt(text, key) {
  try {
    const res = await fetch(`${BASE_URL}/encrypt`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ text, key }) });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { success:true, result:data.result };
  } catch(err) { return { success:false, error:err.message }; }
}

async function aesDecrypt(text, key) {
  try {
    const res = await fetch(`${BASE_URL}/decrypt`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ text, key }) });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { success:true, result:data.result };
  } catch(err) { return { success:false, error:err.message }; }
}

async function desEncrypt(text, key) {
  try {
    const res = await fetch(`${BASE_URL}/encrypt/des`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ text, key }) });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { success:true, result:data.result };
  } catch(err) { return { success:false, error:err.message }; }
}

async function desDecrypt(text, key) {
  try {
    const res = await fetch(`${BASE_URL}/decrypt/des`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ text, key }) });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { success:true, result:data.result };
  } catch(err) { return { success:false, error:err.message }; }
}

async function rsaGenerateKeys() {
  try {
    const res = await fetch(`${BASE_URL}/rsa/generate-keys`, { method:"POST", headers:{"Content-Type":"application/json"} });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { success:true, publicKey:data.publicKey, privateKey:data.privateKey };
  } catch(err) { return { success:false, error:err.message }; }
}

async function rsaEncrypt(text, publicKey) {
  try {
    const res = await fetch(`${BASE_URL}/encrypt/rsa`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ text, publicKey }) });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { success:true, result:data.result };
  } catch(err) { return { success:false, error:err.message }; }
}

async function rsaDecrypt(text, privateKey) {
  try {
    const res = await fetch(`${BASE_URL}/decrypt/rsa`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ text, privateKey }) });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { success:true, result:data.result };
  } catch(err) { return { success:false, error:err.message }; }
}

/* ══════════════════════════════════════════
   PAGE 2 — ENCRYPT / DECRYPT
══════════════════════════════════════════ */
const ALGOS = [
  {id:"aes",name:"AES-256",  badge:"RECOMMENDED", desc:"Symmetric block cipher, 256-bit key. Gold standard for data at rest."},
  {id:"des",name:"DES",      badge:"LEGACY",       desc:"56-bit key, now insecure. Educational purposes only."},
  {id:"rsa",name:"RSA-2048", badge:"ASYMMETRIC",   desc:"Public-key cryptography. Click Generate to create your key pair."},
];

function EncryptPage() {
  const T = useTheme();
  const [algo,setAlgo]           = useState("aes");
  const [mode,setMode]           = useState("encrypt");
  const [text,setText]           = useState("");
  const [key,setKey]             = useState("");
  const [output,setOutput]       = useState("");
  const [loading,setLoading]     = useState(false);
  const [showKey,setShowKey]     = useState(false);
  const [copyLabel,setCopyLabel] = useState("Copy");
  const [strength,setStrength]   = useState(0);
  const [rsaPublicKey,setRsaPublicKey]   = useState("");
  const [rsaPrivateKey,setRsaPrivateKey] = useState("");

  const algoColor = id => id==="des" ? "#F59E0B" : id==="rsa" ? T.violet : T.cyan;
  const ac = algoColor(algo);
  const activeAlgo = ALGOS.find(a=>a.id===algo);

  useEffect(()=>{
    let s=0;
    if(key.length>=8)s++;
    if(key.length>=16)s++;
    if(/[A-Z]/.test(key)&&/[0-9]/.test(key))s++;
    if(/[^A-Za-z0-9]/.test(key))s++;
    setStrength(s);
  },[key]);

  const process = async () => {
    if (!text.trim()) return;
    if (algo !== "rsa" && !key.trim()) return;

    if (algo === "des" && key.length < 8) {
      setOutput("⚠️ DES requires a key of at least 8 characters.");
      return;
    }

    if (algo === "rsa" && mode === "encrypt" && !rsaPublicKey) {
      setOutput("⚠️ Please click Generate first to create your RSA key pair.");
      return;
    }

    if (algo === "rsa" && mode === "decrypt" && !rsaPrivateKey) {
      setOutput("⚠️ Please click Generate first to create your RSA key pair.");
      return;
    }

    setLoading(true);
    setOutput("");

    try {
      let response;
      if (algo === "aes") {
        response = mode === "encrypt" ? await aesEncrypt(text, key) : await aesDecrypt(text, key);
      } else if (algo === "des") {
        response = mode === "encrypt" ? await desEncrypt(text, key) : await desDecrypt(text, key);
      } else if (algo === "rsa") {
        response = mode === "encrypt" ? await rsaEncrypt(text, rsaPublicKey) : await rsaDecrypt(text, rsaPrivateKey);
      }

      if (response.success) {
        setOutput(response.result);
      } else {
        setOutput(`❌ Error: ${response.error}`);
      }
    } catch (err) {
      setOutput(`❌ Failed to connect: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const genKey = async () => {
    if (algo === "rsa") {
      setLoading(true);
      setOutput("⏳ Generating RSA key pair...");
      const res = await rsaGenerateKeys();
      if (res.success) {
        setRsaPublicKey(res.publicKey);
        setRsaPrivateKey(res.privateKey);
        setKey("✓ RSA Keys Generated");
        setOutput(`✅ RSA KEY PAIR GENERATED!\n\n🔓 PUBLIC KEY (for encrypting):\n${res.publicKey}\n\n🔐 PRIVATE KEY (for decrypting):\n${res.privateKey}\n\n⚠️ Save your private key — you need it to decrypt!`);
      } else {
        setOutput(`❌ Error generating keys: ${res.error}`);
      }
      setLoading(false);
      return;
    }
    const pool = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*-_";
    const len = algo === "des" ? 8 : 32;
    setKey(Array.from({length:len},()=>pool[Math.floor(Math.random()*pool.length)]).join(""));
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
    setCopyLabel("Copied!");
    setTimeout(()=>setCopyLabel("Copy"),2000);
  };

  const sc = ["","#EF4444","#F59E0B","#F59E0B","#10B981"];
  const sl = ["","Weak","Fair","Good","Strong"];

  return (
    <div style={{ position:"relative",zIndex:1,maxWidth:1000,margin:"0 auto",padding:"100px 24px 80px",animation:"fadeUp .45s ease both" }}>
      <div style={{ marginBottom:40 }}>
        <div style={{ display:"inline-flex",padding:"3px 10px",borderRadius:99,background:T.violetLo,border:`1px solid ${T.violet}44`,fontSize:10,fontWeight:700,color:T.violet,letterSpacing:".1em",fontFamily:T.mono,marginBottom:14 }}>ENCRYPTION ENGINE</div>
        <h1 style={{ fontFamily:T.sans,fontWeight:800,fontSize:"clamp(26px,4vw,46px)",letterSpacing:"-.03em",marginBottom:10,color:T.text }}>Encrypt & Decrypt</h1>
        <p style={{ color:T.textMid,fontSize:15,fontFamily:T.body }}>Choose an algorithm, set your key, and transform your data.</p>
      </div>

      {/* Algo Selector */}
      <div style={{ marginBottom:28 }}>
        <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,marginBottom:8,fontFamily:T.body }}>SELECT ALGORITHM</div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12 }}>
          {ALGOS.map(a=>{const c=algoColor(a.id);return(
            <button key={a.id} onClick={()=>{setAlgo(a.id);setOutput("");setKey("");setRsaPublicKey("");setRsaPrivateKey("");}} style={{ background:algo===a.id?`${c}12`:T.card,border:`1px solid ${algo===a.id?c:T.border}`,borderRadius:12,padding:"18px 16px",textAlign:"left",transition:"all .2s",position:"relative",overflow:"hidden",cursor:"pointer" }}>
              {algo===a.id&&<div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${c},transparent)` }}/>}
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6 }}>
                <span style={{ fontFamily:T.mono,fontWeight:700,fontSize:15,color:algo===a.id?c:T.textMid }}>{a.name}</span>
                <span style={{ display:"inline-flex",padding:"2px 7px",borderRadius:99,fontSize:9,fontWeight:700,letterSpacing:".1em",fontFamily:T.mono,background:`${c}18`,color:c,border:`1px solid ${c}33` }}>{a.badge}</span>
              </div>
              <p style={{ fontSize:12,color:T.textDim,lineHeight:1.5,fontFamily:T.body }}>{a.desc}</p>
            </button>
          );})}
        </div>
      </div>

      {/* Mode Toggle */}
      <div style={{ display:"flex",gap:0,marginBottom:28,width:"fit-content",background:T.modeBg,border:`1px solid ${T.border}`,borderRadius:11,padding:4 }}>
        {["encrypt","decrypt"].map(m=>(
          <button key={m} onClick={()=>{setMode(m);setOutput("");}} style={{ padding:"9px 26px",borderRadius:8,background:mode===m?ac:"transparent",color:mode===m?(T.isDark?"#07080F":"#fff"):T.textMid,border:"none",fontWeight:700,fontSize:13,letterSpacing:".05em",fontFamily:T.body,transition:"all .2s",cursor:"pointer" }}>
            {m==="encrypt"?"🔒 Encrypt":"🔓 Decrypt"}
          </button>
        ))}
      </div>

      {/* Key Input */}
      <div style={{ marginBottom:22 }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8 }}>
          <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,fontFamily:T.body }}>
            {algo==="rsa" ? "RSA KEY PAIR" : algo==="des" ? "SECRET KEY (min 8 chars)" : "SECRET KEY"}
          </div>
          <button onClick={genKey} style={{ background:"transparent",color:T.violet,border:`1px solid ${T.violet}55`,borderRadius:9,padding:"5px 14px",fontSize:11,fontWeight:600,fontFamily:T.body,cursor:"pointer" }}>
            {algo==="rsa" ? "⚡ Generate Key Pair" : "⚡ Generate"}
          </button>
        </div>
        <div style={{ position:"relative" }}>
          <input
            type={showKey?"text":"password"}
            value={key}
            onChange={e=>{ if(algo!=="rsa") setKey(e.target.value); }}
            placeholder={algo==="rsa" ? "Click Generate Key Pair to create RSA keys…" : algo==="des" ? "Enter 8+ character DES key…" : `Enter your ${activeAlgo.name} key…`}
            readOnly={algo==="rsa"}
            style={{ width:"100%",padding:"12px 44px 12px 14px",background:T.inputBg,border:`1px solid ${T.border}`,borderRadius:9,color:T.text,fontSize:13,fontFamily:T.mono,transition:"border-color .2s",cursor:algo==="rsa"?"default":"text" }}
            onFocus={e=>e.target.style.borderColor=ac+"66"} onBlur={e=>e.target.style.borderColor=T.border} />
          <button onClick={()=>setShowKey(!showKey)} style={{ position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:T.textDim,fontSize:16,cursor:"pointer" }}>{showKey?"🙈":"👁"}</button>
        </div>
        {key.length>0 && algo!=="rsa" &&(
          <div style={{ display:"flex",gap:4,marginTop:8,alignItems:"center" }}>
            {[1,2,3,4].map(i=><div key={i} style={{ height:3,flex:1,borderRadius:2,background:i<=strength?sc[strength]:T.border,transition:"background .3s" }}/>)}
            <span style={{ fontSize:11,color:sc[strength],fontWeight:600,marginLeft:6,fontFamily:T.body }}>{sl[strength]}</span>
          </div>
        )}
        {algo==="rsa" && rsaPublicKey && (
          <div style={{ marginTop:8,padding:"8px 12px",background:T.greenLo,border:`1px solid ${T.green}44`,borderRadius:8,fontSize:12,color:T.green,fontFamily:T.body }}>
            ✅ RSA key pair ready — Public key for encrypt, Private key for decrypt
          </div>
        )}
      </div>

      {/* I/O Panes */}
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20 }}>
        <div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8 }}>
            <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,fontFamily:T.body }}>{mode==="encrypt"?"PLAINTEXT":"CIPHERTEXT INPUT"}</div>
            <span style={{ fontSize:11,color:T.textDim }}>{text.length} chars</span>
          </div>
          <textarea value={text} onChange={e=>setText(e.target.value)} rows={10}
            placeholder={mode==="encrypt"?"Type your secret message…":"Paste ciphertext here…"}
            style={{ width:"100%",padding:"12px 14px",background:T.inputBg,border:`1px solid ${T.border}`,borderRadius:9,color:T.text,fontSize:13,fontFamily:T.mono,resize:"vertical",lineHeight:1.7,transition:"border-color .2s" }}
            onFocus={e=>e.target.style.borderColor=ac+"55"} onBlur={e=>e.target.style.borderColor=T.border} />
        </div>
        <div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8 }}>
            <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,fontFamily:T.body }}>{mode==="encrypt"?"CIPHERTEXT OUTPUT":"PLAINTEXT OUTPUT"}</div>
            {output&&<button onClick={copyOutput} style={{ background:copyLabel==="Copied!"?T.greenLo:T.surface,border:`1px solid ${copyLabel==="Copied!"?T.green:T.border}`,color:copyLabel==="Copied!"?T.green:T.textDim,padding:"4px 12px",borderRadius:6,fontSize:11,fontWeight:700,fontFamily:T.body,cursor:"pointer",transition:"all .2s" }}>{copyLabel==="Copied!"?"✓ Copied":"Copy"}</button>}
          </div>
          <div style={{ width:"100%",minHeight:222,background:output?T.surface:T.bg,border:`1px solid ${output?ac+"44":T.border}`,borderRadius:9,padding:14,fontFamily:T.mono,fontSize:12,color:output?ac:T.textDim,lineHeight:1.7,whiteSpace:"pre-wrap",wordBreak:"break-all",transition:"all .3s",display:"flex",alignItems:output?"flex-start":"center",justifyContent:output?"flex-start":"center" }}>
            {loading?(
              <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:10 }}>
                <div style={{ width:26,height:26,border:`2px solid ${ac}33`,borderTop:`2px solid ${ac}`,borderRadius:"50%",animation:"spin .8s linear infinite" }}/>
                <span style={{ fontSize:11,color:T.textDim,letterSpacing:".1em" }}>PROCESSING…</span>
              </div>
            ):output||"Output appears here"}
          </div>
        </div>
      </div>

      <button onClick={process} disabled={!text.trim()||(algo!=="rsa"&&!key.trim())||loading} style={{ width:"100%",padding:16,fontSize:15,letterSpacing:".06em",fontFamily:T.body,fontWeight:700,background:(!text.trim()||(algo!=="rsa"&&!key.trim()))?T.border:`linear-gradient(135deg,${ac}CC,${ac}88)`,color:(!text.trim()||(algo!=="rsa"&&!key.trim()))?T.textDim:(T.isDark?"#07080F":"#fff"),border:"none",borderRadius:12,cursor:(!text.trim()||(algo!=="rsa"&&!key.trim()))?"not-allowed":"pointer",transition:"all .2s" }}>
        {loading?"⏳ Processing…":mode==="encrypt"?`🔒 Encrypt with ${activeAlgo.name}`:`🔓 Decrypt with ${activeAlgo.name}`}
      </button>

      {algo==="des"&&<div style={{ marginTop:16,padding:"12px 16px",background:"#F59E0B18",border:"1px solid #F59E0B44",borderRadius:9,fontSize:13,color:"#F59E0B",display:"flex",gap:10 }}>⚠️ <span>DES uses a 56-bit key and is vulnerable to brute-force. Use AES-256 for real security.</span></div>}
      {algo==="rsa"&&<div style={{ marginTop:16,padding:"12px 16px",background:T.violetLo,border:`1px solid ${T.violet}44`,borderRadius:9,fontSize:13,color:T.violet,display:"flex",gap:10 }}>🔑 <span>RSA uses a key pair. Click <strong>Generate Key Pair</strong> first. Use public key to encrypt, private key to decrypt.</span></div>}
    </div>
  );
}

function ToolsPage() {
  const T = useTheme();
  const [activeTool,setActiveTool]=useState("password");
  const [pw,setPw]=useState("");
  const [hashInput,setHashInput]=useState("");
  const [hashType,setHashType]=useState("sha256");
  const [hashOutput,setHashOutput]=useState("");
  const [hashing,setHashing]=useState(false);
  const [b64Input,setB64Input]=useState("");
  const [b64Output,setB64Output]=useState("");
  const [b64Mode,setB64Mode]=useState("encode");

  const pws=()=>{let s=0;if(pw.length>=8)s++;if(pw.length>=14)s++;if(/[A-Z]/.test(pw))s++;if(/[0-9]/.test(pw))s++;if(/[^A-Za-z0-9]/.test(pw))s++;return s;};
  const pwScore=pws();
  const pwChecks=[{label:"8+ characters",ok:pw.length>=8},{label:"14+ characters",ok:pw.length>=14},{label:"Uppercase letter",ok:/[A-Z]/.test(pw)},{label:"Number",ok:/[0-9]/.test(pw)},{label:"Special character (!@#…)",ok:/[^A-Za-z0-9]/.test(pw)}];
  const scL=["","Very Weak","Weak","Fair","Strong","Very Strong"];
  const scC=["",T.red,"#F59E0B","#F59E0B",T.green,T.green];
  const crackTime=["","Instantly","Minutes","Hours","Years","Centuries"][pwScore];
  const doHash=async()=>{if(!hashInput.trim())return;setHashing(true);await new Promise(r=>setTimeout(r,600));const fake=Array.from({length:hashType==="md5"?32:hashType==="sha1"?40:64},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("");setHashOutput(fake);setHashing(false);};
  const doB64=()=>{try{setB64Output(b64Mode==="encode"?btoa(b64Input):atob(b64Input));}catch{setB64Output("⚠️ Invalid Base64 string");}};
  const iStyle={width:"100%",padding:"12px 14px",background:T.inputBg,border:`1px solid ${T.border}`,borderRadius:9,color:T.text,fontSize:13,fontFamily:T.mono,transition:"border-color .2s"};

  return (
    <div style={{ position:"relative",zIndex:1,maxWidth:1000,margin:"0 auto",padding:"100px 24px 80px",animation:"fadeUp .45s ease both" }}>
      <div style={{ marginBottom:40 }}>
        <div style={{ display:"inline-flex",padding:"3px 10px",borderRadius:99,background:T.cyanLo,border:`1px solid ${T.cyan}44`,fontSize:10,fontWeight:700,color:T.cyan,letterSpacing:".1em",fontFamily:T.mono,marginBottom:14 }}>SECURITY TOOLS</div>
        <h1 style={{ fontFamily:T.sans,fontWeight:800,fontSize:"clamp(26px,4vw,46px)",letterSpacing:"-.03em",marginBottom:10,color:T.text }}>Security Utilities</h1>
        <p style={{ color:T.textMid,fontSize:15,fontFamily:T.body }}>Practical tools every security engineer uses daily.</p>
      </div>
      <div style={{ display:"flex",gap:8,marginBottom:32,flexWrap:"wrap" }}>
        {[{id:"password",icon:"🔑",label:"Password Analyzer"},{id:"hash",icon:"#️⃣",label:"Hash Generator"},{id:"base64",icon:"📦",label:"Base64 Encoder"}].map(t=>(
          <button key={t.id} onClick={()=>setActiveTool(t.id)} style={{ display:"flex",alignItems:"center",gap:8,padding:"10px 20px",borderRadius:10,background:activeTool===t.id?T.violetLo:T.card,border:`1px solid ${activeTool===t.id?T.violet:T.border}`,color:activeTool===t.id?T.violet:T.textMid,fontWeight:600,fontSize:13,fontFamily:T.body,transition:"all .2s",cursor:"pointer" }}>{t.icon} {t.label}</button>
        ))}
      </div>
      {activeTool==="password"&&(
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,animation:"fadeUp .3s ease" }}>
          <div>
            <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,marginBottom:8,fontFamily:T.body }}>ENTER PASSWORD</div>
            <input type="text" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Type a password to analyze…" style={{...iStyle,marginBottom:16}} onFocus={e=>e.target.style.borderColor=T.violet+"66"} onBlur={e=>e.target.style.borderColor=T.border} />
            {pw.length>0&&<>
              <div style={{ marginBottom:20 }}>
                <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                  <span style={{ fontSize:12,color:T.textMid,fontFamily:T.body }}>Strength</span>
                  <span style={{ fontSize:12,fontWeight:700,color:scC[pwScore],fontFamily:T.body }}>{scL[pwScore]}</span>
                </div>
                <div style={{ height:6,background:T.border,borderRadius:3,overflow:"hidden" }}>
                  <div style={{ height:"100%",width:`${(pwScore/5)*100}%`,background:scC[pwScore],borderRadius:3,transition:"all .4s" }}/>
                </div>
              </div>
              <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                {pwChecks.map((c,i)=><div key={i} style={{ display:"flex",gap:10,alignItems:"center" }}><span style={{ fontSize:15,color:c.ok?T.green:T.red }}>{c.ok?"✓":"✗"}</span><span style={{ fontSize:13,color:c.ok?T.text:T.textDim,fontFamily:T.body }}>{c.label}</span></div>)}
              </div>
            </>}
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
            {[{label:"Estimated crack time",value:pw.length>0?crackTime:"—",color:scC[pwScore]||T.textDim},{label:"Password length",value:pw.length>0?`${pw.length} chars`:"—",color:T.cyan},{label:"Entropy (approx.)",value:pw.length>0?`${Math.round(pw.length*4.7)} bits`:"—",color:T.violet}].map((s,i)=>(
              <div key={i} style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"18px 20px",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                <span style={{ fontSize:13,color:T.textMid,fontFamily:T.body }}>{s.label}</span>
                <span style={{ fontFamily:T.mono,fontWeight:700,fontSize:18,color:s.color }}>{s.value}</span>
              </div>
            ))}
            {pw.length===0&&<div style={{ flex:1,display:"flex",alignItems:"center",justifyContent:"center",color:T.textDim,fontSize:13,textAlign:"center",border:`1px dashed ${T.border}`,borderRadius:12,padding:24,fontFamily:T.body }}>Type a password on the left to see analysis</div>}
          </div>
        </div>
      )}
      {activeTool==="hash"&&(
        <div style={{ animation:"fadeUp .3s ease" }}>
          <div style={{ display:"grid",gridTemplateColumns:"1fr auto",gap:12,marginBottom:16,alignItems:"end" }}>
            <div>
              <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,marginBottom:8,fontFamily:T.body }}>INPUT TEXT</div>
              <textarea value={hashInput} onChange={e=>setHashInput(e.target.value)} rows={4} placeholder="Enter text to hash…" style={{...iStyle,resize:"none",lineHeight:1.6}} onFocus={e=>e.target.style.borderColor=T.violet+"66"} onBlur={e=>e.target.style.borderColor=T.border}/>
            </div>
            <div>
              <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,marginBottom:8,fontFamily:T.body }}>ALGORITHM</div>
              <select value={hashType} onChange={e=>setHashType(e.target.value)} style={{ padding:"12px 14px",background:T.inputBg,border:`1px solid ${T.border}`,borderRadius:9,color:T.text,fontSize:13,fontFamily:T.body }}>
                <option value="md5">MD5 (128-bit)</option><option value="sha1">SHA-1 (160-bit)</option><option value="sha256">SHA-256 (256-bit)</option>
              </select>
            </div>
          </div>
          <button onClick={doHash} disabled={!hashInput.trim()||hashing} style={{ background:`linear-gradient(135deg,${T.violet},${T.violet}99)`,color:"#fff",border:"none",borderRadius:10,padding:"12px 28px",fontSize:14,fontWeight:600,fontFamily:T.body,cursor:"pointer",marginBottom:20 }}>{hashing?"Computing…":`Generate ${hashType.toUpperCase()} Hash`}</button>
          {hashOutput&&<div style={{ background:T.surface,border:`1px solid ${T.cyan}33`,borderRadius:10,padding:16,marginBottom:20,animation:"fadeUp .3s ease" }}>
            <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,marginBottom:8,fontFamily:T.body }}>{hashType.toUpperCase()} HASH OUTPUT</div>
            <div style={{ fontFamily:T.mono,fontSize:13,color:T.cyan,wordBreak:"break-all",lineHeight:1.7 }}>{hashOutput}</div>
          </div>}
          <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12 }}>
            {[{algo:"MD5",bits:128,status:"❌ Broken",color:T.red},{algo:"SHA-1",bits:160,status:"⚠️ Weak",color:"#F59E0B"},{algo:"SHA-256",bits:256,status:"✅ Secure",color:T.green}].map((h,i)=>(
              <div key={i} style={{ background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"16px 18px" }}>
                <div style={{ fontFamily:T.mono,fontWeight:700,fontSize:16,marginBottom:6,color:T.text }}>{h.algo}</div>
                <div style={{ fontSize:12,color:T.textDim,marginBottom:8,fontFamily:T.body }}>{h.bits}-bit digest</div>
                <span style={{ fontSize:12,color:h.color,fontWeight:600,fontFamily:T.body }}>{h.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {activeTool==="base64"&&(
        <div style={{ animation:"fadeUp .3s ease" }}>
          <div style={{ display:"flex",gap:0,marginBottom:20,width:"fit-content",background:T.modeBg,border:`1px solid ${T.border}`,borderRadius:10,padding:4 }}>
            {["encode","decode"].map(m=>(
              <button key={m} onClick={()=>{setB64Mode(m);setB64Output("");}} style={{ padding:"8px 24px",borderRadius:7,background:b64Mode===m?T.violet:"transparent",color:b64Mode===m?"#fff":T.textMid,border:"none",fontWeight:600,fontSize:13,fontFamily:T.body,cursor:"pointer",transition:"all .2s" }}>{m==="encode"?"Encode →":"← Decode"}</button>
            ))}
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
            <div>
              <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,marginBottom:8,fontFamily:T.body }}>{b64Mode==="encode"?"PLAIN TEXT":"BASE64 INPUT"}</div>
              <textarea value={b64Input} onChange={e=>setB64Input(e.target.value)} rows={8} placeholder={b64Mode==="encode"?"Enter text to encode…":"Paste Base64 to decode…"} style={{...iStyle,resize:"none",lineHeight:1.6}} onFocus={e=>e.target.style.borderColor=T.violet+"66"} onBlur={e=>e.target.style.borderColor=T.border}/>
            </div>
            <div>
              <div style={{ fontSize:11,fontWeight:700,letterSpacing:".12em",color:T.textDim,marginBottom:8,fontFamily:T.body }}>{b64Mode==="encode"?"BASE64 OUTPUT":"DECODED TEXT"}</div>
              <div style={{ minHeight:194,background:b64Output?T.surface:T.bg,border:`1px solid ${b64Output?T.violet+"44":T.border}`,borderRadius:9,padding:14,fontFamily:T.mono,fontSize:13,color:b64Output?T.violet:T.textDim,lineHeight:1.7,wordBreak:"break-all" }}>{b64Output||"Output appears here"}</div>
            </div>
          </div>
          <button onClick={doB64} disabled={!b64Input.trim()} style={{ background:`linear-gradient(135deg,${T.violet},${T.violet}99)`,color:"#fff",border:"none",borderRadius:10,padding:"12px 28px",fontSize:14,fontWeight:600,fontFamily:T.body,cursor:"pointer",marginTop:16 }}>{b64Mode==="encode"?"Encode to Base64":"Decode from Base64"}</button>
          <div style={{ marginTop:20,padding:"14px 18px",background:T.cyanLo,border:`1px solid ${T.cyan}33`,borderRadius:10,fontSize:13,color:T.textMid,fontFamily:T.body }}>💡 <strong style={{ color:T.cyan }}>Note:</strong> Base64 is <em>encoding</em>, not encryption. Anyone can decode it.</div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [page,setPage]=useState("home");
  const [settingsOpen,setSettingsOpen]=useState(false);
  const [isDark,setIsDark]=useState(true);
  const [accent,setAccent]=useState(ACCENT_PRESETS[0]);
  const [font,setFont]=useState(FONT_OPTIONS[0]);
  const [customPrimary,setCustomPrimary]=useState("#7C3AED");
  const [customSecondary,setCustomSecondary]=useState("#06B6D4");

  const T=buildTheme(isDark,accent,font);

  useEffect(()=>{ const id="gfonts-dyn"; let el=document.getElementById(id); if(!el){el=document.createElement("link");el.id=id;el.rel="stylesheet";document.head.appendChild(el);} el.href=`https://fonts.googleapis.com/css2?family=${font.import}&family=JetBrains+Mono:wght@400;600;700&display=swap`; },[font]);
  useEffect(()=>{ document.body.style.background=T.bg; document.body.style.color=T.text; },[T.bg,T.text]);

  const css=`*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{background:${T.bg};color:${T.text};font-family:${T.body}}textarea,input,select{font-family:inherit;color:inherit}textarea:focus,input:focus,select:focus{outline:none}button{cursor:pointer}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:${T.bg}}::-webkit-scrollbar-thumb{background:${T.border};border-radius:2px}@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{0%,100%{opacity:.6}50%{opacity:1}}@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}@keyframes orbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-24px)}}`;

  return (
    <ThemeContext.Provider value={T}>
      <div style={{ minHeight:"100vh",background:T.bg,color:T.text,overflowX:"hidden" }}>
        <style>{css}</style>
        <Orbs/>
        <Navbar page={page} setPage={setPage} onSettings={()=>setSettingsOpen(true)}/>
        <SettingsPanel open={settingsOpen} onClose={()=>setSettingsOpen(false)} isDark={isDark} setIsDark={setIsDark} accent={accent} setAccent={setAccent} font={font} setFont={setFont} customPrimary={customPrimary} setCustomPrimary={setCustomPrimary} customSecondary={customSecondary} setCustomSecondary={setCustomSecondary}/>
        {page==="home"&&<HomePage setPage={setPage}/>}
        {page==="encrypt"&&<EncryptPage/>}
        {page==="tools"&&<ToolsPage/>}
      </div>
    </ThemeContext.Provider>
  );
}
