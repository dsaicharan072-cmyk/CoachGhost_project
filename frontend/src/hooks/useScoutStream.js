import { useState, useRef, useCallback } from 'react'

export function useScoutStream() {
  const [status, setStatus] = useState('idle') // idle | running | done | error
  const [agents, setAgents] = useState([])
  const [reportText, setReportText] = useState('')
  const [rawData, setRawData] = useState(null)
  const [patterns, setPatterns] = useState(null)
  const [hfScore, setHfScore] = useState(null)
  const [error, setError] = useState(null)
  const abortRef = useRef(null)

  const startScouting = useCallback(async (payload) => {
    setStatus('running')
    setAgents([])
    setReportText('')
    setRawData(null)
    setPatterns(null)
    setHfScore(null)
    setError(null)

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const res = await fetch('/scout/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      if (!res.ok) throw new Error(`Server error: ${res.status}`)

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop()

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const raw = line.slice(6).trim()
          if (!raw) continue

          let msg
          try { msg = JSON.parse(raw) } catch { continue }

          if (msg.type === 'agent_start') {
            setAgents(prev => [...prev, { ...msg, status: 'running', startedAt: Date.now() }])
          }
          if (msg.type === 'agent_done') {
            setAgents(prev => prev.map(a =>
              a.agent === msg.agent ? { ...a, status: 'done', result: msg.data } : a
            ))
            if (msg.agent === 'Pattern Analyst') setPatterns(msg.data)
            if (msg.agent === 'HF Validator') setHfScore(msg.data)
          }
          if (msg.type === 'report_chunk') {
            setReportText(prev => prev + msg.text)
          }
          if (msg.type === 'summary') {
            setRawData(msg.raw_data)
          }
          if (msg.type === 'done') {
            setStatus('done')
          }
          if (msg.type === 'error') {
            setError(msg.message)
            setStatus('error')
          }
        }
      }
    } catch (e) {
      if (e.name !== 'AbortError') {
        setError(e.message)
        setStatus('error')
      }
    }
  }, [])

  const abort = useCallback(() => {
    abortRef.current?.abort()
    setStatus('idle')
  }, [])

  const reset = useCallback(() => {
    setStatus('idle')
    setAgents([])
    setReportText('')
    setRawData(null)
    setPatterns(null)
    setHfScore(null)
    setError(null)
  }, [])

  return { status, agents, reportText, rawData, patterns, hfScore, error, startScouting, abort, reset }
}
