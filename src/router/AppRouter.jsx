import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'
import Projects from '../pages/Projects'
import Tasks from '../pages/Tasks'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="*" element={<div className="text-center text-xl mt-20">404 | Page Not Found</div>} />
    </Routes>
  )
}
