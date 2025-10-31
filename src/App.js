import { Route, Routes, Navigate, HashRouter } from 'react-router-dom';
import Home from './components/home.jsx';
import NotFound from './components/404.jsx';

export const App = () => (
  <HashRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  </HashRouter>
);