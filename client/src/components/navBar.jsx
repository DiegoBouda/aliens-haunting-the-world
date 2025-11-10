import React from 'react';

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
            onClick={() => setCurrentView('view1')}
            className={`nav-button ${currentView === 'view1' ? 'active' : ''}`}
          >
            View 1
          </button>
        </li>
        <li>
          <button 
            onClick={() => setCurrentView('view2')}
            className={`nav-button ${currentView === 'view2' ? 'active' : ''}`}
          >
            View 2
          </button>
        </li>
        <li>
          <button 
            onClick={() => setCurrentView('view3')}
            className={`nav-button ${currentView === 'view3' ? 'active' : ''}`}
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