import { useMemo, useState } from 'react';
import { Activity, ArrowUp, AudioLines, Bot, BrainCircuit, ChevronDown, CircleHelp, Code2, Compass, FileText, Globe2, Image, LayoutDashboard, Menu, Mic, MoreHorizontal, Plus, Search, Settings2, ShieldCheck, Sparkles, Video, WandSparkles, X } from 'lucide-react';

type ModuleItem = { name: string; description: string; icon: typeof Sparkles; tag: string };
const modules: ModuleItem[] = [
  { name:'AI Chat', description:'Ask, reason, write and brainstorm', icon:Bot, tag:'CORE' },
  { name:'Deep Research', description:'Explore topics with cited sources', icon:Globe2, tag:'RESEARCH' },
  { name:'Image Studio', description:'Create and refine visual concepts', icon:Image, tag:'CREATE' },
  { name:'Video Studio', description:'Plan and generate video content', icon:Video, tag:'CREATE' },
  { name:'Voice Studio', description:'Speech, transcription and audio tools', icon:AudioLines, tag:'AUDIO' },
  { name:'Code Assistant', description:'Build, explain and debug software', icon:Code2, tag:'DEVELOP' },
  { name:'Documents', description:'Read, summarize and draft files', icon:FileText, tag:'PRODUCTIVITY' },
  { name:'AI Agents', description:'Delegate multi-step workflows', icon:BrainCircuit, tag:'AUTOMATION' },
];
const nav = [{label:'Workspace',icon:LayoutDashboard},{label:'Discover',icon:Compass},{label:'Activity',icon:Activity}];
export default function App() {
  const [active,setActive] = useState('Workspace');
  const [prompt,setPrompt] = useState('');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [notice,setNotice] = useState('');
  const [filter,setFilter] = useState('');
  const filtered = useMemo(()=>modules.filter(m=>(m.name+' '+m.description+' '+m.tag).toLowerCase().includes(filter.toLowerCase())),[filter]);
  function submit(){ if(!prompt.trim()) return; setNotice('The interface is ready. Connect an AI provider in the backend phase to enable live responses.'); setPrompt(''); }
  return <div className="app-shell">
    <aside className={mobileOpen?'sidebar open':'sidebar'}>
      <div className="brand"><div className="brand-mark"><Sparkles size={20}/></div><div><strong>MOOL<span> AI</span></strong><small>INTELLIGENCE, UNIFIED</small></div><button className="icon-btn mobile-close" onClick={()=>setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
      <button className="new-chat" onClick={()=>{setActive('Workspace');setNotice('New workspace started.');setMobileOpen(false)}}><Plus size={17}/> New conversation <span>⌘ K</span></button>
      <div className="side-label">MENU</div>
      <nav>{nav.map(n=><button key={n.label} className={active===n.label?'nav-item selected':'nav-item'} onClick={()=>{setActive(n.label);setMobileOpen(false)}}><n.icon size={17}/>{n.label}</button>)}</nav>
      <div className="side-label tools-label">AI TOOLS</div>
      <nav>{modules.slice(0,6).map(m=><button key={m.name} className="nav-item" onClick={()=>{setActive(m.name);setMobileOpen(false)}}><m.icon size={17}/>{m.name}</button>)}</nav>
      <div className="sidebar-bottom"><div className="secure-note"><ShieldCheck size={16}/><div><b>Your workspace</b><small>Privacy-first by design</small></div></div><button className="nav-item"><Settings2 size={17}/> Settings</button><div className="profile"><div className="avatar">S</div><div><b>Subhash</b><small>Free workspace</small></div><MoreHorizontal size={18}/></div></div>
    </aside>
    {mobileOpen&&<button className="scrim" onClick={()=>setMobileOpen(false)} aria-label="Close navigation"/>}
    <main className="main">
      <header className="topbar"><button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button><div className="crumb">{active}<ChevronDown size={15}/></div><div className="top-actions"><div className="status"><i/> All systems workspace</div><button className="icon-btn" aria-label="Help"><CircleHelp size={18}/></button><button className="upgrade" onClick={()=>setNotice('Premium plans will be introduced after core features are implemented.')}>Explore Premium <Sparkles size={14}/></button></div></header>
      <section className="content">
        <div className="welcome"><div className="eyebrow"><span/> YOUR AI WORKSPACE</div><h1>Make room for <em>what’s next.</em></h1><p>One intelligent workspace for ideas, research, creation and getting things done.</p></div>
        <section className="prompt-card"><div className="prompt-top"><div className="model-pill"><div className="model-icon"><Sparkles size={14}/></div> MOOL Assistant <ChevronDown size={14}/></div><span className="private-label"><ShieldCheck size={13}/> Private workspace</span></div><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();submit()}}} placeholder="Ask anything, explore an idea, or start creating..." rows={3}/><div className="prompt-bottom"><div className="attach-actions"><button onClick={()=>setNotice('File upload will be enabled in the documents integration phase.')}><Plus size={16}/> Attach</button><button onClick={()=>setNotice('Web research will be connected in the research integration phase.')}><Globe2 size={15}/> Web</button><button onClick={()=>setNotice('Voice input will be enabled in the voice tools phase.')}><Mic size={15}/></button></div><button className="send-btn" onClick={submit} disabled={!prompt.trim()}><ArrowUp size={17}/></button></div></section>
        {notice&&<div className="notice" role="status">{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss"><X size={14}/></button></div>}
        <div className="section-heading"><div><div className="eyebrow">BUILT FOR YOUR FLOW</div><h2>Explore your workspace</h2></div><label className="search-box"><Search size={16}/><input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Find a tool..."/></label></div>
        <div className="module-grid">{filtered.map((m,i)=><button className="module-card" key={m.name} onClick={()=>{setActive(m.name);setNotice(m.name+' is in the product roadmap. Its live service will be connected in a later phase.')}}><div className="module-top"><div className="module-icon"><m.icon size={19}/></div><span>{m.tag}</span></div><h3>{m.name}</h3><p>{m.description}</p><div className="module-arrow">↗</div></button>)}</div>
        <div className="bottom-strip"><div className="strip-icon"><WandSparkles size={18}/></div><div><b>A workspace that grows with you</b><p>More powerful tools and connected workflows are being built in clear, testable phases.</p></div><span className="build-tag">FOUNDATION 01</span></div>
        <footer>MOOL AI <span>·</span> Built for thoughtful work <span className="footer-right">Early foundation preview</span></footer>
      </section>
    </main>
  </div>;
}