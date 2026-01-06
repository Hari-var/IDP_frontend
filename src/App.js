import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ChatToggle from './components/ChatToggle';
import AIChat from './components/AIChat';
import HomePage from './pages/HomePage';
import DocumentsPage from './pages/DocumentsPage';
import Dashboard from './pages/Dashboard';
import AdminPage from './pages/AdminPage';
import './App.css';

function App() {
  const [showChat, setShowChat] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <Router>
      <div className="app">
        <Header />
        <div className={`app-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </main>
        </div>
        <ChatToggle 
          showChat={showChat} 
          onToggle={() => setShowChat(!showChat)} 
        />
        {showChat && (
          <div className="chat-overlay">
            {console.log('[info] : AIChat component rendered')}
            <AIChat onClose={() => setShowChat(false)} />
              
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;