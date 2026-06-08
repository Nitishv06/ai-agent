import React, { useEffect, useState } from 'react';
import { Cloud, CloudRain, Sun, Wind, Droplets } from 'lucide-react';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  // Default to Hyderabad, India
  const lat = 17.3850;
  const lon = 78.4867;

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`);
        const data = await res.json();
        setWeather(data.current);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch weather", err);
        setLoading(false);
      }
    };
    
    fetchWeather();
    const interval = setInterval(fetchWeather, 15 * 60 * 1000); // 15 mins
    return () => clearInterval(interval);
  }, []);

  // WMO Weather interpretation
  const getWeatherIcon = (code) => {
    if (code <= 3) return <Sun size={48} color="#FFD700" />;
    if (code <= 69) return <CloudRain size={48} color="#00f0ff" />;
    return <Cloud size={48} color="#94a3b8" />;
  };

  const getWeatherText = (code) => {
    if (code === 0) return 'Clear Sky';
    if (code <= 3) return 'Partly Cloudy';
    if (code <= 49) return 'Foggy';
    if (code <= 69) return 'Rainy';
    if (code <= 79) return 'Snow';
    return 'Overcast';
  };

  return (
    <div className="glass-panel glass-panel-interactive p-6 flex flex-col justify-between" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>Hyderabad Weather</h3>
        {weather && getWeatherIcon(weather.weather_code)}
      </div>
      
      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
      ) : weather ? (
        <>
          <div>
            <h2 style={{ fontSize: '3rem', margin: 0, fontWeight: 'bold' }}>
              {Math.round(weather.temperature_2m)}°<span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>C</span>
            </h2>
            <p style={{ margin: '0.5rem 0', fontSize: '1.1rem', color: 'var(--accent-cyan)' }}>
              {getWeatherText(weather.weather_code)}
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--surface-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Wind size={18} color="var(--text-secondary)" />
              <span style={{ color: 'var(--text-secondary)' }}>{weather.wind_speed_10m} km/h</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Droplets size={18} color="var(--text-secondary)" />
              <span style={{ color: 'var(--text-secondary)' }}>{weather.relative_humidity_2m}%</span>
            </div>
          </div>
        </>
      ) : (
        <div style={{ color: 'var(--danger)' }}>Failed to load data</div>
      )}
    </div>
  );
};

export default WeatherWidget;
