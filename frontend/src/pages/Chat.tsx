import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:3001'
const NICKNAME_KEY = 'chatNickname'

type Message = { nickname: string; message: string; isSelf: boolean }
type SystemMessage = { type: 'system'; text: string }

export default function Chat() {
  const [connected, setConnected] = useState(false)
  const [userCount, setUserCount] = useState(0)
  const [nickname, setNickname] = useState(() => localStorage.getItem(NICKNAME_KEY) || '')
  const [nicknameInput, setNicknameInput] = useState(nickname)
  const [messageInput, setMessageInput] = useState('')
  const [messages, setMessages] = useState<(Message | SystemMessage)[]>([])
  const socketRef = useRef<ReturnType<typeof io> | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const nicknameRef = useRef(nickname)
  nicknameRef.current = nickname

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    const socket = io(SOCKET_URL)
    socketRef.current = socket

    socket.on('connect', () => {
      setConnected(true)
      socket.emit('enter-chat')
      if (nicknameRef.current) socket.emit('user-joined', nicknameRef.current)
    })
    socket.on('disconnect', () => setConnected(false))
    socket.on('user-count', (count: number) => setUserCount(count))
    socket.on('chat-message', (data: { nickname: string; message: string }) => {
      setMessages((prev) => [
        ...prev,
        { ...data, isSelf: data.nickname === nicknameRef.current },
      ])
    })
    socket.on('user-joined', (name: string) => {
      setMessages((prev) => [...prev, { type: 'system', text: `${name}님이 들어왔습니다.` }])
    })
    socket.on('user-left', (name: string) => {
      setMessages((prev) => [...prev, { type: 'system', text: `${name}님이 나갔습니다.` }])
    })

    return () => {
      socket.emit('leave-chat')
      socket.disconnect()
      socketRef.current = null
    }
  }, [])

  const handleSetNickname = () => {
    const name = nicknameInput.trim()
    if (!name) return
    const prev = nickname
    if (prev) socketRef.current?.emit('user-left', prev)
    setNickname(name)
    localStorage.setItem(NICKNAME_KEY, name)
    socketRef.current?.emit('user-joined', name)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = messageInput.trim()
    if (!msg) return
    if (!nickname) {
      alert('닉네임을 먼저 설정해주세요.')
      return
    }
    socketRef.current?.emit('chat-message', { nickname, message: msg })
    setMessageInput('')
  }

  return (
    <main className="demo-page">
      <Link to="/" className="back-link">← 목록으로</Link>
      <h1>채팅 데모</h1>
      <p className="subtitle">여러 탭을 열어 실시간 메시지를 주고받아보세요.</p>
      <div className="chat-status-row">
        <span className={`status ${connected ? 'connected' : 'disconnected'}`}>
          {connected ? '연결됨' : '연결 끊김'}
        </span>
        <span className="user-count">접속자 {userCount}명</span>
      </div>
      <div className="chat-nickname">
        <label>
          닉네임:
          <input
            type="text"
            value={nicknameInput}
            onChange={(e) => setNicknameInput(e.target.value)}
            placeholder="닉네임 입력"
          />
        </label>
        <button type="button" onClick={handleSetNickname}>설정</button>
      </div>
      <div className="chat-messages">
        {messages.map((m, i) =>
          'type' in m && m.type === 'system' ? (
            <div key={i} className="msg system">{m.text}</div>
          ) : (
            <div key={i} className={`msg ${(m as Message).isSelf ? 'self' : 'other'}`}>
              <span className="nickname">{(m as Message).nickname}</span>
              {(m as Message).message}
            </div>
          )
        )}
        <div ref={messagesEndRef} />
      </div>
      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
          placeholder="메시지 입력"
          autoComplete="off"
        />
        <button type="submit">전송</button>
      </form>
    </main>
  )
}
