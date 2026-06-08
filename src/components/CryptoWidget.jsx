import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Bitcoin } from 'lucide-react';

const CryptoWidget = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCrypto = async () => {
      try {
        const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=inr&include_24hr_change=true');
        const json = await res.json();
        setData(json);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch crypto", err);
        setLoading(false);
      }
    };
    
    fetchCrypto();
    const interval = setInterval(fetchCrypto, 60 * 1000); // 1 min
    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumSignificantDigits: 7 }).format(price);
  };

  const coins = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', color: '#F7931A' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', color: '#627EEA' },
    { id: 'solana', name: 'Solana', symbol: 'SOL', color: '#14F195' }
  ];

  return (
    <div className="glass-panel glass-panel-interactive" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Bitcoin color="var(--accent-purple)" />
        <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>Markets</h3>
      </div>
      
      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {coins.map((coin) => {
            const coinData = data[coin.id];
            if (!coinData) return null;
            
            const isPositive = coinData.inr_24h_change >= 0;
            
            return (
              <div key={coin.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: coin.color }} />
                  <div>
                    <h4 style={{ margin: 0 }}>{coin.symbol}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{coin.name}</span>
                  </div>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 'bold' }}>{formatPrice(coinData.inr)}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: isPositive ? 'var(--success)' : 'var(--danger)', fontSize: '0.85rem' }}>
                    {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(coinData.inr_24h_change).toFixed(2)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CryptoWidget;
