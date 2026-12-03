import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AgeGate from './pages/AgeGate';
import Home from './pages/Home';
import Covenant from './pages/Covenant';
import Membership from './pages/Membership';
import Login from './pages/Login';
import Desk from './pages/Desk';
import Lookbook from './pages/Lookbook';
import Plate from './pages/Plate';
import PatronApply from './pages/PatronApply';
import CompanionApply from './pages/CompanionApply';
import StewardLogin from './pages/StewardLogin';
import StewardDesk from './pages/StewardDesk';
import { SessionProvider } from './session';

function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AgeGate />} />
          <Route path="/home" element={<Home />} />
          <Route path="/covenant" element={<Covenant />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/login" element={<Login />} />
          <Route path="/desk" element={<StewardDesk />} />
          <Route path="/steward" element={<StewardLogin />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/lookbook/:cipher" element={<Plate />} />
          <Route path="/apply/patron" element={<PatronApply />} />
          <Route path="/apply/companion" element={<CompanionApply />} />
        </Routes>
      </BrowserRouter>
    </SessionProvider>
  );
}

export default App;
