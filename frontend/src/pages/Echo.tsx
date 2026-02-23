import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:3001'

export default function Echo() {
  const [connected, setConnected] = useState(false)
  const [message, setMessage] = useState('')
  const [logs, setLogs] = useState<Array<{ type: 'sent' | 'received'; text: string }>>([])
  const socketRef = useRef<ReturnType<typeof io> | null>(null)

  useEffect(() => {
    const socket = io(SOCKET_URL)
    socketRef.current = socket

    socket.on('connect', () => setConnected(true))
    socket.on('disconnect', () => setConnected(false))
    socket.on('echo-response', (msg: string) => {
      setLogs((prev) => [...prev, { type: 'received', text: msg }])
    })

    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = message.trim()
    if (!trimmed || !socketRef.current) return
    socketRef.current.emit('echo', trimmed)
    setLogs((prev) => [...prev, { type: 'sent', text: trimmed }])
    setMessage('')
  }

  return (
    <main className="demo-page">
      <Link to="/" className="back-link">← 목록으로</Link>
      <h1>Echo 데모</h1>
      <p className="subtitle">메시지를 보내면 서버가 그대로 돌려줍니다.</p>
      <div className={`status ${connected ? 'connected' : 'disconnected'}`}>
        {connected ? '연결됨' : '연결 끊김'}
      </div>
      <form className="echo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="메시지 입력"
          autoComplete="off"
        />
        <button type="submit">전송</button>
      </form>
      <div className="echo-log">
        {logs.map((log, i) => (
          <div key={i} className={`entry ${log.type}`}>
            {log.type === 'sent' ? `보냄: ${log.text}` : `받음: ${log.text}`}
          </div>
        ))}
      </div>
    </main>
  )
}
