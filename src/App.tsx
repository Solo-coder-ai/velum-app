import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AgeGate from './pages/AgeGate';
import Home from './pages/Home';
import Covenant from './pages/Covenant';
import Membership from './pages/Membership';
import Login from './pages/Login';
import Desk from './pages/Desk';
import Lookbook from './pages/Lookbook';
import Plate from './pages/Plate';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AgeGate />} />
        <Route path="/home" element={<Home />} />
        <Route path="/covenant" element={<Covenant />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/login" element={<Login />} />
        <Route path="/desk" element={<Desk />} />
        <Route path="/lookbook" element={<Lookbook />} />
        <Route path="/lookbook/:cipher" element={<Plate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
