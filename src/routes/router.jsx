import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Inspection from '../pages/Inspection';
import History from '../pages/History';
import Reports from '../pages/Reports';
import Profile from '../pages/Profile';
import ProtectedRoute from '../components/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'dashboard', element: <ProtectedRoute><Dashboard /></ProtectedRoute> },
      { path: 'inspection', element: <ProtectedRoute><Inspection /></ProtectedRoute> },
      { path: 'history', element: <ProtectedRoute><History /></ProtectedRoute> },
      { path: 'reports', element: <ProtectedRoute><Reports /></ProtectedRoute> },
      { path: 'profile', element: <ProtectedRoute><Profile /></ProtectedRoute> },
    ],
  },
]);

export default router;
