import React, { useEffect, useMemo, useState } from 'react'
import { supabase } from './supabase'
import { Activity, Bookmark, ChevronDown, CircleHelp, Crown, Heart, LogOut, Menu, Search, ShieldCheck, Target, TrendingUp, Trophy, X } from 'lucide-react'

const demoMatches = [
  { id: 1, league: 'Premier League', time: 'Today · 17:30', home: 'Arsenal', away: 'Everton', hp: 62, dp: 22, ap: 16, score: '2–0', confidence: 'Medium' },
  { id: 2, league: 'La Liga', time: 'Today · 20:00', home: 'Barcelona', away: 'Getafe', hp: 71, dp: 18, ap: 11, score: '2–0', confidence: 'High' },
  { id: 3, league: 'Serie A', time: 'Today · 19:45', home: 'Inter', away: 'Torino', hp: 58, dp: 25, ap: 17, score: '2–1', confidence: 'Medium' },
  { id: 4, league: 'Bundesliga', time: 'Tomorrow · 14:30', home: 'Bayern', away: 'Mainz', hp: 74, dp: 16, ap: 10, score: '3–1', confidence: 'High' },
  { id: 5, league: 'Ligue 1', time: 'Tomorrow · 19:00', home: 'PSG', away: 'Lille', hp: 64, dp: 21, ap: 15, score: '2–1', confidence: 'Medium' },
  { id: 6, league: 'Champions League', time: 'Wed · 20:00', home: 'Real Madrid', away: 'Dortmund', hp: 55, dp: 23, ap: 22, score: '2–1', confidence: 'Low' }
]
const leagues = ['All leagues', 'Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Champions League']

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All leagues')
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('Fixtures')
  const [saved, setSaved] = useState([])
  const [favourites, setFavourites] = useState([])
  const [expanded, setExpanded] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [configMissing, setConfigMissing] = useState(!supabase)

  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false) })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => listener.subscription.unsubscribe()
  }, [])

  const matches = useMemo(() => demoMatches.filter(m =>
    (filter === 'All leagues' || m.league === filter) &&
    `${m.home} ${m.away} ${m.league}`.toLowerCase().includes(query.toLowerCase())
  ), [filter, query])

  async function signIn() {
    if (!supabase) { alert('Supabase is not configured yet. Add the two Vercel environment variables first.'); return }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    })
    if (error) alert(error.message)
  }
  async function signOut() { await supabase?.auth.signOut(); setSession(null) }
  function toggleSaved(id) { setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]) }
  function toggleFav(team) { setFavourites(s => s.includes(team) ? s.filter(x => x !== team) : [...s, team]) }

  if (loading) return <div className="loading">Loading GoalMind…</div>
  if (!session) return <div className="login-page">
    <div className="login-glow"/>
    <div className="login-card">
      <div className="brand large"><div className="brand-mark"><Activity size={23}/></div><span>Goal<span className="blue">Mind</span></span></div>
      <div className="eyebrow">FOOTBALL INTELLIGENCE</div>
      <h1>See the game<br/><span className="blue">with clarity.</span></h1>
      <p className="muted">Match insights, probability-based predictions and your personal performance tracker — all in one place.</p>
      <button className="google-btn" onClick={signIn}><span className="google-g">G</span> Continue with Google</button>
      {configMissing && <p className="config-note">Setup required: add your Supabase project URL and publishable/anon key in Vercel environment variables.</p>}
      <div className="login-foot"><ShieldCheck size={14}/> Members-only access <span>·</span> Your account stays private</div>
      <div className="legal"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
    </div>
    <div className="login-side"><div className="side-stat"><span>01</span><b>Probability, not promises.</b><small>Understand the likelihood behind every forecast.</small></div><div className="side-stat"><span>02</span><b>Your own match centre.</b><small>Save picks and follow the teams you care about.</small></div><div className="side-stat"><span>03</span><b>Track every outcome.</b><small>Review performance transparently over time.</small></div></div>
  </div>

  const nav = ['Fixtures', 'Saved picks', 'My teams', 'Performance']
  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? 'show' : ''}`}>
      <div className="brand"><div className="brand-mark"><Activity size={20}/></div><span>Goal<span className="blue">Mind</span></span><button className="close-menu" onClick={()=>setMobileMenu(false)}><X/></button></div>
      <div className="side-label">WORKSPACE</div>
      {nav.map(n => <button key={n} className={`nav-item ${tab===n?'active':''}`} onClick={()=>{setTab(n);setMobileMenu(false)}}>{n==='Fixtures'?<Trophy size={17}/>:n==='Saved picks'?<Bookmark size={17}/>:n==='My teams'?<Heart size={17}/>:<TrendingUp size={17}/>} {n}</button>)}
      <div className="sidebar-bottom"><div className="member-box"><Crown size={17}/><div><b>Member access</b><small>Welcome to GoalMind</small></div></div><button className="nav-item" onClick={signOut}><LogOut size={17}/> Sign out</button><a className="sidebar-legal" href="/privacy">Privacy · Terms</a></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="menu-btn" onClick={()=>setMobileMenu(true)}><Menu/></button><div className="breadcrumb">Workspace <span>/</span> {tab}</div><div className="profile"><div className="avatar">{(session.user.email||'G')[0].toUpperCase()}</div><span>{session.user.user_metadata?.full_name || session.user.email}</span><ChevronDown size={15}/></div></header>
      <section className="content">
        <div className="welcome"><div><div className="eyebrow">YOUR MATCH CENTRE</div><h1>{tab==='Fixtures'?'Today’s fixtures':tab}</h1><p className="muted">Football insights designed to help you read the game.</p></div><div className="live-pill"><i/> DEMO PREVIEW</div></div>
        {tab==='Fixtures' && <>
          <div className="stats-row"><Stat icon={<Trophy/>} label="Leagues covered" value="6"/><Stat icon={<Target/>} label="Predictions shown" value={String(demoMatches.length)}/><Stat icon={<Bookmark/>} label="Your saved picks" value={String(saved.length)}/></div>
          <div className="toolbar"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search teams or leagues…"/></div><select value={filter} onChange={e=>setFilter(e.target.value)}>{leagues.map(l=><option key={l}>{l}</option>)}</select></div>
          <div className="match-list">{matches.map(m=><article className="match-card" key={m.id}>
            <div className="match-meta"><span>{m.league}</span><span>{m.time}</span></div>
            <div className="match-main"><div className="teams"><b>{m.home}</b><span>vs</span><b>{m.away}</b></div><div className="pick"><small>MODEL SCORE</small><b>{m.score}</b></div><button className={`save-btn ${saved.includes(m.id)?'saved':''}`} onClick={()=>toggleSaved(m.id)} aria-label="Save prediction"><Bookmark size={18}/></button></div>
            <div className="prob-label"><span>HOME {m.hp}%</span><span>DRAW {m.dp}%</span><span>AWAY {m.ap}%</span></div><div className="prob-bar"><i style={{width:m.hp+'%'}}/><i style={{width:m.dp+'%'}}/><i style={{width:m.ap+'%'}}/></div>
            <button className="details-btn" onClick={()=>setExpanded(expanded===m.id?null:m.id)}>{expanded===m.id?'Hide':'View'} prediction details <ChevronDown size={15}/></button>
            {expanded===m.id && <div className="details"><div><small>1X2 LEAN</small><b>{m.hp>=m.dp&&m.hp>=m.ap?m.home:m.ap>=m.hp&&m.ap>=m.dp?m.away:'Draw'}</b></div><div><small>BTTS</small><b>Demo estimate</b></div><div><small>OVER 2.5</small><b>Demo estimate</b></div><div><small>CONFIDENCE</small><b>{m.confidence}</b></div><p>Illustrative demo only — not a live fixture or verified forecast. Connect a football data provider and prediction model before publishing real predictions.</p></div>}
          </article>)}</div>
        </>}
        {tab==='Saved picks' && <div className="panel"><h2>Saved predictions</h2>{saved.length?saved.map(id=>{const m=demoMatches.find(x=>x.id===id);return <p key={id}>{m.home} vs {m.away} <button className="text-btn" onClick={()=>toggleSaved(id)}>Remove</button></p>}):<p className="muted">You haven't saved any predictions yet. Save a match from Fixtures to see it here.</p>}</div>}
        {tab==='My teams' && <div className="panel"><h2>Follow your teams</h2><p className="muted">Choose teams to add them to your personal watchlist.</p><div className="team-chips">{['Arsenal','Barcelona','Inter','Bayern','PSG','Real Madrid','Liverpool','Manchester City'].map(t=><button key={t} className={favourites.includes(t)?'chosen':''} onClick={()=>toggleFav(t)}><Heart size={14}/>{t}</button>)}</div><p className="muted">{favourites.length} teams selected · This demo watchlist is stored only for this session.</p></div>}
        {tab==='Performance' && <div className="panel"><h2>Your prediction performance</h2><p className="muted">Accuracy tracking will begin when real fixtures, settled results and model predictions are connected.</p><div className="stats-row"><Stat icon={<Activity/>} label="Settled predictions" value="0"/><Stat icon={<Target/>} label="Verified accuracy" value="—"/><Stat icon={<TrendingUp/>} label="Profit / loss" value="—"/></div><div className="notice"><CircleHelp size={17}/> No historical performance is claimed. Demo predictions are excluded from accuracy statistics.</div></div>}
        <footer>GoalMind · Football insights, with transparency. <span>Demo data only</span></footer>
      </section>
    </main>
  </div>
}
function Stat({icon,label,value}){return <div className="stat-card"><div className="stat-icon">{icon}</div><div><small>{label}</small><b>{value}</b></div></div>}
export default App
