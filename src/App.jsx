import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import CustomHooks from './pages/CustomHooks'
import UseReducer from './pages/UseReducer'
import Comparison from './pages/Comparison'
import Projects from './pages/Projects'

function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-cream text-charcoal">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/custom-hooks" element={<CustomHooks />} />
          <Route path="/use-reducer" element={<UseReducer />} />
          <Route path="/comparison" element={<Comparison />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
