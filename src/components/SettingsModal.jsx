import React from 'react';
import { useStore } from '../store/useStore';
import { X, Key, User } from 'lucide-react';

const SettingsModal = ({ onClose }) => {
  const { geminiApiKey, setGeminiApiKey, userName, setUserName } = useStore();

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(5px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 100
    }}>
      <div className="glass-panel" style={{
        width: '100%', maxWidth: '500px', padding: '2rem',
        position: 'relative', background: '#0b0f19'
      }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', color: 'var(--text-secondary)' }}
        >
          <X />
        </button>
        
        <h2 style={{ margin: '0 0 2rem 0' }}>Dashboard Settings</h2>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
            <User size={18} />
            Your Name
          </label>
          <input 
            type="text" 
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="John Doe"
            style={{
              width: '100%', padding: '0.75rem', borderRadius: '8px',
              border: '1px solid var(--surface-border)', background: 'rgba(255,255,255,0.05)',
              color: 'white'
            }}
          />
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
            <Key size={18} />
            Gemini API Key
          </label>
          <input 
            type="password" 
            value={geminiApiKey}
            onChange={(e) => setGeminiApiKey(e.target.value)}
            placeholder="AIzaSy..."
            style={{
              width: '100%', padding: '0.75rem', borderRadius: '8px',
              border: '1px solid var(--surface-border)', background: 'rgba(255,255,255,0.05)',
              color: 'white'
            }}
          />
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Required for the AI Agent to function. Stored securely in your browser's local storage.
          </p>
        </div>

        <button 
          onClick={onClose}
          style={{
            width: '100%', padding: '0.75rem', borderRadius: '8px',
            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
            color: 'white', fontWeight: 'bold', border: 'none'
          }}
        >
          Save & Close
        </button>
      </div>
    </div>
  );
};

export default SettingsModal;
