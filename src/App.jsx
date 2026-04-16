import { useState, useEffect } from "react";

const CHIP_COLORS = [
  { value: 1,    color: "#FFFFFF", border: "#BDBDBD", text: "#333",    label: "1",   shadow: "rgba(255,255,255,0.4)" },
  { value: 5,    color: "#E53935", border: "#B71C1C", text: "#fff",    label: "5",   shadow: "rgba(229,57,53,0.5)" },
  { value: 10,   color: "#1E88E5", border: "#0D47A1", text: "#fff",    label: "10",  shadow: "rgba(30,136,229,0.5)" },
  { value: 25,   color: "#43A047", border: "#1B5E20", text: "#fff",    label: "25",  shadow: "rgba(67,160,71,0.5)" },
  { value: 50,   color: "#FB8C00", border: "#E65100", text: "#fff",    label: "50",  shadow: "rgba(251,140,0,0.5)" },
  { value: 100,  color: "#212121", border: "#000",    text: "#FFD700", label: "100", shadow: "rgba(0,0,0,0.6)" },
  { value: 500,  color: "#8E24AA", border: "#4A148C", text: "#fff",    label: "500", shadow: "rgba(142,36,170,0.5)" },
  { value: 1000, color: "#FFD700", border: "#FF8F00", text: "#333",    label: "1K",  shadow: "rgba(255,215,0,0.6)" },
];

const EMPTY = () => ({ 1:0, 5:0, 10:0, 25:0, 50:0, 100:0, 500:0, 1000:0 });
const totalOf = s => Object.entries(s).reduce((a,[v,c])=>a+Number(v)*c,0);
const addS = (a,b) => { const r={...a}; Object.entries(b).forEach(([v,c])=>{r[v]=(r[v]||0)+c;}); return r; };
const subS = (a,b) => { const r={...a}; Object.entries(b).forEach(([v,c])=>{r[v]=(r[v]||0)-c;}); return r; };

function Chip({ chip, size=52, onClick, pulse }) {
  return (
    <div onClick={onClick} style={{
      position:"relative", width:size, height:size,
      cursor:onClick?"pointer":"default",
      transition:"transform 0.15s",
      transform:pulse?"scale(1.2) translateY(-4px)":"scale(1)",
      userSelect:"none", flexShrink:0,
    }}>
      <div style={{ position:"absolute", inset:0, borderRadius:"50%", background:chip.border,
        boxShadow:`0 4px 14px ${chip.shadow}, 0 2px 4px rgba(0,0,0,0.5)` }}/>
      <div style={{ position:"absolute", inset:3, borderRadius:"50%", background:chip.color,
        display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ position:"absolute", inset:4, borderRadius:"50%",
          border:`2.5px dashed ${chip.border}`, opacity:0.65 }}/>
        <span style={{
          fontFamily:"'Bebas Neue', sans-serif", fontSize:size*0.27,
          color:chip.text, fontWeight:700, letterSpacing:1,
          position:"relative", zIndex:1, textShadow:"0 1px 3px rgba(0,0,0,0.3)",
        }}>{chip.label}</span>
      </div>
      <div style={{
        position:"absolute", top:"12%", left:"18%", width:"35%", height:"22%",
        borderRadius:"50%", background:"rgba(255,255,255,0.22)", transform:"rotate(-30deg)",
        pointerEvents:"none",
      }}/>
    </div>
  );
}

function ChipPicker({ available, selected, onChange }) {
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8 }}>
        {CHIP_COLORS.map(chip=>{
          const avail = available ? (available[chip.value]??0) : 999;
          const sel = selected[chip.value]??0;
          return (
            <div key={chip.value} style={{
              display:"flex", flexDirection:"column", alignItems:"center", gap:4,
              opacity: avail===0 ? 0.3 : 1,
            }}>
              <Chip chip={chip} size={36} onClick={avail>0?()=>onChange(chip.value,1):undefined}/>
              <div style={{ display:"flex", alignItems:"center", gap:3 }}>
                <button onClick={()=>onChange(chip.value,-1)} disabled={sel===0}
                  style={{ ...microBtn, opacity:sel===0?0.3:1 }}>−</button>
                <span style={{ color:sel>0?"#FFD700":"#555", fontFamily:"monospace", fontSize:12, minWidth:18, textAlign:"center" }}>
                  {sel}
                </span>
                <button onClick={()=>onChange(chip.value,1)} disabled={avail===0||sel>=avail}
                  style={{ ...microBtn, opacity:(avail===0||sel>=avail)?0.3:1 }}>+</button>
              </div>
              {available && <span style={{ color:"#444", fontSize:9, fontFamily:"monospace" }}>{avail}</span>}
            </div>
          );
        })}
      </div>
      <div style={{ color:"#FFD700", fontFamily:"monospace", fontSize:14, marginTop:10, textAlign:"right" }}>
        Totale: <strong>{totalOf(selected).toLocaleString()}</strong>
      </div>
    </div>
  );
}

function PotDisplay({ stacks }) {
  const total = totalOf(stacks);
  const chips = CHIP_COLORS.filter(c=>stacks[c.value]>0);
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
      {chips.length===0 ? (
        <div style={{ color:"rgba(255,255,255,0.18)", fontSize:14, fontStyle:"italic", padding:"8px 0", letterSpacing:2, fontFamily:"monospace" }}>
          — piatto vuoto —
        </div>
      ) : (
        <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center" }}>
          {chips.map(chip=>(
            <div key={chip.value} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
              <Chip chip={chip} size={44}/>
              <span style={{ color:"#aaa", fontSize:10, fontFamily:"monospace" }}>×{stacks[chip.value]}</span>
            </div>
          ))}
        </div>
      )}
      {total>0 && (
        <div style={{
          fontFamily:"'Bebas Neue', sans-serif", fontSize:26,
          color:"#FFD700", letterSpacing:4,
          textShadow:"0 0 20px rgba(255,215,0,0.4)",
        }}>💰 {total.toLocaleString()} FICHES</div>
      )}
    </div>
  );
}

function Section({ title, children, gold }) {
  return (
    <div style={{
      background: gold?"rgba(255,215,0,0.04)":"rgba(255,255,255,0.025)",
      border: gold?"1.5px solid rgba(255,215,0,0.2)":"1.5px solid rgba(255,255,255,0.07)",
      borderRadius:16, padding:"16px 18px", marginBottom:14,
    }}>
      <div style={{
        fontFamily:"'Bebas Neue', sans-serif", fontSize:12,
        letterSpacing:3, color:gold?"rgba(255,215,0,0.7)":"#555",
        marginBottom:12,
      }}>{title}</div>
      {children}
    </div>
  );
}

function Modal({ children, onClose }) {
  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,0.9)",
      display:"flex", alignItems:"center", justifyContent:"center",
      zIndex:200, backdropFilter:"blur(6px)",
    }} onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div style={{
        background:"linear-gradient(160deg,#1c1710 0%,#0d0b08 100%)",
        border:"2px solid rgba(255,215,0,0.2)", borderRadius:20,
        padding:"26px 22px", maxWidth:440, width:"92%",
        maxHeight:"88vh", overflowY:"auto",
        boxShadow:"0 0 80px rgba(0,0,0,0.8), 0 0 30px rgba(255,215,0,0.07)",
      }}>
        {children}
      </div>
    </div>
  );
}

function ModalTitle({ children }) {
  return <div style={{
    fontFamily:"'Bebas Neue', sans-serif", fontSize:22,
    color:"#FFD700", letterSpacing:4, marginBottom:18,
  }}>{children}</div>;
}

// ── Setup ─────────────────────────────────────────────────────────────────────
function SetupScreen({ onCreate }) {
  const [players, setPlayers] = useState(["","",""]);
  const [dist, setDist] = useState("standard");
  const presets = {
    standard: {1:5,5:5,10:4,25:4,50:2,100:2,500:0,1000:0},
    deep:     {1:0,5:5,10:5,25:5,50:4,100:4,500:1,1000:1},
    tourney:  {1:0,5:10,10:6,25:4,50:2,100:0,500:0,1000:0},
    custom:   {1:0,5:0,10:0,25:0,50:0,100:0,500:0,1000:0},
  };
  const [custom, setCustom] = useState({...presets.standard});
  const cur = dist==="custom" ? custom : presets[dist];
  const total = totalOf(cur);
  const valid = players.filter(p=>p.trim());

  return (
    <div style={{ maxWidth:540, margin:"0 auto" }}>
      <div style={{ textAlign:"center", marginBottom:40 }}>
        <div style={{
          fontFamily:"'Bebas Neue', sans-serif", fontSize:56, letterSpacing:10,
          background:"linear-gradient(135deg,#FFD700,#FF8F00)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
        }}>POKER FICHES</div>
        <div style={{ color:"#444", fontSize:11, letterSpacing:5, fontFamily:"monospace" }}>
          GESTIONE FICHES VIRTUALI
        </div>
      </div>

      <Section title="👥 GIOCATORI">
        {players.map((p,i)=>(
          <div key={i} style={{ display:"flex", gap:8, marginBottom:8 }}>
            <input value={p} placeholder={`Giocatore ${i+1}`}
              onChange={e=>{ const n=[...players]; n[i]=e.target.value; setPlayers(n); }}
              style={inputStyle}/>
            {players.length>2 && (
              <button onClick={()=>setPlayers(players.filter((_,j)=>j!==i))}
                style={{ ...btnDanger, padding:"6px 12px" }}>✕</button>
            )}
          </div>
        ))}
        <button onClick={()=>setPlayers([...players,""])} style={btnSecondary}>+ Aggiungi</button>
      </Section>

      <Section title="🎰 DISTRIBUZIONE INIZIALE">
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:14 }}>
          {["standard","deep","tourney","custom"].map(d=>(
            <button key={d} onClick={()=>{ setDist(d); if(d!=="custom") setCustom({...presets[d]}); }} style={{
              ...btnSecondary, fontSize:12,
              background:dist===d?"rgba(255,215,0,0.1)":"rgba(255,255,255,0.04)",
              border:dist===d?"1.5px solid #FFD700":"1.5px solid rgba(255,255,255,0.09)",
              color:dist===d?"#FFD700":"#777",
            }}>{d.charAt(0).toUpperCase()+d.slice(1)}</button>
          ))}
        </div>
        {dist==="custom" && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:12 }}>
            {CHIP_COLORS.map(chip=>(
              <div key={chip.value} style={{
                display:"flex", alignItems:"center", gap:8,
                background:"rgba(255,255,255,0.04)", borderRadius:8, padding:"6px 10px",
              }}>
                <Chip chip={chip} size={30}/>
                <input type="number" min={0} max={50} value={custom[chip.value]}
                  onChange={e=>setCustom({...custom,[chip.value]:Math.max(0,+e.target.value)})}
                  style={{ ...inputStyle, width:60, padding:"4px 8px", fontSize:13 }}/>
              </div>
            ))}
          </div>
        )}
        <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:8 }}>
          {CHIP_COLORS.filter(c=>cur[c.value]>0).map(chip=>(
            <div key={chip.value} style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:2 }}>
              <Chip chip={chip} size={32}/>
              <span style={{ color:"#666", fontSize:9 }}>×{cur[chip.value]}</span>
            </div>
          ))}
        </div>
        <div style={{ color:"#FFD700", fontFamily:"monospace", fontSize:13 }}>
          Per giocatore: <strong>{total.toLocaleString()}</strong> fiches
        </div>
      </Section>

      <button onClick={()=>{
        if(valid.length<2) return alert("Servono almeno 2 giocatori!");
        if(total===0) return alert("Seleziona almeno una fiches!");
        onCreate(valid, cur);
      }} style={{ ...btnPrimary, width:"100%", padding:16, fontSize:20, letterSpacing:6 }}>
        🃏 INIZIA
      </button>
    </div>
  );
}

// ── Game ──────────────────────────────────────────────────────────────────────
function GameScreen({ players:init, distribution, onReset }) {
  const [players, setPlayers] = useState(()=>init.map((name,i)=>({id:i,name,stacks:{...distribution}})));
  const [pot, setPot]   = useState(EMPTY());
  const [bets, setBets] = useState({});   // {playerId: stacks}

  // modal states
  const [modal, setModal] = useState(null); // 'bet'|'win'|'split'|'transfer'|'edit'
  const [mData, setMData] = useState({});
  const [flash, setFlash] = useState(null);
  const [log, setLog] = useState([]);

  const addLog = msg => setLog(l=>[{msg,id:Date.now()+Math.random()},...l.slice(0,49)]);
  const doFlash = id => { setFlash(id); setTimeout(()=>setFlash(null),700); };

  const openModal = (type, data={}) => { setModal(type); setMData(data); };
  const closeModal = () => setModal(null);

  const potTotal = totalOf(pot);

  // ── Bet ──
  const confirmBet = (playerId, chips) => {
    const p = players.find(x=>x.id===playerId);
    for(const [v,c] of Object.entries(chips)){
      if(c>(p.stacks[v]||0)){ alert(`${p.name} non ha abbastanza fiches da ${v}!`); return; }
    }
    const amt = totalOf(chips);
    if(amt===0) return;
    setPlayers(prev=>prev.map(x=>x.id===playerId?{...x,stacks:subS(x.stacks,chips)}:x));
    setPot(prev=>addS(prev,chips));
    setBets(prev=>({...prev,[playerId]:addS(prev[playerId]||EMPTY(),chips)}));
    addLog(`🎲 ${p.name} punta ${amt.toLocaleString()} fiches`);
    doFlash("pot");
    closeModal();
  };

  // ── Win ──
  const confirmWin = (winnerId, chips) => {
    const w = players.find(x=>x.id===winnerId);
    const amt = totalOf(chips);
    setPlayers(prev=>prev.map(x=>x.id===winnerId?{...x,stacks:addS(x.stacks,chips)}:x));
    setPot(prev=>subS(prev,chips));
    if(totalOf(subS(pot,chips))<=0){ setBets({}); }
    addLog(`🏆 ${w.name} vince ${amt.toLocaleString()} fiches!`);
    doFlash(winnerId);
    closeModal();
  };

  // ── Split ──
  const confirmSplit = (winnerIds) => {
    const potT = potTotal;
    const share = Math.floor(potT/winnerIds.length);
    const names = winnerIds.map(id=>players.find(p=>p.id===id)?.name).join(" & ");
    let remaining = {...pot};
    winnerIds.forEach(wid=>{
      let toGive = share;
      const shareStacks = EMPTY();
      for(const chip of [...CHIP_COLORS].reverse()){
        if(toGive<=0) break;
        const take = Math.min(remaining[chip.value]||0, Math.floor(toGive/chip.value));
        shareStacks[chip.value]=take;
        remaining[chip.value]=(remaining[chip.value]||0)-take;
        toGive-=take*chip.value;
      }
      setPlayers(prev=>prev.map(p=>p.id===wid?{...p,stacks:addS(p.stacks,shareStacks)}:p));
      doFlash(wid);
    });
    setPot(remaining);
    setBets({});
    addLog(`🤝 Piatto diviso tra ${names} (~${share.toLocaleString()} ciascuno)`);
    closeModal();
  };

  // ── Return bets ──
  const returnBets = () => {
    Object.entries(bets).forEach(([idStr,chips])=>{
      const id=Number(idStr);
      setPlayers(prev=>prev.map(p=>p.id===id?{...p,stacks:addS(p.stacks,chips)}:p));
      doFlash(id);
    });
    addLog("↩️ Puntate restituite");
    setPot(EMPTY()); setBets({});
  };

  // ── Transfer ──
  const confirmTransfer = (fromId, toId, chips) => {
    const from=players.find(p=>p.id===fromId), to=players.find(p=>p.id===toId);
    for(const [v,c] of Object.entries(chips)){
      if(c>(from.stacks[v]||0)){ alert(`${from.name} non ha abbastanza fiches!`); return; }
    }
    const amt=totalOf(chips);
    setPlayers(prev=>prev.map(p=>{
      if(p.id===fromId) return{...p,stacks:subS(p.stacks,chips)};
      if(p.id===toId)   return{...p,stacks:addS(p.stacks,chips)};
      return p;
    }));
    addLog(`💸 ${from.name} → ${to.name}: ${amt.toLocaleString()} fiches`);
    doFlash(toId); closeModal();
  };

  return (
    <div style={{ maxWidth:740, margin:"0 auto" }}>
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
        <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:28, letterSpacing:6, color:"#FFD700" }}>
          🃏 POKER FICHES
        </div>
        <button onClick={onReset} style={{ ...btnSecondary, fontSize:11 }}>↩ Nuova partita</button>
      </div>

      {/* ══ TAVOLO ══ */}
      <div style={{
        background:"radial-gradient(ellipse at 50% 20%, rgba(15,70,25,0.7) 0%, rgba(6,35,12,0.95) 65%, rgba(3,15,6,1) 100%)",
        border:`3px solid ${flash==="pot"?"rgba(255,215,0,0.6)":"rgba(255,215,0,0.22)"}`,
        borderRadius:28, padding:"26px 22px 22px", marginBottom:18,
        position:"relative", overflow:"hidden",
        boxShadow: flash==="pot"
          ? "0 0 70px rgba(255,215,0,0.3), inset 0 0 50px rgba(0,0,0,0.4)"
          : "0 0 50px rgba(0,50,10,0.3), inset 0 0 40px rgba(0,0,0,0.4)",
        transition:"border 0.3s, box-shadow 0.3s",
      }}>
        {/* decorative inner ellipse */}
        <div style={{
          position:"absolute", inset:18, borderRadius:22,
          border:"2px solid rgba(255,255,255,0.04)", pointerEvents:"none",
        }}/>
        <div style={{
          position:"absolute", inset:28, borderRadius:18,
          border:"1px dashed rgba(255,255,255,0.03)", pointerEvents:"none",
        }}/>

        <div style={{
          fontFamily:"'Bebas Neue', sans-serif", fontSize:11,
          letterSpacing:6, color:"rgba(255,215,0,0.4)",
          textAlign:"center", marginBottom:20,
        }}>🎯 TAVOLO — PIATTO COMUNE</div>

        <PotDisplay stacks={pot}/>

        {/* per-player bets */}
        {Object.keys(bets).length>0 && (
          <div style={{ marginTop:18, borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:14 }}>
            <div style={{ color:"rgba(255,255,255,0.25)", fontSize:10, letterSpacing:3, fontFamily:"monospace", marginBottom:8 }}>
              PUNTATE NEL PIATTO
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center" }}>
              {Object.entries(bets).map(([idStr,chips])=>{
                const p=players.find(x=>x.id===Number(idStr));
                const t=totalOf(chips);
                return t>0 ? (
                  <div key={idStr} style={{
                    background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)",
                    borderRadius:8, padding:"4px 12px",
                    color:"#bbb", fontSize:12, fontFamily:"monospace",
                  }}>
                    {p?.name}: <span style={{ color:"#FFD700" }}>{t.toLocaleString()}</span>
                  </div>
                ) : null;
              })}
            </div>
          </div>
        )}

        {/* pot actions */}
        <div style={{ display:"flex", gap:8, marginTop:20, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>openModal("win")} disabled={potTotal===0}
            style={{ ...btnPrimary, opacity:potTotal===0?0.35:1, fontSize:13, padding:"9px 20px", letterSpacing:2 }}>
            🏆 Assegna vincitore
          </button>
          <button onClick={()=>openModal("split",{winners:[]})} disabled={potTotal===0}
            style={{ ...btnSecondary, opacity:potTotal===0?0.35:1, fontSize:12 }}>
            🤝 Dividi piatto
          </button>
          <button onClick={returnBets} disabled={potTotal===0}
            style={{ ...btnSecondary, opacity:potTotal===0?0.35:1, fontSize:12 }}>
            ↩️ Restituisci
          </button>
        </div>
      </div>

      {/* ══ PLAYERS ══ */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px,1fr))", gap:12, marginBottom:18 }}>
        {players.map(player=>{
          const total=totalOf(player.stacks);
          const isFlash=flash===player.id;
          const playerBet=bets[player.id]?totalOf(bets[player.id]):0;
          return (
            <div key={player.id} style={{
              background:isFlash
                ?"linear-gradient(135deg,rgba(255,215,0,0.13),rgba(28,18,4,0.98))"
                :"linear-gradient(135deg,rgba(255,255,255,0.035),rgba(14,11,7,0.98))",
              border:isFlash?"2px solid #FFD700":"1.5px solid rgba(255,255,255,0.08)",
              borderRadius:16, padding:"15px 16px",
              boxShadow:isFlash?"0 0 30px rgba(255,215,0,0.18)":"0 4px 18px rgba(0,0,0,0.3)",
              transition:"all 0.35s", position:"relative",
            }}>
              {isFlash && <div style={{
                position:"absolute", top:-1, left:14, right:14, height:3,
                background:"linear-gradient(90deg,transparent,#FFD700,transparent)", borderRadius:2,
              }}/>}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                <div>
                  <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:20, color:isFlash?"#FFD700":"#fff", letterSpacing:2 }}>
                    {player.name}
                  </div>
                  <div style={{ display:"flex", gap:8, alignItems:"center", marginTop:2 }}>
                    <span style={{ fontFamily:"monospace", fontSize:13, color:"#999" }}>
                      💰 <strong style={{ color:isFlash?"#FFD700":"#ddd" }}>{total.toLocaleString()}</strong>
                    </span>
                    {playerBet>0 && (
                      <span style={{
                        background:"rgba(229,57,53,0.18)", border:"1px solid rgba(229,57,53,0.28)",
                        color:"#EF9A9A", borderRadius:5, padding:"1px 6px", fontSize:10, fontFamily:"monospace",
                      }}>−{playerBet.toLocaleString()} nel piatto</span>
                    )}
                  </div>
                </div>
                <div style={{ display:"flex", gap:4 }}>
                  <button onClick={()=>{ openModal("edit",{id:player.id,name:player.name}); }}
                    style={btnIcon}>✏️</button>
                  <button onClick={()=>{
                    if(players.length<=2) return alert("Serve almeno 2 giocatori!");
                    if(!window.confirm(`Eliminare ${player.name}?`)) return;
                    setPlayers(prev=>prev.filter(p=>p.id!==player.id));
                  }} style={{ ...btnIcon, color:"#E57373" }}>🗑️</button>
                </div>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:12, minHeight:36, alignItems:"center" }}>
                {CHIP_COLORS.map(chip=>player.stacks[chip.value]>0&&(
                  <div key={chip.value} style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:1 }}>
                    <Chip chip={chip} size={30}/>
                    <span style={{ color:"#666", fontSize:9, fontFamily:"monospace" }}>×{player.stacks[chip.value]}</span>
                  </div>
                ))}
                {total===0 && <span style={{ color:"#333", fontSize:11, fontStyle:"italic" }}>nessuna fiches</span>}
              </div>
              <div style={{ display:"flex", gap:6 }}>
                <button onClick={()=>openModal("bet",{playerId:player.id,chips:EMPTY()})} disabled={total===0}
                  style={{ ...btnBet, flex:1, opacity:total===0?0.35:1 }}>🎲 Punta</button>
                <button onClick={()=>openModal("transfer",{fromId:player.id,step:1,chips:EMPTY()})} disabled={total===0}
                  style={{ ...btnSecondary, fontSize:12, opacity:total===0?0.35:1 }}>💸 Trasferisci</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ══ CLASSIFICA ══ */}
      <Section title="🏆 CLASSIFICA">
        <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
          {[...players].sort((a,b)=>totalOf(b.stacks)-totalOf(a.stacks)).map((p,i)=>(
            <div key={p.id} style={{
              display:"flex", alignItems:"center", gap:12,
              background:i===0?"rgba(255,215,0,0.06)":"rgba(255,255,255,0.02)",
              borderRadius:10, padding:"9px 14px",
              border:i===0?"1px solid rgba(255,215,0,0.15)":"1px solid rgba(255,255,255,0.05)",
            }}>
              <span style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:20, color:i===0?"#FFD700":i===1?"#aaa":i===2?"#cd7f32":"#333", minWidth:26 }}>
                {i===0?"🥇":i===1?"🥈":i===2?"🥉":`#${i+1}`}
              </span>
              <span style={{ flex:1, color:"#ccc", fontSize:13 }}>{p.name}</span>
              <span style={{ fontFamily:"monospace", color:i===0?"#FFD700":"#777", fontSize:13 }}>
                {totalOf(p.stacks).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* ══ LOG ══ */}
      {log.length>0 && (
        <Section title="📋 LOG">
          <div style={{ maxHeight:130, overflowY:"auto" }}>
            {log.map((l,i)=>(
              <div key={l.id} style={{
                color:i===0?"#aaa":"#3a3a3a", fontSize:11, fontFamily:"monospace",
                padding:"3px 0", borderBottom:"1px solid rgba(255,255,255,0.03)",
              }}>{l.msg}</div>
            ))}
          </div>
        </Section>
      )}

      {/* ══ MODAL: BET ══ */}
      {modal==="bet" && (()=>{
        const player=players.find(p=>p.id===mData.playerId);
        const chips=mData.chips||EMPTY();
        return (
          <Modal onClose={closeModal}>
            <ModalTitle>🎲 PUNTA SUL TAVOLO</ModalTitle>
            <div style={{ color:"#aaa", fontSize:13, marginBottom:16 }}>
              <strong style={{ color:"#fff" }}>{player?.name}</strong> — disponibili:{" "}
              <span style={{ color:"#FFD700" }}>{totalOf(player?.stacks||{}).toLocaleString()}</span> fiches
            </div>
            <ChipPicker
              available={player?.stacks}
              selected={chips}
              onChange={(v,delta)=>{
                const newChips={...chips,[v]:Math.max(0,Math.min(player?.stacks[v]||0,(chips[v]||0)+delta))};
                setMData(d=>({...d,chips:newChips}));
              }}
            />
            <div style={{ display:"flex", gap:8, marginTop:16 }}>
              <button onClick={()=>confirmBet(mData.playerId,chips)} disabled={totalOf(chips)===0}
                style={{ ...btnPrimary, flex:1, opacity:totalOf(chips)===0?0.4:1 }}>
                ✅ Conferma puntata
              </button>
              <button onClick={closeModal} style={btnSecondary}>Annulla</button>
            </div>
          </Modal>
        );
      })()}

      {/* ══ MODAL: WIN ══ */}
      {modal==="win" && (()=>{
        const winnerId=mData.winnerId??null;
        const winChips=mData.winChips??{...pot};
        return (
          <Modal onClose={closeModal}>
            <ModalTitle>🏆 ASSEGNA IL PIATTO</ModalTitle>
            <div style={{ color:"#aaa", fontSize:13, marginBottom:14 }}>
              Piatto: <strong style={{ color:"#FFD700" }}>{potTotal.toLocaleString()}</strong> fiches
            </div>
            <div style={{ marginBottom:14 }}>
              <div style={{ color:"#555", fontSize:10, letterSpacing:3, fontFamily:"monospace", marginBottom:8 }}>VINCITORE</div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                {players.map(p=>(
                  <button key={p.id} onClick={()=>setMData(d=>({...d,winnerId:p.id}))}
                    style={{
                      ...btnSecondary, textAlign:"left", padding:"10px 14px",
                      background:winnerId===p.id?"rgba(255,215,0,0.1)":"rgba(255,255,255,0.04)",
                      border:winnerId===p.id?"1.5px solid #FFD700":"1.5px solid rgba(255,255,255,0.09)",
                      color:winnerId===p.id?"#FFD700":"#ccc",
                    }}>
                    {winnerId===p.id?"✓ ":""}{p.name} — {totalOf(p.stacks).toLocaleString()} fiches
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:14 }}>
              <div style={{ color:"#555", fontSize:10, letterSpacing:3, fontFamily:"monospace", marginBottom:8 }}>
                FICHES DA ASSEGNARE (default: tutto il piatto)
              </div>
              <ChipPicker
                available={pot}
                selected={winChips}
                onChange={(v,delta)=>{
                  const nc={...winChips,[v]:Math.max(0,Math.min(pot[v]||0,(winChips[v]||0)+delta))};
                  setMData(d=>({...d,winChips:nc}));
                }}
              />
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={()=>confirmWin(winnerId,winChips)}
                disabled={!winnerId||totalOf(winChips)===0}
                style={{ ...btnPrimary, flex:1, opacity:(!winnerId||totalOf(winChips)===0)?0.4:1 }}>
                🏆 Assegna
              </button>
              <button onClick={closeModal} style={btnSecondary}>Annulla</button>
            </div>
          </Modal>
        );
      })()}

      {/* ══ MODAL: SPLIT ══ */}
      {modal==="split" && (()=>{
        const winners=mData.winners||[];
        return (
          <Modal onClose={closeModal}>
            <ModalTitle>🤝 DIVIDI IL PIATTO</ModalTitle>
            <div style={{ color:"#aaa", fontSize:13, marginBottom:14 }}>
              Piatto: <strong style={{ color:"#FFD700" }}>{potTotal.toLocaleString()}</strong> fiches — seleziona i vincitori:
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:6, marginBottom:14 }}>
              {players.map(p=>(
                <button key={p.id} onClick={()=>{
                  const nw=winners.includes(p.id)?winners.filter(x=>x!==p.id):[...winners,p.id];
                  setMData(d=>({...d,winners:nw}));
                }} style={{
                  ...btnSecondary, textAlign:"left", padding:"10px 14px",
                  background:winners.includes(p.id)?"rgba(255,215,0,0.1)":"rgba(255,255,255,0.04)",
                  border:winners.includes(p.id)?"1.5px solid #FFD700":"1.5px solid rgba(255,255,255,0.09)",
                  color:winners.includes(p.id)?"#FFD700":"#ccc",
                }}>
                  {winners.includes(p.id)?"✓ ":""}{p.name}
                </button>
              ))}
            </div>
            {winners.length>=2 && (
              <div style={{ color:"#888", fontSize:12, fontFamily:"monospace", marginBottom:12 }}>
                Quota stimata: ~{Math.floor(potTotal/winners.length).toLocaleString()} fiches per giocatore
              </div>
            )}
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={()=>confirmSplit(winners)} disabled={winners.length<2}
                style={{ ...btnPrimary, flex:1, opacity:winners.length<2?0.4:1 }}>
                🤝 Dividi
              </button>
              <button onClick={closeModal} style={btnSecondary}>Annulla</button>
            </div>
          </Modal>
        );
      })()}

      {/* ══ MODAL: TRANSFER ══ */}
      {modal==="transfer" && (()=>{
        const {fromId,step,toId,chips} = mData;
        const fromP = players.find(p=>p.id===fromId);
        const toP   = players.find(p=>p.id===toId);
        const cur   = chips||EMPTY();
        return (
          <Modal onClose={closeModal}>
            <ModalTitle>💸 TRASFERISCI FICHES</ModalTitle>
            {step===1 ? (
              <>
                <div style={{ color:"#aaa", fontSize:13, marginBottom:14 }}>
                  Da <strong style={{ color:"#fff" }}>{fromP?.name}</strong> — scegli il destinatario:
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  {players.filter(p=>p.id!==fromId).map(p=>(
                    <button key={p.id} onClick={()=>setMData(d=>({...d,toId:p.id,step:2}))}
                      style={{ ...btnSecondary, textAlign:"left", padding:"10px 14px" }}>
                      {p.name} — {totalOf(p.stacks).toLocaleString()} fiches
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div style={{ color:"#aaa", fontSize:13, marginBottom:14 }}>
                  <strong style={{ color:"#fff" }}>{fromP?.name}</strong>
                  {" → "}
                  <strong style={{ color:"#FFD700" }}>{toP?.name}</strong>
                </div>
                <ChipPicker
                  available={fromP?.stacks}
                  selected={cur}
                  onChange={(v,delta)=>{
                    const nc={...cur,[v]:Math.max(0,Math.min(fromP?.stacks[v]||0,(cur[v]||0)+delta))};
                    setMData(d=>({...d,chips:nc}));
                  }}
                />
                <div style={{ display:"flex", gap:8, marginTop:16 }}>
                  <button onClick={()=>confirmTransfer(fromId,toId,cur)} disabled={totalOf(cur)===0}
                    style={{ ...btnPrimary, flex:1, opacity:totalOf(cur)===0?0.4:1 }}>
                    ✅ Trasferisci
                  </button>
                  <button onClick={closeModal} style={btnSecondary}>Annulla</button>
                </div>
              </>
            )}
          </Modal>
        );
      })()}

      {/* ══ MODAL: EDIT ══ */}
      {modal==="edit" && (
        <Modal onClose={closeModal}>
          <ModalTitle>✏️ RINOMINA</ModalTitle>
          <input value={mData.name||""} onChange={e=>setMData(d=>({...d,name:e.target.value}))}
            style={{ ...inputStyle, marginBottom:14 }}/>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={()=>{
              setPlayers(prev=>prev.map(p=>p.id===mData.id?{...p,name:mData.name?.trim()||p.name}:p));
              closeModal();
            }} style={{ ...btnPrimary, flex:1 }}>Salva</button>
            <button onClick={closeModal} style={btnSecondary}>Annulla</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const inputStyle = {
  background:"rgba(255,255,255,0.06)", border:"1.5px solid rgba(255,255,255,0.12)",
  color:"#fff", borderRadius:9, padding:"10px 14px", fontSize:15,
  outline:"none", fontFamily:"inherit", width:"100%", boxSizing:"border-box",
};
const btnPrimary = {
  background:"linear-gradient(135deg,#FFD700,#FF8F00)", color:"#1a1208",
  border:"none", borderRadius:10, padding:"10px 20px",
  cursor:"pointer", fontWeight:700, fontSize:14,
  fontFamily:"'Bebas Neue', sans-serif", letterSpacing:2,
};
const btnSecondary = {
  background:"rgba(255,255,255,0.05)", border:"1.5px solid rgba(255,255,255,0.1)",
  color:"#bbb", borderRadius:9, padding:"8px 14px", cursor:"pointer", fontSize:13,
};
const btnDanger = {
  background:"rgba(229,57,53,0.13)", border:"1px solid rgba(229,57,53,0.28)",
  color:"#E57373", borderRadius:8, cursor:"pointer", fontSize:13, padding:"8px 12px",
};
const btnBet = {
  background:"linear-gradient(135deg,rgba(229,57,53,0.18),rgba(170,20,20,0.25))",
  border:"1.5px solid rgba(229,57,53,0.3)", color:"#EF9A9A",
  borderRadius:9, padding:"7px 14px", cursor:"pointer", fontSize:13,
};
const btnIcon = {
  background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.09)",
  color:"#aaa", borderRadius:7, padding:"3px 8px", cursor:"pointer", fontSize:12,
};
const microBtn = {
  background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.11)",
  color:"#ccc", borderRadius:4, width:20, height:20,
  cursor:"pointer", fontSize:13, padding:0, lineHeight:"1",
};

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen]   = useState("setup");
  const [gPlayers, setGPlayers] = useState([]);
  const [gDist, setGDist]     = useState({});

  useEffect(()=>{
    const l=document.createElement("link");
    l.href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap";
    l.rel="stylesheet"; document.head.appendChild(l);
  },[]);

  return (
    <div style={{
      minHeight:"100vh",
      background:"radial-gradient(ellipse at 50% 0%,#1a1208 0%,#0a0805 60%,#050402 100%)",
      padding:"26px 12px 60px", fontFamily:"system-ui,sans-serif",
    }}>
      <div style={{
        position:"fixed", inset:0, pointerEvents:"none",
        backgroundImage:`url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.011'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`,
      }}/>
      <div style={{ position:"relative", zIndex:1 }}>
        {screen==="setup" ? (
          <SetupScreen onCreate={(players,dist)=>{ setGPlayers(players); setGDist(dist); setScreen("playing"); }}/>
        ) : (
          <GameScreen players={gPlayers} distribution={gDist} onReset={()=>setScreen("setup")}/>
        )}
      </div>
    </div>
  );
}
