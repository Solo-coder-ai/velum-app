import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AgeGate from './pages/AgeGate';
import Home from './pages/Home';
import Covenant from './pages/Covenant';
import Membership from './pages/Membership';
import Login from './pages/Login';
import Desk from './pages/Desk';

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
      </Routes>
    </BrowserRouter>
  );
}

export default App;