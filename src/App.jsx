import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients" element={<Home />} />
          <Route path="/calendar" element={<Home />} />
          <Route path="/billing" element={<Home />} />
          <Route path="/communication" element={<Home />} />
          <Route path="/reports" element={<Home />} />
          <Route path="/settings" element={<Home />} />
          <Route path="/review-notes" element={<Home />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App