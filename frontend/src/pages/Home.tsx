import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="container">
      <h1>웹소켓 데모</h1>
      <nav className="demo-links">
        <Link to="/echo" className="demo-link">
          <h2>Echo 데모</h2>
          <p>메시지를 보내면 서버가 그대로 돌려줍니다.</p>
        </Link>
        <Link to="/chat" className="demo-link">
          <h2>채팅 데모</h2>
          <p>여러 탭에서 실시간으로 메시지를 주고받습니다.</p>
        </Link>
      </nav>
    </main>
  )
}
