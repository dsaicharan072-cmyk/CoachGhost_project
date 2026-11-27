import React, { useState } from 'react'
import { History, ChevronRight, Sparkles, Cpu, Brain, FileText, Zap, Layers, BarChart2, ShieldAlert } from 'lucide-react'
import ScoutForm from './components/ScoutForm'
import AgentTimeline from './components/AgentTimeline'
import ReportViewer from './components/ReportViewer'
import TacticalCanvas from './components/TacticalCanvas'
import { useScoutStream } from './hooks/useScoutStream'

export default function App() {
  const { status, agents, reportText, rawData, patterns, hfScore, error, startScouting, abort, reset } = useScoutStream()
  const [currentTeam, setCurrentTeam] = useState('')
  const [activeTab, setActiveTab] = useState('report') // report | insights
  const [selectedSport, setSelectedSport] = useState('Football')

  const handleSubmit = (payload) => {
    setCurrentTeam(payload.team_name)
    setActiveTab('report')
    startScouting(payload)
  }

  const isRunning = status === 'running'
  const isDone = status === 'done'

  return (
    <div style={{ ...styles.page, position: 'relative', overflowX: 'hidden' }} className="animate-fade-in">
      <TacticalCanvas key={selectedSport} sport={selectedSport} />
      
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            <div style={styles.logoImgContainer}>
              <img 
                src={`${import.meta.env.BASE_URL}ghost_avatar.png`} 
                alt="CoachGhost Logo" 
                style={styles.logoImg} 
              />
              <div style={styles.logoGlow} />
            </div>
            <span style={styles.logoText}>CoachGhost</span>
            <span style={styles.logoBadge}>PRO ANALYTICS v2.5</span>
          </div>
          <div style={styles.headerRight}>
            <span style={styles.sportPill}>
              3D Arena: <strong style={{ color: 'var(--accent-cyan)', marginLeft: 4 }}>{selectedSport}</strong>
            </span>
            <span style={styles.poweredBy}>
              <Sparkles size={12} color="var(--accent-mint)" style={{ marginRight: 6 }} />
              Aurora Core Orchestrator
            </span>
          </div>
        </div>
      </header>

      <main style={{ ...styles.main, position: 'relative', zIndex: 1 }}>
        <div style={styles.grid} className="cg-grid">
          {/* Left Panel: Scout Form and AI Stack info */}
          <div style={styles.left}>
            <ScoutForm onSubmit={handleSubmit} isRunning={isRunning} onAbort={abort} onSportChange={setSelectedSport} />

            {isDone && (
              <button onClick={reset} style={styles.newScoutBtn}>
                <ChevronRight size={16} /> Start a new scouting run
              </button>
            )}

            {/* AI Stack Card */}
            <div style={styles.stackCard} className="glass-panel">
              <p style={styles.stackLabel}>
                <Layers size={11} style={{ marginRight: 6 }} />
                ACTIVE INTELLIGENCE STACK
              </p>
              <div style={styles.stackList}>
                {[
                  { name: 'Gemini 2.5 Flash', role: 'Comprehending match video', color: 'var(--accent-mint)' },
                  { name: 'Llama 3.3 70B', role: 'Tactical analysis', color: 'var(--accent-cyan)' },
                  { name: 'Llama 3.3 (Streamed)', role: 'Scouting report generator', color: 'var(--accent-blue)' },
                  { name: 'BART-large-MNLI', role: 'Actionability validation', color: 'var(--accent-pink)' },
                ].map(s => (
                  <div key={s.name} style={styles.stackRow}>
                    <div style={{ ...styles.dot, background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
                    <div style={styles.stackMeta}>
                      <span style={styles.stackName}>{s.name}</span>
                      <span style={styles.stackRole}>{s.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Output, Reports, and Welcome Visual */}
          <div style={styles.right}>
            {error && (
              <div style={styles.errorBox}>
                <strong>Orchestration Error:</strong> {error}
              </div>
            )}

            {agents.length > 0 && (
              <AgentTimeline agents={agents} />
            )}

            {/* Live 3D Tactical Arena Viewport */}
            <div style={styles.arenaCard} className="glass-panel">
              <div style={styles.arenaHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={styles.arenaDot} />
                  <span style={styles.arenaTitle}>3D TACTICAL FIELD</span>
                </div>
                <span style={styles.arenaBadge}>{selectedSport}</span>
              </div>
              <div style={styles.arenaViewport}>
                <TacticalCanvas key={`inline-${selectedSport}`} sport={selectedSport} inline />
              </div>
            </div>

            {/* Welcome Screen (Idle State) */}
            {status === 'idle' && agents.length === 0 && (
              <div style={styles.heroContainer} className="glass-panel cg-hero-grid">
                <div style={styles.heroLeft}>
                  <h1 style={styles.heroTitle}>Unlock Professional Scouting Tactics Instantly</h1>
                  <p style={styles.heroText}>
                    CoachGhost orchestrates multiple cutting-edge AI agents to scan opponent video files, extract structured tactical patterns, and compile complete, locker-room ready scouting reports in under 90 seconds.
                  </p>
                  <div style={styles.heroBadges}>
                    <span style={styles.heroBadge}><Zap size={12} color="var(--accent-cyan)" /> Live SSE Stream</span>
                    <span style={styles.heroBadge}><Cpu size={12} color="var(--accent-mint)" /> Gemini Video AI</span>
                    <span style={styles.heroBadge}><Brain size={12} color="var(--accent-blue)" /> Llama 70B Reasoner</span>
                  </div>
                </div>
                <div style={styles.heroRight}>
                  <img src={`${import.meta.env.BASE_URL}scouting_hero.png`} alt="Tactical HUD preview" style={styles.heroImg} />
                  <div style={styles.heroImgOverlay} />
                </div>
              </div>
            )}

            {/* Tab Navigation (Visible when report is loaded) */}
            {reportText && (
              <div style={styles.tabsContainer} className="glass-panel">
                <button 
                  onClick={() => setActiveTab('report')} 
                  style={{
                    ...styles.tabBtn,
                    ...(activeTab === 'report' ? styles.tabBtnActive : {})
                  }}
                >
                  <FileText size={14} style={{ marginRight: 6 }} />
                  Scouting Report
                </button>
                <button 
                  onClick={() => setActiveTab('insights')} 
                  style={{
                    ...styles.tabBtn,
                    ...(activeTab === 'insights' ? styles.tabBtnActive : {}),
                    // Blink slightly if there are critical vulnerabilities to check
                    animation: (status === 'done' && activeTab !== 'insights') ? 'breathe 3s infinite' : 'none'
                  }}
                >
                  <ShieldAlert size={14} style={{ marginRight: 6 }} />
                  Tactical Insights {patterns?.critical_vulnerabilities?.length > 0 && `(${patterns.critical_vulnerabilities.length})`}
                </button>
              </div>
            )}

            {/* Dynamic Report Content with Tab Filter */}
            <ReportViewer
              reportText={reportText}
              patterns={patterns}
              hfScore={hfScore}
              teamName={currentTeam}
              status={status}
              activeTab={activeTab}
            />
          </div>
        </div>
      </main>

      <style>{`
        .markdown-body h1 { font-size: 24px; font-weight: 700; color: var(--text); margin: 0 0 20px; border-bottom: 1px solid var(--border); padding-bottom: 8px; }
        .markdown-body h2 { font-size: 18px; font-weight: 600; color: var(--accent-cyan); margin: 28px 0 12px; letter-spacing: 0.01em; display: flex; align-items: center; }
        .markdown-body h3 { font-size: 15px; font-weight: 600; color: var(--accent-blue); margin: 20px 0 8px; }
        .markdown-body p { margin: 0 0 14px; line-height: 1.7; color: var(--text-muted); }
        .markdown-body ul, .markdown-body ol { margin: 0 0 16px 22px; color: var(--text-muted); }
        .markdown-body li { margin-bottom: 6px; line-height: 1.6; }
        .markdown-body strong { color: var(--text); font-weight: 600; }
        .markdown-body hr { border: none; border-top: 1px solid var(--border); margin: 24px 0; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @media (max-width: 960px) {
          .cg-grid { grid-template-columns: 1fr !important; }
          .cg-hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)' },
  header: { 
    borderBottom: '1px solid var(--border)', 
    background: 'rgba(7, 11, 19, 0.90)', 
    backdropFilter: 'blur(16px)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    width: '100%',
    minHeight: 72,
    display: 'flex',
    alignItems: 'center',
  },
  headerInner: { 
    width: '100%', 
    maxWidth: 1280, 
    margin: '0 auto', 
    padding: '12px 28px', 
    minHeight: 72, 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 16,
  },
  logo: { display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 },
  logoImgContainer: { 
    position: 'relative', 
    width: 44, 
    height: 44, 
    flexShrink: 0,
    borderRadius: '50%',
    padding: 2,
    background: 'linear-gradient(135deg, rgba(0, 255, 135, 0.4), rgba(0, 242, 254, 0.2))',
  },
  logoImg: { 
    width: '100%', 
    height: '100%', 
    borderRadius: '50%', 
    border: '1.5px solid var(--accent-mint)', 
    objectFit: 'cover', 
    zIndex: 2, 
    position: 'relative',
    display: 'block',
  },
  logoGlow: { 
    position: 'absolute', 
    top: -2, 
    left: -2, 
    right: -2, 
    bottom: -2, 
    background: 'var(--accent-mint)', 
    filter: 'blur(8px)', 
    borderRadius: '50%', 
    opacity: 0.5, 
    animation: 'breathe 2.5s infinite ease-in-out',
    pointerEvents: 'none',
  },
  logoText: { 
    fontSize: 21, 
    fontWeight: 700, 
    color: 'var(--text)', 
    letterSpacing: '-0.02em', 
    marginLeft: 2, 
    whiteSpace: 'nowrap',
    fontFamily: "'Space Grotesk', sans-serif",
  },
  logoBadge: { 
    fontSize: 9, 
    fontWeight: 700, 
    background: 'rgba(0, 255, 135, 0.1)', 
    color: 'var(--accent-mint)', 
    padding: '4px 8px', 
    borderRadius: 6, 
    border: '1px solid rgba(0, 255, 135, 0.25)', 
    letterSpacing: '0.08em', 
    marginLeft: 6, 
    whiteSpace: 'nowrap',
  },
  headerRight: { display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, flexWrap: 'wrap' },
  sportPill: { display: 'flex', alignItems: 'center', fontSize: 11, color: 'var(--text-muted)', background: 'rgba(0, 242, 254, 0.06)', padding: '5px 12px', borderRadius: 100, border: '1px solid rgba(0, 242, 254, 0.25)' },
  poweredBy: { display: 'flex', alignItems: 'center', fontSize: 11, color: 'var(--text-muted)', background: 'rgba(255,255,255,0.02)', padding: '5px 12px', borderRadius: 100, border: '1px solid var(--border)' },
  arenaCard: { borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(0, 242, 254, 0.18)', background: 'rgba(7, 11, 19, 0.65)' },
  arenaHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '1px solid var(--border)', background: 'rgba(255, 255, 255, 0.02)' },
  arenaDot: { width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-mint)', boxShadow: '0 0 8px var(--accent-mint)' },
  arenaTitle: { fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: 'var(--text-muted)' },
  arenaBadge: { fontSize: 11, fontWeight: 700, color: 'var(--accent-cyan)', background: 'rgba(0, 242, 254, 0.1)', padding: '3px 10px', borderRadius: 999, border: '1px solid rgba(0, 242, 254, 0.3)' },
  arenaViewport: { width: '100%', height: 260, position: 'relative', background: 'radial-gradient(circle at 50% 60%, rgba(0, 242, 254, 0.07), rgba(4, 6, 10, 0.85))' },
  main: { maxWidth: 1280, margin: '0 auto', padding: '40px 24px' },
  grid: { display: 'grid', gridTemplateColumns: '400px 1fr', gap: 32, alignItems: 'start' },
  left: { display: 'flex', flexDirection: 'column', gap: 20 },
  right: { display: 'flex', flexDirection: 'column', gap: 20 },
  newScoutBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'rgba(0, 242, 254, 0.06)', border: '1px solid rgba(0, 242, 254, 0.25)', borderRadius: 12, padding: '13px 0', color: 'var(--accent-cyan)', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s', ':hover': { background: 'rgba(0, 242, 254, 0.12)', borderColor: 'var(--accent-cyan)' } },
  stackCard: { borderRadius: 16, padding: '20px 24px' },
  stackLabel: { display: 'flex', alignItems: 'center', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: 'var(--text-muted)', marginBottom: 16 },
  stackList: { display: 'flex', flexDirection: 'column', gap: 12 },
  stackRow: { display: 'flex', alignItems: 'center', gap: 12 },
  dot: { width: 6, height: 6, borderRadius: '50%', flexShrink: 0 },
  stackMeta: { display: 'flex', flexDirection: 'column', gap: 2 },
  stackName: { fontSize: 13, fontWeight: 600, color: 'var(--text)' },
  stackRole: { fontSize: 11, color: 'var(--text-muted)' },
  errorBox: { background: 'rgba(255, 117, 140, 0.08)', border: '1px solid rgba(255, 117, 140, 0.25)', borderRadius: 12, padding: '16px 20px', color: 'var(--red)', fontSize: 13, boxShadow: '0 0 16px rgba(255, 117, 140, 0.05)' },
  heroContainer: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', borderRadius: 20, overflow: 'hidden', padding: 32, gap: 24, minHeight: 320, background: 'linear-gradient(135deg, rgba(14, 22, 38, 0.5) 0%, rgba(9, 14, 26, 0.3) 100%)' },
  heroLeft: { display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 },
  heroTitle: { fontSize: 28, fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.02em', background: 'linear-gradient(90deg, #e2e8f0 0%, #94a3b8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  heroText: { fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 },
  heroBadges: { display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  heroBadge: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', background: 'rgba(255,255,255,0.03)', padding: '5px 12px', borderRadius: 8, border: '1px solid var(--border)' },
  heroRight: { position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1.5px solid var(--border-neon-cyan)', boxShadow: '0 0 20px rgba(0, 242, 254, 0.1)' },
  heroImg: { width: '100%', height: '100%', objectFit: 'cover' },
  heroImgOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(0deg, rgba(4, 6, 10, 0.65) 0%, transparent 100%)' },
  
  // Tabs Layout Styles
  tabsContainer: { display: 'flex', padding: 6, borderRadius: 14, gap: 4 },
  tabBtn: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px 0', border: 'none', background: 'none', borderRadius: 10, color: 'var(--text-muted)', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' },
  tabBtnActive: { background: 'rgba(0, 242, 254, 0.08)', color: 'var(--accent-cyan)', border: '1px solid rgba(0, 242, 254, 0.2)' }
}
