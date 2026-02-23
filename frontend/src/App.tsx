import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Echo from './pages/Echo'
import Chat from './pages/Chat'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/echo" element={<Echo />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
