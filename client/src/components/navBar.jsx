export default function Navbar({ currentView, setCurrentView }) {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <button 
            onClick={() => setCurrentView('home')}
            className={`nav-button ${currentView === 'home' ? 'active' : ''}`}
          >
            Home
          </button>
        </li>
        <li>
          <button 
            onClick={() => setCurrentView('MapView')}
            className={`nav-button ${currentView === 'MapView' ? 'active' : ''}`}
          >
            View 1
          </button>
        </li>
        <li>
          <button 
            onClick={() => setCurrentView('ChartView')}
            className={`nav-button ${currentView === 'ChartView' ? 'active' : ''}`}
          >
            View 2
          </button>
        </li>
        <li>
          <button 
            onClick={() => setCurrentView('TableView')}
            className={`nav-button ${currentView === 'TableView' ? 'active' : ''}`}
          >
            View 3
          </button>
        </li>
        <li>
          <button 
            onClick={() => setCurrentView('about')}
            className={`nav-button ${currentView === 'about' ? 'active' : ''}`}
          >
            About
          </button>
        </li>
      </ul>
    </nav>
  );
}