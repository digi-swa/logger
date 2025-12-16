import React, { useState, useEffect } from 'react';
import { Mic, Camera, Send, Clock, FolderOpen, ChevronDown, X, Loader2, CheckCircle, AlertCircle, Wrench, Lightbulb, ShoppingCart, HelpCircle, Timer, Mail, User, Users, FileText } from 'lucide-react';

const CATEGORIES = {
  cad_fix: { label: 'CAD Aanpassing', icon: Wrench, color: '#E63946', bg: '#E6394620' },
  improvement: { label: 'Verbetering', icon: Lightbulb, color: '#F4A261', bg: '#F4A26120' },
  order: { label: 'Bestelling', icon: ShoppingCart, color: '#2A9D8F', bg: '#2A9D8F20' },
  supplier_question: { label: 'Vraag Leverancier', icon: HelpCircle, color: '#457B9D', bg: '#457B9D20' },
  time_log: { label: 'Tijdregistratie', icon: Timer, color: '#6D597A', bg: '#6D597A20' },
};

const SUBTASKS = ['Assemblage frame', 'Douchebakken houtwerk', 'PU douche', 'Wanden houtwerk', 'Technieken afvoeren', 'Technieken leidingen', 'Beplating'];

export default function App() {
  const [currentUser, setCurrentUser] = useState('Bas');
  const [activeSubtask, setActiveSubtask] = useState(null);
  const [showProject, setShowProject] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedPriority, setSelectedPriority] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [logs, setLogs] = useState([
    { id: '1', subtask: 'Assemblage frame', text: 'Gat voor kabelgoot 2mm te klein - moet 12mm worden', category: 'cad_fix', priority: 'high', time: new Date(), assignee: 'Bas' },
    { id: '2', subtask: 'Assemblage frame', text: 'M4 inbusbouten bijna op - 50 stuks bestellen', category: 'order', priority: 'medium', time: new Date(), assignee: 'Bas' },
    { id: '3', subtask: 'Technieken afvoeren', text: 'Lekkage bij aansluiting afvoer checken', category: 'cad_fix', priority: 'high', time: new Date(), assignee: 'Stef' },
    { id: '4', subtask: 'PU douche', text: 'Navragen levertijd PU coating bij leverancier', category: 'supplier_question', priority: 'medium', time: new Date(), assignee: 'Stef' },
    { id: '5', subtask: 'Beplating', text: 'Idee: snapfit clips voor deksel in v3', category: 'improvement', priority: 'low', time: new Date(), assignee: 'Bas' },
  ]);

  useEffect(() => {
    let i; if (timerRunning) i = setInterval(() => setTimerSeconds(s => s + 1), 1000);
    return () => clearInterval(i);
  }, [timerRunning]);

  const formatTime = s => `${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor((s%3600)/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

  const handleSubmit = async () => {
    if (!textInput.trim()) return;
    setIsProcessing(true);
    await new Promise(r => setTimeout(r, 500));
    const t = textInput.toLowerCase();
    let cat = selectedCategory;
    if (!cat) {
      if (t.includes('fout') || t.includes('te klein') || t.includes('aanpassen')) cat = 'cad_fix';
      else if (t.includes('idee') || t.includes('verbeteren')) cat = 'improvement';
      else if (t.includes('bestellen') || t.includes('op')) cat = 'order';
      else if (t.includes('vraag') || t.includes('leverancier')) cat = 'supplier_question';
      else cat = 'time_log';
    }
    setLogs([{ id: Date.now().toString(), subtask: activeSubtask || 'Algemeen', text: textInput, category: cat, priority: selectedPriority || 'medium', time: new Date(), assignee: currentUser }, ...logs]);
    setTextInput(''); setSelectedCategory(null); setSelectedPriority(null); setIsProcessing(false);
  };

  const urgent = logs.filter(l => l.priority === 'high');
  const myTasks = logs.filter(l => l.assignee === currentUser);
  const otherTasks = logs.filter(l => l.assignee !== currentUser);

  return (
    <div style={{minHeight:'100vh',background:'#0a0a0f',color:'#F5F5F5',fontFamily:'system-ui,-apple-system,sans-serif',padding:16,paddingBottom:100}}>
      
      {/* Header */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16,paddingBottom:16,borderBottom:'1px solid #222'}}>
        <div style={{display:'flex',alignItems:'center',gap:10,fontWeight:700,fontSize:18}}>
          <div style={{width:36,height:36,background:'linear-gradient(135deg,#E63946,#F4A261)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center'}}>⚡</div>
          ProtoLog
        </div>
        <div style={{display:'flex',gap:8}}>
          <button onClick={() => setShowReport(true)} style={{display:'flex',alignItems:'center',gap:6,padding:'10px 14px',background:'linear-gradient(135deg,#457B9D,#1D3557)',border:'none',borderRadius:10,color:'white',fontSize:13,fontWeight:600}}>
            <FileText size={16}/> Rapport
          </button>
          <div onClick={() => setTimerRunning(!timerRunning)} style={{padding:'8px 12px',background:'#1a1a2e',borderRadius:10,border:`1px solid ${timerRunning?'#2A9D8F':'#333'}`,color:timerRunning?'#2A9D8F':'#666',fontFamily:'monospace',fontSize:16,display:'flex',alignItems:'center',gap:6}}>
            <Timer size={16}/> {formatTime(timerSeconds)}
          </div>
        </div>
      </div>

      {/* User */}
      <div onClick={() => setCurrentUser(currentUser === 'Bas' ? 'Stef' : 'Bas')} style={{display:'flex',alignItems:'center',gap:8,padding:'10px 14px',background:'#1a1a2e',borderRadius:10,marginBottom:12,border:'1px solid #222'}}>
        <User size={16}/> <span style={{color:'#888'}}>Ingelogd als:</span> <strong>{currentUser}</strong> <ChevronDown size={16} style={{marginLeft:'auto'}}/>
      </div>

      {/* Project */}
      <div style={{background:'#1a1a2e',borderRadius:14,padding:16,marginBottom:16,border:'1px solid #222'}}>
        <div onClick={() => setShowProject(!showProject)} style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{display:'flex',alignItems:'center',gap:10}}><FolderOpen size={18}/> <strong>Swimwise Airclad v2.0</strong></div>
          <ChevronDown size={20} style={{transform:showProject?'rotate(180deg)':'none',transition:'0.2s'}}/>
        </div>
        {activeSubtask && <div style={{fontSize:13,color:'#888',marginTop:6}}>→ {activeSubtask}</div>}
        {showProject && (
          <div style={{marginTop:12,paddingTop:12,borderTop:'1px solid #333'}}>
            {SUBTASKS.map(s => (
              <div key={s} onClick={() => {setActiveSubtask(s);setShowProject(false);}} style={{padding:'10px 12px',borderRadius:8,marginBottom:4,background:activeSubtask===s?'#ffffff10':'transparent',color:activeSubtask===s?'#fff':'#aaa'}}>{s}</div>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{background:'#1a1a2e',borderRadius:16,padding:16,marginBottom:16,border:'1px solid #222'}}>
        <textarea value={textInput} onChange={e => setTextInput(e.target.value)} placeholder="Beschrijf probleem, idee, of wat je hebt gedaan..." style={{width:'100%',minHeight:80,background:'#0d0d12',border:'1px solid #333',borderRadius:12,padding:14,color:'#fff',fontSize:15,resize:'none',outline:'none'}}/>
        
        {/* Categories */}
        <div style={{display:'flex',flexWrap:'wrap',gap:8,marginTop:14}}>
          <button onClick={() => setSelectedCategory(null)} style={{padding:'8px 12px',borderRadius:20,border:`1px solid ${!selectedCategory?'#2A9D8F':'#333'}`,background:!selectedCategory?'#2A9D8F20':'transparent',color:!selectedCategory?'#2A9D8F':'#888',fontSize:12}}>
            <CheckCircle size={14} style={{marginRight:4}}/> Auto AI
          </button>
          {Object.entries(CATEGORIES).map(([k,v]) => (
            <button key={k} onClick={() => setSelectedCategory(k)} style={{padding:'8px 12px',borderRadius:20,border:`1px solid ${selectedCategory===k?v.color:'#333'}`,background:selectedCategory===k?v.bg:'transparent',color:selectedCategory===k?v.color:'#888',fontSize:12,display:'flex',alignItems:'center',gap:4}}>
              <v.icon size={14}/> {v.label}
            </button>
          ))}
        </div>

        {/* Priority */}
        <div style={{display:'flex',gap:8,marginTop:12}}>
          {[['high','🔴 Hoog','#E63946'],['medium','🟡 Midden','#F4A261'],['low','🟢 Laag','#2A9D8F']].map(([p,l,c]) => (
            <button key={p} onClick={() => setSelectedPriority(p)} style={{padding:'8px 14px',borderRadius:20,border:`1px solid ${selectedPriority===p?c:'#333'}`,background:selectedPriority===p?c+'20':'transparent',color:selectedPriority===p?c:'#888',fontSize:12}}>{l}</button>
          ))}
        </div>

        <button onClick={handleSubmit} disabled={!textInput.trim()||isProcessing} style={{width:'100%',marginTop:16,padding:16,borderRadius:12,border:'none',background:'linear-gradient(135deg,#E63946,#F4A261)',color:'white',fontSize:16,fontWeight:600,opacity:!textInput.trim()||isProcessing?0.5:1,display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
          {isProcessing ? <Loader2 size={20}/> : <Send size={20}/>} {isProcessing ? 'Verwerken...' : 'Log toevoegen'}
        </button>
      </div>

      {/* Logs */}
      <h3 style={{fontSize:12,color:'#666',marginBottom:12,textTransform:'uppercase',letterSpacing:1}}>Recente logs</h3>
      {logs.slice(0,8).map(log => {
        const cat = CATEGORIES[log.category];
        return (
          <div key={log.id} style={{background:'#1a1a2e',borderRadius:12,padding:14,marginBottom:10,border:'1px solid #222'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
              <span style={{padding:'4px 10px',borderRadius:6,fontSize:11,fontWeight:600,background:cat.bg,color:cat.color,display:'flex',alignItems:'center',gap:4}}><cat.icon size={12}/> {cat.label}</span>
              <span style={{fontSize:11,color:'#666'}}>{log.time.toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'})}</span>
            </div>
            <p style={{fontSize:14,color:'#ccc',margin:0}}>{log.text}</p>
            <div style={{display:'flex',gap:10,marginTop:8,fontSize:11,color:'#666'}}>
              <span>📍 {log.subtask}</span>
              <span>👤 {log.assignee}</span>
              <span>{log.priority==='high'?'🔴':log.priority==='medium'?'🟡':'🟢'}</span>
            </div>
          </div>
        );
      })}

      {/* Report Modal */}
      {showReport && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.9)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000,padding:16}}>
          <div style={{background:'#1a1a2e',borderRadius:20,width:'100%',maxWidth:400,maxHeight:'85vh',overflow:'auto'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:20,borderBottom:'1px solid #333',position:'sticky',top:0,background:'#1a1a2e'}}>
              <h2 style={{margin:0,fontSize:18,display:'flex',alignItems:'center',gap:8}}><Mail size={20}/> Dagrapport</h2>
              <button onClick={() => setShowReport(false)} style={{background:'none',border:'none',color:'#888',padding:4}}><X size={20}/></button>
            </div>
            <div style={{padding:20}}>
              <div style={{display:'flex',gap:12,marginBottom:20}}>
                <div style={{flex:1,textAlign:'center',padding:16,borderRadius:12,background:'#E6394620'}}><div style={{fontSize:32,fontWeight:700,color:'#E63946'}}>{urgent.length}</div><div style={{fontSize:11,color:'#888'}}>DRINGEND</div></div>
                <div style={{flex:1,textAlign:'center',padding:16,borderRadius:12,background:'#457B9D20'}}><div style={{fontSize:32,fontWeight:700,color:'#457B9D'}}>{logs.length}</div><div style={{fontSize:11,color:'#888'}}>TOTAAL</div></div>
              </div>
              
              {urgent.length > 0 && (
                <div style={{background:'#E6394615',borderLeft:'4px solid #E63946',padding:16,borderRadius:'0 12px 12px 0',marginBottom:20}}>
                  <h3 style={{margin:'0 0 12px',fontSize:14,color:'#E63946',display:'flex',alignItems:'center',gap:6}}><AlertCircle size={16}/> DRINGEND</h3>
                  {urgent.map(t => <div key={t.id} style={{background:'#0a0a0f',padding:12,borderRadius:8,marginBottom:8}}><div style={{fontWeight:500}}>{t.text}</div><div style={{fontSize:12,color:'#666',marginTop:4}}>{t.assignee}</div></div>)}
                </div>
              )}

              <h3 style={{fontSize:14,marginBottom:12,display:'flex',alignItems:'center',gap:6}}><User size={16}/> Jouw Taken ({myTasks.length})</h3>
              {myTasks.map(t => <div key={t.id} style={{background:'#0a0a0f',padding:12,borderRadius:8,marginBottom:8,borderLeft:`3px solid ${t.priority==='high'?'#E63946':t.priority==='medium'?'#F4A261':'#2A9D8F'}`}}><div>{t.text}</div><div style={{fontSize:12,color:'#666',marginTop:4}}>{CATEGORIES[t.category].label}</div></div>)}

              <h3 style={{fontSize:14,margin:'20px 0 12px',display:'flex',alignItems:'center',gap:6}}><Users size={16}/> Stef ({otherTasks.length})</h3>
              {otherTasks.map(t => <div key={t.id} style={{background:'#0a0a0f',padding:12,borderRadius:8,marginBottom:8,borderLeft:'3px solid #666'}}><div>{t.text}</div><div style={{fontSize:12,color:'#666',marginTop:4}}>{CATEGORIES[t.category].label}</div></div>)}

              <button onClick={() => {alert('Email verzonden! 📧');setShowReport(false);}} style={{width:'100%',marginTop:20,padding:14,background:'linear-gradient(135deg,#457B9D,#1D3557)',border:'none',borderRadius:12,color:'white',fontSize:15,fontWeight:600,display:'flex',alignItems:'center',justifyContent:'center',gap:8}}><Send size={18}/> Verstuur als Email</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
