import React, { useState, useEffect } from 'react';
import Head from 'next/head';

export default function QuickPicks() {
  const [selectedPick, setSelectedPick] = useState(null);
  const [priceMove, setPriceMove] = useState(0);
  const [view, setView] = useState('main');
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingPick, setEditingPick] = useState(null);
  const [mounted, setMounted] = useState(false);
  
  const defaultWatchlist = [
    {
      id: 1,
      ticker: "NVDA",
      company: "NVIDIA",
      type: "CALL",
      strike: 950,
      expiry: "Mar 14",
      currentPrice: 875.50,
      premium: 12.50,
      contracts: 1,
      thesis: "Earnings momentum + AI demand. Looking for a push to $950 before expiry.",
      confidence: "HIGH",
    },
    {
      id: 2,
      ticker: "SPY",
      company: "S&P 500 ETF",
      type: "PUT",
      strike: 500,
      expiry: "Mar 14",
      currentPrice: 512.30,
      premium: 3.20,
      contracts: 2,
      thesis: "Hedging against pullback. CPI data coming, could get volatile.",
      confidence: "MEDIUM",
    },
    {
      id: 3,
      ticker: "AAPL",
      company: "Apple Inc",
      type: "CALL",
      strike: 185,
      expiry: "Mar 21",
      currentPrice: 178.25,
      premium: 2.80,
      contracts: 1,
      thesis: "Oversold bounce play. Support at $175 holding strong.",
      confidence: "MEDIUM",
    },
  ];

  const [watchlist, setWatchlist] = useState(defaultWatchlist);
  const [weekLabel, setWeekLabel] = useState("Mar 10, 2025");
  const [subscribers, setSubscribers] = useState([]);

  // =============================================
  // REPLACE THESE WITH YOUR ACTUAL REFERRAL LINKS
  // =============================================
  const AFFILIATE_LINKS = {
    webull: "https://a.webull.com/YOUR_REFERRAL_CODE",
    robinhood: "https://join.robinhood.com/YOUR_REFERRAL_CODE",
  };
  
  // Admin password - CHANGE THIS!
  const ADMIN_PASSWORD = "quickpicks2025";
  // =============================================

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('quickpicks_data');
      if (saved) {
        const data = JSON.parse(saved);
        if (data.watchlist) setWatchlist(data.watchlist);
        if (data.weekLabel) setWeekLabel(data.weekLabel);
        if (data.subscribers) setSubscribers(data.subscribers);
      }
    }
  }, []);

  useEffect(() => {
    if (mounted && typeof window !== 'undefined') {
      localStorage.setItem('quickpicks_data', JSON.stringify({
        watchlist,
        weekLabel,
        subscribers
      }));
    }
  }, [watchlist, weekLabel, subscribers, mounted]);

  const calculatePL = (pick, movePercent) => {
    const newPrice = pick.currentPrice * (1 + movePercent / 100);
    const intrinsicValue = pick.type === "CALL" 
      ? Math.max(0, newPrice - pick.strike)
      : Math.max(0, pick.strike - newPrice);
    const pl = (intrinsicValue - pick.premium) * 100 * pick.contracts;
    return pl;
  };

  const calculateBreakeven = (pick) => {
    return pick.type === "CALL" 
      ? pick.strike + pick.premium
      : pick.strike - pick.premium;
  };

  const formatMoney = (num) => {
    const sign = num >= 0 ? '+' : '';
    return sign + '$' + Math.abs(num).toFixed(0);
  };

  const getConfidenceColor = (conf) => {
    if (conf === "HIGH") return "#22c55e";
    if (conf === "MEDIUM") return "#eab308";
    return "#ef4444";
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribers([...subscribers, { email, date: new Date().toISOString() }]);
      setEmailSubmitted(true);
      setEmail('');
    }
  };

  const handleAdminLogin = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setView('admin');
    } else {
      alert('Wrong password');
    }
  };

  const handleSavePick = (pick) => {
    if (editingPick && editingPick.id) {
      setWatchlist(watchlist.map(p => p.id === pick.id ? pick : p));
    } else {
      setWatchlist([...watchlist, { ...pick, id: Date.now() }]);
    }
    setEditingPick(null);
  };

  const handleDeletePick = (id) => {
    setWatchlist(watchlist.filter(p => p.id !== id));
  };

  if (!mounted) {
    return <div style={{ background: '#0a0a0f', minHeight: '100vh' }} />;
  }

  // Admin Panel
  const AdminPanel = () => (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0a0a0f 100%)',
      fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
      color: '#e2e8f0',
      padding: '20px',
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '24px', color: '#22c55e', margin: 0 }}>⚡ Admin Panel</h1>
          <button
            onClick={() => { setView('main'); setIsAdmin(false); }}
            style={{
              padding: '8px 16px',
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            ← Back to Site
          </button>
        </div>

        <div style={{
          background: 'rgba(30, 30, 45, 0.8)',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px',
        }}>
          <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '8px' }}>
            Week Label
          </label>
          <input
            type="text"
            value={weekLabel}
            onChange={(e) => setWeekLabel(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '14px',
            }}
            placeholder="e.g., Mar 10, 2025"
          />
        </div>

        <div style={{
          background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.05))',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px',
          border: '1px solid rgba(34, 197, 94, 0.2)',
        }}>
          <div style={{ fontSize: '12px', color: '#22c55e', marginBottom: '4px' }}>EMAIL SUBSCRIBERS</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#fff' }}>{subscribers.length}</div>
          {subscribers.length > 0 && (
            <details style={{ marginTop: '12px' }}>
              <summary style={{ cursor: 'pointer', fontSize: '12px', color: '#64748b' }}>View list</summary>
              <div style={{ marginTop: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                {subscribers.map((s, i) => (
                  <div key={i} style={{ fontSize: '11px', color: '#94a3b8', padding: '4px 0' }}>
                    {s.email}
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>

        <button
          onClick={() => setEditingPick({
            ticker: '',
            company: '',
            type: 'CALL',
            strike: 0,
            expiry: '',
            currentPrice: 0,
            premium: 0,
            contracts: 1,
            thesis: '',
            confidence: 'MEDIUM',
          })}
          style={{
            width: '100%',
            padding: '14px',
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            border: 'none',
            borderRadius: '10px',
            color: '#000',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            marginBottom: '20px',
          }}
        >
          + Add New Pick
        </button>

        {editingPick && (
          <div style={{
            background: 'rgba(30, 30, 45, 0.95)',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '20px',
            border: '1px solid rgba(34, 197, 94, 0.3)',
          }}>
            <h3 style={{ fontSize: '16px', color: '#22c55e', marginBottom: '16px' }}>
              {editingPick.id ? 'Edit Pick' : 'New Pick'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { key: 'ticker', label: 'Ticker', type: 'text', placeholder: 'NVDA' },
                { key: 'company', label: 'Company', type: 'text', placeholder: 'NVIDIA' },
                { key: 'strike', label: 'Strike', type: 'number', placeholder: '950' },
                { key: 'expiry', label: 'Expiry', type: 'text', placeholder: 'Mar 14' },
                { key: 'currentPrice', label: 'Current Price', type: 'number', placeholder: '875.50' },
                { key: 'premium', label: 'Premium', type: 'number', placeholder: '12.50' },
                { key: 'contracts', label: 'Contracts', type: 'number', placeholder: '1' },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '4px' }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={editingPick[field.key] || ''}
                    onChange={(e) => setEditingPick({
                      ...editingPick,
                      [field.key]: field.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value
                    })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '13px',
                    }}
                    placeholder={field.placeholder}
                  />
                </div>
              ))}
              <div>
                <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '4px' }}>Type</label>
                <select
                  value={editingPick.type}
                  onChange={(e) => setEditingPick({ ...editingPick, type: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '6px',
                    color: '#fff',
                    fontSize: '13px',
                  }}
                >
                  <option value="CALL">CALL</option>
                  <option value="PUT">PUT</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '4px' }}>Confidence</label>
                <select
                  value={editingPick.confidence}
                  onChange={(e) => setEditingPick({ ...editingPick, confidence: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '6px',
                    color: '#fff',
                    fontSize: '13px',
                  }}
                >
                  <option value="HIGH">HIGH</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="LOW">LOW</option>
                </select>
              </div>
            </div>
            <div style={{ marginTop: '12px' }}>
              <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '4px' }}>Thesis</label>
              <textarea
                value={editingPick.thesis || ''}
                onChange={(e) => setEditingPick({ ...editingPick, thesis: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px',
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '6px',
                  color: '#fff',
                  fontSize: '13px',
                  minHeight: '80px',
                  resize: 'vertical',
                }}
                placeholder="Why this trade?"
              />
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button
                onClick={() => handleSavePick(editingPick)}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#22c55e',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#000',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                Save
              </button>
              <button
                onClick={() => setEditingPick(null)}
                style={{
                  padding: '12px 20px',
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <h3 style={{ fontSize: '14px', color: '#64748b', marginBottom: '12px' }}>CURRENT WATCHLIST</h3>
        {watchlist.map(pick => (
          <div
            key={pick.id}
            style={{
              background: 'rgba(30, 30, 45, 0.8)',
              borderRadius: '10px',
              padding: '14px',
              marginBottom: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <span style={{ fontSize: '16px', fontWeight: '600', color: '#fff' }}>{pick.ticker}</span>
              <span style={{
                marginLeft: '8px',
                padding: '2px 8px',
                background: pick.type === 'CALL' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                color: pick.type === 'CALL' ? '#22c55e' : '#ef4444',
                borderRadius: '4px',
                fontSize: '11px',
              }}>
                {pick.type}
              </span>
              <span style={{ marginLeft: '8px', fontSize: '12px', color: '#64748b' }}>
                ${pick.strike} • {pick.expiry}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setEditingPick(pick)}
                style={{
                  padding: '6px 12px',
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#fff',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDeletePick(pick.id)}
                style={{
                  padding: '6px 12px',
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#ef4444',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (view === 'admin' && isAdmin) {
    return <AdminPanel />;
  }

  return (
    <>
      <Head>
        <title>Quick Picks - Weekly Options Watchlist</title>
        <meta name="description" content="Free weekly options watchlist with plain-English explanations. Made for beginners." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      
      <style jsx global>{`
        * {
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }
        body {
          margin: 0;
          padding: 0;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          background: #fff;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0a0a0f 100%)',
        fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
        color: '#e2e8f0',
      }}>
        {/* Header */}
        <div style={{
          background: 'rgba(0,0,0,0.4)',
          borderBottom: '1px solid rgba(34, 197, 94, 0.2)',
          padding: '20px 16px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backdropFilter: 'blur(20px)',
        }}>
          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)',
              }}>
                ⚡
              </div>
              <div>
                <h1 style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  margin: 0,
                  background: 'linear-gradient(90deg, #22c55e, #4ade80)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  QUICK PICKS
                </h1>
                <p style={{ fontSize: '11px', color: '#64748b', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Weekly Options Watchlist
                </p>
              </div>
            </div>
            <div style={{
              marginTop: '16px',
              padding: '12px',
              background: 'rgba(34, 197, 94, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(34, 197, 94, 0.2)',
            }}>
              <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>
                📅 <span style={{ color: '#22c55e' }}>Week of {weekLabel}</span> • {watchlist.length} setups
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ maxWidth: '500px', margin: '0 auto', padding: '16px' }}>
          
          {/* Email Signup */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.1))',
            borderRadius: '14px',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            padding: '20px',
            marginBottom: '20px',
          }}>
            {!emailSubmitted ? (
              <>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#fff', marginBottom: '6px' }}>
                  🔔 Get picks in your inbox
                </h3>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '14px' }}>
                  New watchlist every Sunday. No spam.
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    style={{
                      flex: 1,
                      padding: '12px 14px',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                  <button
                    onClick={handleEmailSubmit}
                    style={{
                      padding: '12px 20px',
                      background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                      fontWeight: '600',
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    Subscribe
                  </button>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '10px 0' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>✅</div>
                <p style={{ color: '#22c55e', fontWeight: '600', margin: 0 }}>You're in!</p>
              </div>
            )}
          </div>

          {/* Watchlist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {watchlist.map((pick) => (
              <div
                key={pick.id}
                onClick={() => setSelectedPick(selectedPick?.id === pick.id ? null : pick)}
                style={{
                  background: 'rgba(30, 30, 45, 0.8)',
                  borderRadius: '16px',
                  border: selectedPick?.id === pick.id ? '1px solid #22c55e' : '1px solid rgba(255,255,255,0.05)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: selectedPick?.id === pick.id ? '0 0 30px rgba(34, 197, 94, 0.15)' : 'none',
                }}
              >
                <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '24px', fontWeight: '700', color: '#fff' }}>{pick.ticker}</span>
                      <span style={{
                        padding: '4px 10px',
                        background: pick.type === 'CALL' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                        color: pick.type === 'CALL' ? '#22c55e' : '#ef4444',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600',
                      }}>
                        {pick.type}
                      </span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>{pick.company}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase' }}>Confidence</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: getConfidenceColor(pick.confidence) }}>
                      {pick.confidence}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.05)' }}>
                  {[
                    { label: 'Strike', value: `$${pick.strike}` },
                    { label: 'Premium', value: `$${pick.premium}` },
                    { label: 'Expiry', value: pick.expiry },
                  ].map((stat, i) => (
                    <div key={i} style={{ background: 'rgba(30, 30, 45, 0.8)', padding: '12px', textAlign: 'center' }}>
                      <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '4px' }}>{stat.label}</div>
                      <div style={{ fontSize: '15px', fontWeight: '600', color: '#fff' }}>{stat.value}</div>
                    </div>
                  ))}
                </div>

                {selectedPick?.id === pick.id && (
                  <div style={{ padding: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ marginBottom: '20px' }}>
                      <h4 style={{ fontSize: '11px', color: '#22c55e', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                        💡 Why This Trade
                      </h4>
                      <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: '1.6', margin: 0 }}>{pick.thesis}</p>
                    </div>

                    <div style={{
                      background: 'rgba(34, 197, 94, 0.05)',
                      border: '1px solid rgba(34, 197, 94, 0.1)',
                      borderRadius: '12px',
                      padding: '16px',
                      marginBottom: '20px',
                    }}>
                      <h4 style={{ fontSize: '11px', color: '#22c55e', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                        📖 What This Means
                      </h4>
                      <div style={{ fontSize: '13px', color: '#e2e8f0', lineHeight: '1.7' }}>
                        <p style={{ margin: '0 0 12px 0' }}>
                          <strong style={{ color: '#22c55e' }}>You're betting:</strong>{' '}
                          {pick.type === 'CALL' 
                            ? `${pick.ticker} goes ABOVE $${pick.strike} by ${pick.expiry}`
                            : `${pick.ticker} goes BELOW $${pick.strike} by ${pick.expiry}`
                          }
                        </p>
                        <p style={{ margin: '0 0 12px 0' }}>
                          <strong style={{ color: '#22c55e' }}>Cost:</strong> ${(pick.premium * 100 * pick.contracts).toFixed(0)}
                        </p>
                        <p style={{ margin: '0 0 12px 0' }}>
                          <strong style={{ color: '#22c55e' }}>Breakeven:</strong> ${calculateBreakeven(pick).toFixed(2)}
                        </p>
                        <p style={{ margin: 0 }}>
                          <strong style={{ color: '#ef4444' }}>Max loss:</strong> ${(pick.premium * 100 * pick.contracts).toFixed(0)}
                        </p>
                      </div>
                    </div>

                    <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '16px' }}>
                      <h4 style={{ fontSize: '11px', color: '#22c55e', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
                        📊 What If Calculator
                      </h4>
                      <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <span style={{ fontSize: '12px', color: '#64748b' }}>Stock moves:</span>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: priceMove >= 0 ? '#22c55e' : '#ef4444' }}>
                            {priceMove >= 0 ? '+' : ''}{priceMove}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min="-20"
                          max="20"
                          value={priceMove}
                          onChange={(e) => setPriceMove(Number(e.target.value))}
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            width: '100%',
                            height: '8px',
                            borderRadius: '4px',
                            background: 'linear-gradient(to right, #ef4444 0%, #64748b 50%, #22c55e 100%)',
                            WebkitAppearance: 'none',
                            cursor: 'pointer',
                          }}
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', textAlign: 'center' }}>
                          <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '4px' }}>New Price</div>
                          <div style={{ fontSize: '18px', fontWeight: '600', color: '#fff' }}>
                            ${(pick.currentPrice * (1 + priceMove / 100)).toFixed(2)}
                          </div>
                        </div>
                        <div style={{
                          background: calculatePL(pick, priceMove) >= 0 ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                          padding: '12px',
                          borderRadius: '8px',
                          textAlign: 'center',
                          border: `1px solid ${calculatePL(pick, priceMove) >= 0 ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                        }}>
                          <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '4px' }}>Your P&L</div>
                          <div style={{
                            fontSize: '18px',
                            fontWeight: '700',
                            color: calculatePL(pick, priceMove) >= 0 ? '#22c55e' : '#ef4444',
                          }}>
                            {formatMoney(calculatePL(pick, priceMove))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedPick?.id !== pick.id && (
                  <div style={{
                    padding: '12px 16px',
                    borderTop: '1px solid rgba(255,255,255,0.03)',
                    textAlign: 'center',
                    fontSize: '11px',
                    color: '#64748b',
                  }}>
                    Tap for breakdown →
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Broker CTA */}
          <div style={{
            marginTop: '32px',
            background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.05))',
            borderRadius: '16px',
            border: '1px solid rgba(34, 197, 94, 0.2)',
            padding: '24px',
            textAlign: 'center',
          }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#fff', marginBottom: '8px' }}>
              Ready to trade?
            </h3>
            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '20px' }}>
              Get free stocks when you sign up:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a
                href={AFFILIATE_LINKS.webull}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '14px 24px',
                  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                  color: '#000',
                  textDecoration: 'none',
                  borderRadius: '10px',
                  fontWeight: '600',
                  fontSize: '14px',
                }}
              >
                Get Webull → Free Stocks
              </a>
              <a
                href={AFFILIATE_LINKS.robinhood}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '14px 24px',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '10px',
                  fontWeight: '600',
                  fontSize: '14px',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                Get Robinhood → Free Stock
              </a>
            </div>
          </div>

          {/* Disclaimer */}
          <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(0,0,0,0.3)', borderRadius: '10px' }}>
            <p style={{ fontSize: '10px', color: '#64748b', lineHeight: '1.6', margin: 0, textAlign: 'center' }}>
              ⚠️ <strong>Not financial advice.</strong> Educational only. Options = risk. Trade what you can lose.
            </p>
          </div>

          {/* Footer */}
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p style={{ fontSize: '11px', color: '#475569', marginBottom: '16px' }}>
              Made with ⚡ by a 20-year-old figuring it out
            </p>
            {!isAdmin && (
              <div>
                <button
                  onClick={() => setView(view === 'adminLogin' ? 'main' : 'adminLogin')}
                  style={{ background: 'none', border: 'none', color: '#334155', fontSize: '10px', cursor: 'pointer' }}
                >
                  •••
                </button>
                {view === 'adminLogin' && (
                  <div style={{ marginTop: '12px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    <input
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Password"
                      style={{
                        padding: '8px 12px',
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '6px',
                        color: '#fff',
                        fontSize: '12px',
                        width: '120px',
                      }}
                    />
                    <button
                      onClick={handleAdminLogin}
                      style={{
                        padding: '8px 16px',
                        background: '#22c55e',
                        border: 'none',
                        borderRadius: '6px',
                        color: '#000',
                        fontSize: '12px',
                        cursor: 'pointer',
                      }}
                    >
                      Go
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
