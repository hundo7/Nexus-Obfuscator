import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import { useAuth } from './hooks/use-auth'
import { LandingPage } from './pages/LandingPage'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { DashboardOverview } from './pages/DashboardOverview'
import { Obfuscator } from './pages/Obfuscator'
import { Snippets } from './pages/Snippets'
import { Editor } from './pages/Editor'
import { Security } from './pages/Security'
import { Settings } from './pages/Settings'

function App() {
  const { isAuthenticated, loading, signIn } = useAuth()

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#09090B]">
        <div className="relative">
          <div className="w-12 h-12 rounded-lg border-2 border-primary/20 border-t-primary animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-primary">
            RS
          </div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <>
        <LandingPage onLogin={signIn} />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardOverview />} />
          <Route path="/obfuscator" element={<Obfuscator />} />
          <Route path="/snippets" element={<Snippets />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/security" element={<Security />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </DashboardLayout>
      <Toaster position="top-right" richColors theme="dark" />
    </Router>
  )
}

export default App
