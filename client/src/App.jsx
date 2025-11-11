import './App.css';
import { useState } from 'react';
import Navbar from './components/NavBar';
import Home from './pages/Home';
import MapView from './pages/MapView';
import ChartView from './pages/ChartView';
import View3 from './pages/View3';
import About from './pages/About';

function App() {
  const [currentView, setCurrentView] = useState('home');
  return (
    <div className="min-h-screen bg-black">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      {currentView === 'home' && <Home />}
      {currentView === 'MapView' && <MapView />}
      {currentView === 'ChartView' && <ChartView />}
      {currentView === 'view3' && <View3 />}
      {currentView === 'about' && <About />}
    </div>
  );
}

export default App;