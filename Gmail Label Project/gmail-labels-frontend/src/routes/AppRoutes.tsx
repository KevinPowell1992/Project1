import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import LabelDetails from '../components/LabelDetails';

const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/label/:id" element={<LabelDetails />} />
    </Routes>
  </Router>
);

export default AppRoutes;
