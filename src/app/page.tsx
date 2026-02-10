'use client';

import { useEffect, useState } from 'react';

export default function Home() {
    const [multiplier, setMultiplier] = useState(1.00);

    useEffect(() => {
        // 1. Initial Visit Tracking
        fetch('/api/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'visit' })
        }).catch(e => console.error(e));

        // 2. Multiplier Animation Logic
        let currentMult = 1.00;
        let growing = true;

        const interval = setInterval(() => {
            if (growing) {
                currentMult += 0.01;
                if (Math.random() > 0.99 && currentMult > 2.0) {
                    // Random crash simulation reset
                    currentMult = 1.00;
                }
            }
            setMultiplier(currentMult);
        }, 100);

        return () => clearInterval(interval);
    }, []);

    const handleClaim = () => {
        // Track Click
        fetch('/api/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'click' })
        }).catch(e => console.error(e));

        // Redirect
        window.location.href = "https://boompesa.com";
    };

    return (
        <div className="lander-body">
            <div className="bg-decoration">
                <div className="glow-orb orb-1"></div>
                <div className="glow-orb orb-2"></div>
            </div>

            <div className="lander-container">
                <div className="brand">
                    <div className="brand-text">Welcome Offer</div>
                </div>

                <div className="lander-card">
                    <div className="bonus-badge">Offer ya Kwanza! 🔥</div>

                    <h1 className="lander-title">
                        Get Your
                        <span className="lander-amount">50 KSh</span>
                        Bure Kabisa!
                    </h1>

                    <p className="lander-subtitle">
                        Anza kucheza na doh bure. Prizes hadi <strong>5 Million KSh</strong> zinakungoja bana!
                    </p>

                    {/* Aviator Graph Visualization */}
                    <div className="aviator-container">
                        <div className="graph-grid"></div>
                        <div className="multiplier-display">{multiplier.toFixed(2)}x</div>

                        <svg className="graph-path" viewBox="0 0 400 140" preserveAspectRatio="none" style={{ position: 'absolute', bottom: '20px', left: 0, width: '100%', height: '140px' }}>
                            <defs>
                                <linearGradient id="curveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" style={{ stopColor: '#00ff88', stopOpacity: 0.3 }} />
                                    <stop offset="100%" style={{ stopColor: '#ff6b8a', stopOpacity: 0.1 }} />
                                </linearGradient>
                            </defs>
                            <path className="curve-fill" d="M 0 140 Q 100 140, 200 80 T 400 20 L 400 140 Z" />
                            <path className="curve-path" d="M 0 140 Q 100 140, 200 80 T 400 20" strokeDasharray="1000" strokeDashoffset="1000" />
                        </svg>

                        <div className="plane">
                            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
                                <g>
                                    <path d="M50 28 L58 32 L50 36 L48 34 L40 32 L48 30 Z" fill="#00ff88" />
                                    <path d="M40 32 L32 28 L28 32 L32 36 Z" fill="#ff6b8a" />
                                    <path d="M28 32 L20 30 L18 32 L20 34 Z" fill="#00ff88" />
                                    <circle cx="44" cy="32" r="2" fill="#ffffff" opacity="0.8" />
                                    <path d="M18 32 L10 31 L8 32 L10 33 Z" fill="#ff6b8a" opacity="0.6" />
                                </g>
                            </svg>
                        </div>

                        <div className="axis-label x">Time</div>
                        <div className="axis-label y">Multiplier</div>
                    </div>

                    <button className="lander-cta" onClick={handleClaim}>
                        Claim Your 50 KSh Now 💰
                    </button>

                    <div className="trust-bar">
                        <div className="trust-item">
                            <div className="trust-icon">🔒</div>
                            <span>Secure</span>
                        </div>
                        <div className="trust-item">
                            <div className="trust-icon">⚡</div>
                            <span>Instant</span>
                        </div>
                        <div className="trust-item">
                            <div className="trust-icon">✓</div>
                            <span>Licensed</span>
                        </div>
                    </div>

                    <div className="lander-terms">
                        Offer ni limited time bro, wachezaji wapya tu. <a href="#terms">Masharti na Conditions</a> zinaapply. Lazima uwe 18+ to play.
                    </div>
                </div>

                <div className="lander-footer">
                    18+ Only · BeGambleAware · Licensed Operator
                </div>
            </div>
        </div>
    );
}
