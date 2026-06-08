import React, { useState } from 'react';
import { motion } from 'framer-motion';
import WeatherWidget from './WeatherWidget';
import CryptoWidget from './CryptoWidget';
import TasksWidget from './TasksWidget';
import NewsWidget from './NewsWidget';
import SystemMonitor from './SystemMonitor';
import AiAgent from './AiAgent';
import SettingsModal from './SettingsModal';
import { useStore } from '../store/useStore';
import { Settings, LayoutDashboard, Cpu } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { userName } = useStore();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar glass-panel">
        <div className="sidebar-logo">
          <Cpu className="logo-icon" size={32} color="var(--accent-cyan)" />
          <span className="gradient-text" style={{ fontSize: '1.2rem', fontWeight: 'bold', marginLeft: '0.5rem' }}>Nexus UI</span>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </div>
          <div className="nav-item" onClick={() => setShowSettings(true)}>
            <Settings size={20} />
            <span>Settings</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="main-header">
          <div>
            <h1 style={{ margin: 0, fontSize: '2rem' }}>Welcome back, <span className="gradient-text">{userName}</span></h1>
            <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0 0 0' }}>Here's your system overview for today.</p>
          </div>
        </header>

        <motion.div 
          className="widgets-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <WeatherWidget />
          <CryptoWidget />
          <TasksWidget />
          <SystemMonitor />
          <NewsWidget />
        </motion.div>
      </main>

      {/* AI Agent Panel */}
      <AiAgent />

      {/* Settings Modal */}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
};

export default Dashboard;
