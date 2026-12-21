import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './AuthContext.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import BeekeeperLayout from './layouts/BeekeeperLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Batches from './pages/Batches.jsx'
import NewBatch from './pages/NewBatch.jsx'
import HiveMonitor from './pages/HiveMonitor.jsx'
import CustomerScan from './pages/CustomerScan.jsx'

function RootRedirect() {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={user.role === 'beekeeper' ? '/beekeeper' : '/scan'} replace />
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />

        {/* Customer module: scanning / verification only */}
        <Route
          path="/scan"
          element={
            <ProtectedRoute role="customer">
              <CustomerScan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/scan/:batchId"
          element={
            <ProtectedRoute role="customer">
              <CustomerScan />
            </ProtectedRoute>
          }
        />

        {/* Beekeeper module: full monitoring + batch logging */}
        <Route
          path="/beekeeper"
          element={
            <ProtectedRoute role="beekeeper">
              <BeekeeperLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="batches" element={<Batches />} />
          <Route path="new-batch" element={<NewBatch />} />
          <Route path="hive-monitor" element={<HiveMonitor />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
