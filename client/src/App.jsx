import './App.css';
import { useState } from 'react';
import Navbar from './components/navBar';
import Home from './pages/Home';
import MapView from './pages/MapView';
import ChartView from './pages/ChartView';
import TableView from './pages/TableView';
import About from './pages/About';
import Footer from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState('home');
  return (
    <div className="app">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      {currentView === 'home' && <Home />}
      {currentView === 'MapView' && <MapView />}
      {currentView === 'ChartView' && <ChartView />}
      {currentView === 'TableView' && <TableView />}
      {currentView === 'about' && <About />}
      <Footer />
    </div>
  );
}

export default App;