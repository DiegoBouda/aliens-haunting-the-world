import './App.css';
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import View1 from './pages/View1';
import View2 from './pages/View2';
import View3 from './pages/View3';
import About from './pages/About';
function App() {
  const [currentView, setCurrentView] = useState('home');
  return (
    <div className="min-h-screen bg-black">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      {currentView === 'home' && <Home />}
      {currentView === 'view1' && <View1 />}
      {currentView === 'view2' && <View2 />}
      {currentView === 'view3' && <View3 />}
      {currentView === 'about' && <About />}
    </div>
  );
}

export default App;