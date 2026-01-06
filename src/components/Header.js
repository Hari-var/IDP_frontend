import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <img src="/ValueMomentum_logo.png" alt="ValueMomentum" className="logo" />
      <div className="header-content">
        <h1>Intelligent Document Processing</h1>
        <p>AI-powered document analysis and extraction</p>
      </div>
      <div className="header-right"></div>
    </header>
  );
};

export default Header;