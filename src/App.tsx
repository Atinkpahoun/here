import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'; 



import NavBar from './commposants/NavBar';
import CodeQR from './pages/CodeQR';
import Accueil from './pages/Accueil';




function App() {

  return (

      <Routes>
        {/* Redirection vers /Accueil */}
        <Route path="/" element={<Navigate to="/Accueil" />} />
        <Route path="/Accueil" element={<><NavBar /><Accueil /></>} />
        <Route path="/codeqr" element={<><NavBar /><CodeQR /></>} />       
      </Routes>
  );
}

export default function Wrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
