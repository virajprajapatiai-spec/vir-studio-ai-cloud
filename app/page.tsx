"use client";

import { useState } from "react";
import {
  Activity, AudioLines, Bot, CheckCheck, ChevronDown, Clapperboard,
  FileText, Film, Gauge, Image as ImageIcon, Instagram, LayoutDashboard,
  Menu, Search, Settings2, ShieldCheck, Sparkles, Users, Video, WandSparkles,
  X, Facebook, Clock3, CircleCheck, CircleDashed
} from "lucide-react";

const nav = [
  { label: "Dashboard", gu: "ડેશબોર્ડ", icon: LayoutDashboard },
  { label: "AI Team", gu: "AI ટીમ", icon: Bot },
  { label: "Create Reel", gu: "રીલ બનાવો", icon: Clapperboard },
  { label: "Research & Scripts", gu: "રિસર્ચ અને સ્ક્રિપ્ટ", icon: FileText },
  { label: "Voice Generation", gu: "વોઇસ બનાવો", icon: AudioLines },
  { label: "AI Visuals", gu: "AI વિઝ્યુઅલ્સ", icon: ImageIcon },
  { label: "Editing Plan", gu: "એડિટિંગ પ્લાન", icon: Film },
  { label: "Approval Center", gu: "મંજૂરી કેન્દ્ર", icon: ShieldCheck },
  { label: "Social Publishing", gu: "સોશિયલ પોસ્ટિંગ", icon: Instagram },
  { label: "Settings & API", gu: "સેટિંગ્સ અને API", icon: Settings2 },
];

const agents = [
  { name: "Research Agent", desc: "Topics, trends & references શોધે છે", icon: Search, state: "Ready" },
  { name: "Script Agent", desc: "Hook, script અને caption બનાવે છે", icon: FileText, state: "Ready" },
  { name: "Voice Agent", desc: "Voiceover માટે તૈયારી કરે છે", icon: AudioLines, state: "Planned" },
  { name: "Visual Agent", desc: "AI visuals અને scene ideas બનાવે છે", icon: WandSparkles, state: "Planned" },
];

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("Gujarati + Hinglish");

  const current = nav.find((item) => item.label === active) ?? nav[0];

  return (
    <main className="shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={21} /></div>
          <div><strong>VIR STUDIO</strong><span>AI CLOUD</span></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={19}/></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          {nav.map((item) => {
            const Icon = item.icon;
            return <button key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} onClick={() => { setActive(item.label); setMobileOpen(false); }}>
              <Icon size={18}/><span>{item.label}</span>{item.label === "Approval Center" && <i className="nav-count">0</i>}
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="safe-card"><ShieldCheck size={18}/><div><b>તમારું કન્ટેન્ટ સુરક્ષિત</b><span>Approve કર્યા પછી જ publish થશે.</span></div></div>
          <div className="profile"><div className="avatar">VS</div><div><b>VIR STUDIO</b><span>Owner workspace</span></div><ChevronDown size={16}/></div>
        </div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}
      <section className="main-area">
        <header className="topbar">
          <div className="top-left"><button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu/></button><div className="crumb">Workspace <span>/</span> {current.label}</div></div>
          <div className="top-actions"><div className="status-pill"><i/> System ready</div><button className="icon-button" aria-label="Activity"><Activity size={18}/></button><div className="avatar small">VS</div></div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div><div className="eyebrow"><Sparkles size={14}/> YOUR AI CONTENT STUDIO</div><h1>{active === "Dashboard" ? "નમસ્તે, VIR STUDIO! 👋" : current.gu}</h1><p className="subhead">તમારી AI ટીમ હવે content creation માટે તૈયાર છે. Let’s create something amazing.</p></div>
            <div className="date-chip"><Clock3 size={15}/> Your workspace</div>
          </div>

          <section className="hero">
            <div className="hero-copy"><div className="hero-tag"><Sparkles size={13}/> AI-POWERED WORKFLOW</div><h2>તમારો વિચાર.<br/><em>અમારી AI ટીમ.</em></h2><p>Topic આપો અને AI તમારી માટે complete Reel Pack તૈયાર કરશે — research થી editing plan સુધી.</p><button className="primary-button" onClick={() => setActive("Create Reel")}> <WandSparkles size={17}/> Create your first Reel <span>→</span></button></div>
            <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><Video size={37}/></div><div className="float-card float-top"><Sparkles size={15}/> AI Script Ready</div><div className="float-card float-bottom"><CheckCheck size={15}/> Approval first</div></div>
          </section>

          <div className="section-heading"><div><h3>તમારું Workspace</h3><p>આજનું content overview · Your content at a glance</p></div><button className="text-button" onClick={() => setActive("AI Team")}>View AI Team <span>→</span></button></div>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-icon purple"><Clapperboard size={19}/></div><span>Reel Packs</span><strong>0</strong><small>હજુ કોઈ reel બનાવેલી નથી</small></div>
            <div className="stat-card"><div className="stat-icon blue"><Bot size={19}/></div><span>AI Agents</span><strong>4</strong><small>2 ready · 2 planned</small></div>
            <div className="stat-card"><div className="stat-icon amber"><ShieldCheck size={19}/></div><span>Pending Approval</span><strong>0</strong><small>તમારી મંજૂરીની રાહમાં</small></div>
            <div className="stat-card"><div className="stat-icon green"><Gauge size={19}/></div><span>Published</span><strong>0</strong><small>Posting હજુ off છે</small></div>
          </div>

          <div className="lower-grid">
            <section className="panel create-panel">
              <div className="panel-title"><div className="panel-icon"><Clapperboard size={18}/></div><div><h3>ચાલો, પહેલી Reel બનાવીએ!</h3><p>તમારો topic લખો · Enter your reel topic</p></div></div>
              <label htmlFor="topic">REEL TOPIC / વિષય</label>
              <textarea id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Example: Gujarati DJ night, Uttarayan vibes, business tips..."/>
              <div className="form-row"><div><label htmlFor="lang">CONTENT LANGUAGE</label><select id="lang" value={language} onChange={(e) => setLanguage(e.target.value)}><option>Gujarati + Hinglish</option><option>Gujarati</option><option>Hinglish</option><option>English</option></select></div><button className="primary-button generate" disabled={!topic.trim()} onClick={() => alert("Reel workflow setup is coming next. Your topic is saved only in this page for now.")}> <Sparkles size={16}/> Generate Reel Pack</button></div>
              <div className="hint"><ShieldCheck size={14}/> AI પહેલા draft બનાવશે. Posting પહેલાં તમારી approval જરૂરી રહેશે.</div>
            </section>

            <section className="panel agents-panel">
              <div className="panel-title"><div className="panel-icon"><Bot size={18}/></div><div><h3>તમારી AI Team</h3><p>Meet your creative assistants</p></div></div>
              <div className="agent-list">{agents.map((agent) => { const Icon = agent.icon; return <div className="agent-row" key={agent.name}><div className="agent-icon"><Icon size={17}/></div><div className="agent-info"><b>{agent.name}</b><span>{agent.desc}</span></div><span className={`agent-status ${agent.state === "Ready" ? "ready" : "planned"}`}><i/>{agent.state}</span></div>; })}</div>
              <button className="full-link" onClick={() => setActive("AI Team")}>Manage AI Team <span>→</span></button>
            </section>
          </div>

          <section className="approval-banner"><div className="approval-symbol"><ShieldCheck size={22}/></div><div><b>તમારી મંજૂરી વગર કોઈ પોસ્ટ નહીં થાય</b><p>Approval Center માં તમે દરેક Reel, caption અને creative review કરી શકશો. Auto-publishing હાલમાં disabled છે.</p></div><span className="approval-lock"><CircleCheck size={15}/> Approval ON</span></section>
          <footer><span>© 2026 VIR STUDIO AI CLOUD</span><span>Made for creators, with AI <Sparkles size={13}/></span></footer>
        </div>
      </section>
    </main>
  );
}
