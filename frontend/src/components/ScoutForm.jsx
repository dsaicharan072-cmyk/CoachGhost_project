import React, { useState } from 'react'
import { Plus, Trash2, Play, Flame, AlertCircle } from 'lucide-react'

const SPORTS = ['Football', 'Basketball', 'Cricket', 'Kabaddi', 'Hockey', 'Volleyball', 'Rugby', 'Baseball']

export default function ScoutForm({ onSubmit, isRunning, onAbort, onSportChange }) {
  const [teamName, setTeamName] = useState('')
  const [ourTeam, setOurTeam] = useState('')
  const [sport, setSport] = useState('Football')
  const [urls, setUrls] = useState([''])
  const [notes, setNotes] = useState('')

  const addUrl = () => setUrls(u => [...u, ''])
  const removeUrl = (i) => setUrls(u => u.filter((_, idx) => idx !== i))
  const setUrl = (i, v) => setUrls(u => u.map((x, idx) => idx === i ? v : x))

  const handleSubmit = () => {
    const validUrls = urls.filter(u => u.trim())
    if (!teamName.trim() || !validUrls.length) return
    onSubmit({ team_name: teamName, our_team_name: ourTeam || 'Our Team', sport, video_urls: validUrls, notes })
  }

  const isFormValid = teamName.trim() && urls.some(u => u.trim())

  return (
    <div style={styles.card} className="glass-panel">
      <h2 style={styles.title}>
        <Flame size={18} color="var(--accent-cyan)" style={{ marginRight: 8, display: 'inline' }} />
        New Scouting Mission
      </h2>

      <div style={styles.row}>
        <div style={styles.field}>
          <label style={styles.label}>Opponent Team</label>
          <input 
            style={styles.input} 
            className="glass-input"
            value={teamName} 
            onChange={e => setTeamName(e.target.value)} 
            placeholder="e.g. FC Barcelona B" 
          />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Our Team (optional)</label>
          <input 
            style={styles.input} 
            className="glass-input"
            value={ourTeam} 
            onChange={e => setOurTeam(e.target.value)} 
            placeholder="e.g. City United" 
          />
        </div>
      </div>

      <div style={{ ...styles.field, marginBottom: 18 }}>
        <label style={styles.label}>Sport Category</label>
        <div style={styles.sportGrid}>
          {SPORTS.map(s => {
            const isActive = sport === s
            return (
              <button 
                key={s} 
                onClick={() => { setSport(s); onSportChange && onSportChange(s) }} 
                style={{ 
                  ...styles.sportBtn, 
                  ...(isActive ? styles.sportActive : {}) 
                }}
              >
                {s}
              </button>
            )
          })}
        </div>
      </div>

      <div style={{ ...styles.field, marginBottom: 18 }}>
        <label style={styles.label}>Video Sources (YouTube, raw match uploads)</label>
        {urls.map((url, i) => (
          <div key={i} style={styles.urlRow}>
            <input
              style={{ ...styles.input, flex: 1 }}
              className="glass-input"
              value={url}
              onChange={e => setUrl(i, e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
            />
            {urls.length > 1 && (
              <button onClick={() => removeUrl(i)} style={styles.iconBtn}>
                <Trash2 size={15} color="var(--red)" />
              </button>
            )}
          </div>
        ))}
        <button onClick={addUrl} style={styles.addBtn}>
          <Plus size={14} /> Add another match source
        </button>
      </div>

      <div style={{ ...styles.field, marginBottom: 24 }}>
        <label style={styles.label}>Coach Notes & Requests (optional)</label>
        <textarea
          style={{ ...styles.input, height: 80, resize: 'vertical', fontFamily: 'inherit' }}
          className="glass-input"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="e.g. Pay extra attention to their left fullback's stamina and set piece targets..."
        />
      </div>

      {isRunning ? (
        <button onClick={onAbort} style={styles.abortBtn} className="animate-pulse-glow">
          <AlertCircle size={16} style={{ marginRight: 8 }} /> Stop Analysis
        </button>
      ) : (
        <button
          onClick={handleSubmit}
          style={{ 
            ...styles.submitBtn, 
            opacity: isFormValid ? 1 : 0.45,
            cursor: isFormValid ? 'pointer' : 'not-allowed',
            boxShadow: isFormValid ? '0 0 16px var(--accent-cyan-glow)' : 'none'
          }}
          disabled={!isFormValid}
        >
          <Play size={16} fill="white" /> Launch Scouting Crew
        </button>
      )}
    </div>
  )
}

const styles = {
  card: { borderRadius: 20, padding: 32 },
  title: { display: 'flex', alignItems: 'center', fontSize: 18, fontWeight: 700, marginBottom: 24, color: 'var(--text)', letterSpacing: '-0.01em' },
  row: { display: 'flex', gap: 16, marginBottom: 18 },
  field: { display: 'flex', flexDirection: 'column', flex: 1 },
  label: { fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 },
  input: { border: '1px solid var(--border)', borderRadius: 10, padding: '12px 16px', color: 'var(--text)', fontSize: 14, outline: 'none', width: '100%' },
  sportGrid: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  sportBtn: { padding: '8px 14px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-muted)', fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' },
  sportActive: { background: 'rgba(0, 242, 254, 0.08)', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)', boxShadow: '0 0 10px rgba(0, 242, 254, 0.25)' },
  urlRow: { display: 'flex', gap: 10, marginBottom: 10 },
  iconBtn: { background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: 10, padding: '0 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.2s' },
  addBtn: { display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--accent-cyan)', fontSize: 12, fontWeight: 600, cursor: 'pointer', padding: 0, fontFamily: 'inherit', marginTop: 4, transition: 'color 0.2s' },
  submitBtn: { display: 'flex', alignItems: 'center', gap: 8, width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-cyan) 100%)', border: 'none', borderRadius: 12, padding: '14px 0', color: 'white', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.3s' },
  abortBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--red)', borderRadius: 12, padding: '14px 0', color: 'var(--red)', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.3s' },
}
