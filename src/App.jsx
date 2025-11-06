import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { useAuth } from './context/AuthContext.jsx';
import Admin from './pages/Admin.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import UploadDetail from './pages/UploadDetail.jsx';
import Uploads from './pages/Uploads.jsx';

const App = () => {
  const { token } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={token ? '/uploads' : '/login'} replace />} />
        <Route
          path="/login"
          element={token ? <Navigate to="/uploads" replace /> : <Login />}
        />
        <Route
          path="/signup"
          element={token ? <Navigate to="/uploads" replace /> : <Signup />}
        />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="uploads" element={<Uploads />} />
            <Route path="uploads/:uploadId" element={<UploadDetail />} />
            <Route element={<ProtectedRoute allowedRoles={['admin']} redirectTo="/uploads" />}>
              <Route path="admin" element={<Admin />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
