import React, { useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Download, Target, AlertTriangle, Shield, Zap, Sparkles } from 'lucide-react'

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div 
      className="glass-panel" 
      style={{ 
        border: `1px solid ${color}33`, 
        borderRadius: 14, 
        padding: '16px 20px',
        background: `linear-gradient(135deg, rgba(16, 16, 32, 0.5) 0%, ${color}0b 100%)`,
        boxShadow: `0 8px 24px rgba(0, 0, 0, 0.2)`
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <Icon size={14} color={color} />
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{label}</span>
      </div>
      <span style={{ fontSize: 22, fontWeight: 800, color, letterSpacing: '-0.02em' }}>{value}</span>
    </div>
  )
}

export default function ReportViewer({ reportText, patterns, hfScore, teamName, status, activeTab }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    if (status === 'running') {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [reportText, status])

  const handleDownload = () => {
    const blob = new Blob([reportText], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${teamName.replace(/\s+/g, '_')}_scout_report.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!reportText) return null

  const confidence = patterns?.confidence_score ?? 75
  const vulnCount = patterns?.critical_vulnerabilities?.length ?? 0

  return (
    <div style={styles.wrap} className="animate-fade-in">
      {/* Tab 1: Scouting Report Text */}
      {activeTab === 'report' && (
        <div style={styles.reportCard} className="glass-panel">
          <div style={styles.reportHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={14} color="var(--accent-cyan)" />
              <span style={styles.reportTitle}>LOCKER-ROOM SCOUTING REPORT</span>
            </div>
            {status === 'done' && (
              <button onClick={handleDownload} style={styles.downloadBtn}>
                <Download size={14} style={{ marginRight: 6 }} /> Download Markdown
              </button>
            )}
          </div>
          <div style={styles.markdown} className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{reportText}</ReactMarkdown>
            {status === 'running' && <span style={styles.cursor}>▊</span>}
          </div>
          <div ref={bottomRef} />
        </div>
      )}

      {/* Tab 2: Tactical Insights & Stats */}
      {activeTab === 'insights' && (
        <>
          {/* Stats row */}
          {patterns && (
            <div style={styles.statsRow}>
              <StatCard 
                icon={Shield} 
                label="Confidence" 
                value={`${confidence}%`} 
                color={confidence > 70 ? 'var(--green)' : 'var(--amber)'} 
              />
              <StatCard 
                icon={AlertTriangle} 
                label="Vulnerabilities" 
                value={vulnCount} 
                color="var(--amber)" 
              />
              <StatCard 
                icon={Target} 
                label="Rec. Formation" 
                value={patterns.recommended_formation || '—'} 
                color="var(--accent-blue)" 
              />
              <StatCard 
                icon={Zap} 
                label="Scorer Tone" 
                value={hfScore ? `${Math.round(hfScore.actionability * 100)}% Action` : 'Generating…'} 
                color="var(--accent-cyan)" 
              />
            </div>
          )}

          {/* Vulnerability cards */}
          {patterns?.critical_vulnerabilities?.length > 0 && status === 'done' && (
            <div style={styles.vulnSection}>
              <p style={styles.sectionLabel}>CRITICAL OPPONENT WEAKNESSES</p>
              <div style={styles.vulnGrid}>
                {patterns.critical_vulnerabilities.map((v, i) => {
                  const conf = v.confidence.toLowerCase()
                  const isHigh = conf === 'high'
                  const isMed = conf === 'medium'
                  
                  const borderGlow = isHigh 
                    ? 'rgba(255, 117, 140, 0.45)' 
                    : isMed 
                      ? 'rgba(251, 191, 36, 0.45)' 
                      : 'rgba(0, 242, 254, 0.25)'
                  
                  const bgOverlay = isHigh 
                    ? 'rgba(255, 117, 140, 0.04)' 
                    : isMed 
                      ? 'rgba(251, 191, 36, 0.04)' 
                      : 'rgba(0, 242, 254, 0.04)'

                  const textBadgeColor = isHigh 
                    ? 'var(--red)' 
                    : isMed 
                      ? 'var(--amber)' 
                      : 'var(--accent-cyan)'

                  const badgeBg = isHigh 
                    ? 'rgba(255, 117, 140, 0.1)' 
                    : isMed 
                      ? 'rgba(251, 191, 36, 0.1)' 
                      : 'rgba(0, 242, 254, 0.1)'

                  return (
                    <div 
                      key={i} 
                      className="glass-panel"
                      style={{ 
                        ...styles.vulnCard, 
                        borderColor: borderGlow,
                        background: `linear-gradient(135deg, rgba(14, 22, 38, 0.5) 0%, ${bgOverlay} 100%)`,
                        transform: 'translateY(0)',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)'
                        e.currentTarget.style.boxShadow = `0 12px 24px ${borderGlow}22`
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <div style={styles.vulnTop}>
                        <span style={{ 
                          ...styles.confBadge, 
                          background: badgeBg, 
                          color: textBadgeColor,
                          border: `1px solid ${textBadgeColor}33`
                        }}>
                          {conf} CONFIDENCE
                        </span>
                      </div>
                      <p style={styles.vulnTitle}>{v.vulnerability}</p>
                      <p style={styles.vulnHow}>{v.how_to_exploit}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

const styles = {
  wrap: { display: 'flex', flexDirection: 'column', gap: 24 },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 },
  reportCard: { borderRadius: 20, overflow: 'hidden' },
  reportHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 28px', borderBottom: '1px solid var(--border)', background: 'rgba(4, 6, 10, 0.4)' },
  reportTitle: { fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.12em' },
  downloadBtn: { display: 'flex', alignItems: 'center', background: 'rgba(0, 242, 254, 0.06)', border: '1px solid rgba(0, 242, 254, 0.25)', borderRadius: 8, padding: '8px 16px', color: 'var(--accent-cyan)', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' },
  markdown: {
    padding: '32px 36px',
    lineHeight: 1.8,
    fontSize: 14,
    color: '#e2e8f0',
  },
  cursor: { animation: 'blink 1s step-end infinite', color: 'var(--accent-cyan)', marginLeft: 4, fontSize: 16, verticalAlign: 'middle' },
  sectionLabel: { fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: 'var(--text-muted)', marginBottom: 16 },
  vulnSection: {},
  vulnGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 },
  vulnCard: { borderRadius: 16, padding: 20, border: '1px solid' },
  vulnTop: { marginBottom: 12 },
  confBadge: { fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 4, letterSpacing: '0.06em' },
  vulnTitle: { fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 8, lineHeight: 1.5 },
  vulnHow: { fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 },
}
