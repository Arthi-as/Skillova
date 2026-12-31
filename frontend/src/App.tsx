import { Routes, Route, Link } from 'react-router-dom'
import { House, LogIn } from 'lucide-react'
import Home from './pages/Home'
import Login from './pages/Login'
import ChartTest from './pages/ChartTest'
import Register from './pages/Register'
function App() {
  return (
    <div>
      <nav className="flex gap-6 p-5">
        <Link to="/" className="flex items-center gap-2">
          <House size={20} />
          Home
        </Link>

        <Link to="/login" className="flex items-center gap-2">
          <LogIn size={20} />
          Login
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/charts" element={<ChartTest />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  )
}

export default App