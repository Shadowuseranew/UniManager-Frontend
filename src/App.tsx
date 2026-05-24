import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './hooks/useAuth'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import { ProtectedPage } from './components/layout/ProtectedPage'
import { AppLayout } from './components/layout/AppLayout'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Toaster } from './components/ui/toaster'
import { LoginPage } from './features/auth/LoginPage'

function RootRedirect() {
  const { user } = useAuth()
  const role = user?.role
  if (!role) return <Navigate to="/login" replace />
  if (role === 'student' || role === 'teacher') {
    return <Navigate to="/timetable" replace />
  }
  return <Navigate to="/dashboard" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<RootRedirect />} />
              <Route
                path="dashboard"
                element={
                  <ErrorBoundary>
                    <ProtectedPage page="dashboard" />
                  </ErrorBoundary>
                }
              />
              <Route
                path="academic"
                element={
                  <ErrorBoundary>
                    <ProtectedPage page="academic" />
                  </ErrorBoundary>
                }
              />
              <Route
                path="timetable"
                element={
                  <ErrorBoundary>
                    <ProtectedPage page="timetable" />
                  </ErrorBoundary>
                }
              />
              <Route
                path="attendance"
                element={
                  <ErrorBoundary>
                    <ProtectedPage page="attendance" />
                  </ErrorBoundary>
                }
              />
              <Route
                path="audit"
                element={
                  <ErrorBoundary>
                    <ProtectedPage page="audit" />
                  </ErrorBoundary>
                }
              />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
