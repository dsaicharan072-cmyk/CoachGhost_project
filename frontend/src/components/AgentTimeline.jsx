import React from 'react'
import { CheckCircle, Loader, Cpu, Brain, FileText, Zap } from 'lucide-react'

const AGENT_ICONS = {
  'Video Scout': Cpu,
  'Pattern Analyst': Brain,
  'Tactical Writer': FileText,
  'HF Validator': Zap,
}

const MODEL_COLORS = {
  'Gemini 2.5 Flash': 'var(--accent-mint)',
  'Gemini 2.5 Flash (free)': 'var(--accent-mint)',
  'Groq Llama 3.3 70B (free)': 'var(--accent-cyan)',
  'Groq Llama 3.3 70B': 'var(--accent-cyan)',
  'BART-large-MNLI': 'var(--accent-pink)',
  'BART-large-MNLI (free)': 'var(--accent-pink)',
}

export default function AgentTimeline({ agents }) {
  return (
    <div style={styles.wrap}>
      <p style={styles.label}>Live Agent Pipeline</p>
      <div style={styles.timeline}>
        {agents.map((agent, i) => {
          const Icon = AGENT_ICONS[agent.agent] || Cpu
          const modelColor = MODEL_COLORS[agent.model] || '#06b6d4'
          const isDone = agent.status === 'done'
          const isRunning = agent.status === 'running'
          
          let cardClassName = "glass-panel"
          if (isRunning) {
            cardClassName += agent.agent === 'Video Scout' ? " animate-pulse-mint" : " animate-pulse-glow"
          }

          return (
            <div 
              key={i} 
              className={cardClassName} 
              style={{
                ...styles.row,
                animation: `slideLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s both`,
                borderColor: isDone ? 'rgba(0, 255, 135, 0.25)' : isRunning ? 'rgba(0, 242, 254, 0.45)' : 'var(--border)'
              }}
            >
              <div style={{ 
                ...styles.iconWrap, 
                background: isDone ? 'rgba(16, 185, 129, 0.08)' : isRunning ? 'rgba(139, 92, 246, 0.08)' : 'rgba(255,255,255,0.02)', 
                borderColor: isDone ? 'rgba(16, 185, 129, 0.3)' : isRunning ? 'rgba(139, 92, 246, 0.3)' : 'var(--border)' 
              }}>
                {isRunning
                  ? <Loader size={16} color="var(--accent-violet)" style={{ animation: 'spin 1.2s linear infinite' }} />
                  : <Icon size={16} color={isDone ? 'var(--green)' : 'var(--text-dark)'} />
                }
              </div>
              <div style={styles.info}>
                <div style={styles.agentRow}>
                  <span style={{ ...styles.agentName, color: isDone ? 'var(--text)' : isRunning ? 'var(--accent-violet)' : 'var(--text-dark)' }}>
                    {agent.agent}
                  </span>
                  <span style={{ ...styles.modelBadge, color: modelColor, borderColor: modelColor + '33', background: modelColor + '11' }}>
                    {agent.model}
                  </span>
                </div>
                <span style={styles.message}>{agent.message}</span>
              </div>
              {isDone && (
                <div style={styles.checkWrap}>
                  <CheckCircle size={16} color="var(--green)" />
                  <span style={styles.doneLabel}>Complete</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

const styles = {
  wrap: { marginBottom: 8 },
  label: { fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 12 },
  timeline: { display: 'flex', flexDirection: 'column', gap: 10 },
  row: { display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px', borderRadius: 12 },
  iconWrap: { width: 36, height: 36, borderRadius: 10, border: '1px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  info: { flex: 1, minWidth: 0 },
  agentRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 3 },
  agentName: { fontSize: 13, fontWeight: 700 },
  modelBadge: { fontSize: 9, fontWeight: 600, padding: '2px 8px', borderRadius: 5, border: '1px solid', letterSpacing: '0.04em' },
  message: { fontSize: 12, color: 'var(--text-muted)' },
  checkWrap: { display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 },
  doneLabel: { fontSize: 10, fontWeight: 700, color: 'var(--green)', letterSpacing: '0.04em', textTransform: 'uppercase' }
}
