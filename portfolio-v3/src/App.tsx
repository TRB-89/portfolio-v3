import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LayoutShell from './components/layout/LayoutShell'
import ErrorBoundary from './components/ui/ErrorBoundary'
import About from './pages/About'
import Archive from './pages/Archive'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Project from './pages/Project'

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<LayoutShell />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Project />} />
            <Route path="/project/:slug" element={<Project />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App
