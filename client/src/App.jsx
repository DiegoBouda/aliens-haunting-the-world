import './App.css';
import { useState } from 'react';
import Navbar from './components/NavBar';
import Home from './pages/Home';
import MapView from './pages/MapView';
import View2 from './pages/View2';
import View3 from './pages/View3';
import About from './pages/About';

function App() {
  const [currentView, setCurrentView] = useState('home');
  return (
    <div className="min-h-screen bg-black">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      {currentView === 'home' && <Home />}
      {currentView === 'MapView' && <MapView />}
      {currentView === 'view2' && <View2 />}
      {currentView === 'view3' && <View3 />}
      {currentView === 'about' && <About />}
    </div>
  );
}

export default App;