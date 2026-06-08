import React, { useEffect, useState } from 'react';
import { Activity, Battery, Wifi, Cpu } from 'lucide-react';

const SystemMonitor = () => {
  const [metrics, setMetrics] = useState({
    battery: null,
    network: null,
    memory: null
  });

  useEffect(() => {
    let batteryLevel = null;
    let isCharging = false;
    
    const updateMetrics = async () => {
      // Battery
      if ('getBattery' in navigator) {
        try {
          const battery = await navigator.getBattery();
          batteryLevel = Math.round(battery.level * 100);
          isCharging = battery.charging;
          
          battery.addEventListener('levelchange', () => {
            setMetrics(m => ({ ...m, battery: { level: Math.round(battery.level * 100), charging: battery.charging } }));
          });
        } catch(e) {}
      }
      
      // Network
      let network = 'Unknown';
      if ('connection' in navigator) {
        network = navigator.connection.effectiveType || 'Unknown';
      }
      
      // Memory
      let memory = navigator.deviceMemory || 'Unknown';
      
      setMetrics({
        battery: batteryLevel !== null ? { level: batteryLevel, charging: isCharging } : null,
        network,
        memory
      });
    };
    
    updateMetrics();
  }, []);

  return (
    <div className="glass-panel glass-panel-interactive" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Activity color="var(--success)" />
        <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>System Specs</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', flex: 1, justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
            <Battery size={20} color={metrics.battery?.charging ? "var(--success)" : "var(--accent-cyan)"} />
            <span>Battery</span>
          </div>
          <span style={{ fontWeight: 'bold' }}>
            {metrics.battery ? `${metrics.battery.level}% ${metrics.battery.charging ? '⚡' : ''}` : 'N/A'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
            <Wifi size={20} />
            <span>Network</span>
          </div>
          <span style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
            {metrics.network || 'Online'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
            <Cpu size={20} />
            <span>Device Memory</span>
          </div>
          <span style={{ fontWeight: 'bold' }}>
            {metrics.memory !== 'Unknown' ? `~${metrics.memory} GB` : 'N/A'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SystemMonitor;
