import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Setup from './pages/Setup';
import Dashboard from './pages/Dashboard';
import AddEditTask from './pages/AddEditTask';
import Settings from './pages/Settings';
import storage from './utils/storage';
import { isSetupComplete } from './utils/storage';


function ProtectedRoute({ children }) {
  if (!storage.isSetupComplete()) {
    return <Navigate to="/setup" replace />;
  }
  return children;
}

export default function App() {
  return (
    <div className="min-h-screen bg-surface-950">
      <Navbar />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <Routes>
          <Route path="/setup" element={<Setup />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks/new"
            element={
              <ProtectedRoute>
                <AddEditTask />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks/edit/:id"
            element={
              <ProtectedRoute>
                <AddEditTask />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
