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
        <>
            <style jsx global>{`
        /* Styles from sporty_lander.html */
        html { box-sizing: border-box; }
        *, *:before, *:after { box-sizing: inherit; margin: 0; padding: 0; }
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: #fff5f0;
            background: linear-gradient(135deg, #0a1f0f 0%, #1a0a0f 50%, #000000 100%);
            position: relative;
            overflow-x: hidden;
        }

        /* Animated background elements */
        .bg-decoration { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
        .glow-orb { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.15; animation: float 8s ease-in-out infinite; }
        .glow-orb.orb-1 { width: 400px; height: 400px; background: #00ff88; top: -10%; left: -5%; animation-delay: 0s; }
        .glow-orb.orb-2 { width: 300px; height: 300px; background: #ff6b8a; bottom: -5%; right: -5%; animation-delay: 2s; }
        @keyframes float { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(20px, -20px) scale(1.1); } }

        /* Main container */
        .container { position: relative; z-index: 10; max-width: 480px; width: 90%; margin: 20px auto; }

        /* Brand */
        .brand { text-align: center; margin-bottom: 24px; }
        .brand-text { font-size: 16px; font-weight: 600; letter-spacing: 2px; background: linear-gradient(90deg, #00ff88, #ff6b8a); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; text-transform: uppercase; }

        /* Main card */
        .card { background: rgba(15, 25, 20, 0.85); border-radius: 24px; padding: 48px 32px 36px; text-align: center; border: 1px solid rgba(100, 255, 180, 0.2); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 80px rgba(0, 255, 136, 0.1), 0 0 60px rgba(255, 107, 138, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); position: relative; overflow: hidden; }
        .card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, #00ff88, #ff6b8a, transparent); opacity: 0.6; }

        /* Bonus badge */
        .bonus-badge { display: inline-block; background: linear-gradient(135deg, #00ff88, #ff6b8a); color: #0a0a0a; padding: 8px 20px; border-radius: 20px; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 20px; box-shadow: 0 4px 16px rgba(0, 255, 136, 0.3), 0 4px 16px rgba(255, 107, 138, 0.2); }

        /* Title */
        .title { font-size: 36px; font-weight: 800; line-height: 1.2; margin-bottom: 12px; background: linear-gradient(135deg, #ffffff, #d4fce4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .amount { background: linear-gradient(135deg, #00ff88, #ff6b8a); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; font-size: 48px; display: block; margin: 8px 0; text-shadow: 0 0 40px rgba(0, 255, 136, 0.4); filter: drop-shadow(0 0 20px rgba(255, 107, 138, 0.3)); }

        /* Subtitle */
        .subtitle { font-size: 16px; color: #e0f5ed; margin-bottom: 28px; line-height: 1.5; }
        .subtitle strong { background: linear-gradient(135deg, #00ff88, #ff6b8a); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; font-weight: 700; }

        /* CTA Button */
        .cta { display: block; width: 100%; padding: 18px 32px; border-radius: 12px; border: none; font-size: 17px; font-weight: 700; cursor: pointer; color: #0a0a0a; background: linear-gradient(135deg, #00ff88, #ff6b8a); box-shadow: 0 8px 24px rgba(0, 255, 136, 0.35), 0 8px 24px rgba(255, 107, 138, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.4); transition: all 0.2s ease; text-transform: uppercase; letter-spacing: 0.5px; position: relative; overflow: hidden; }
        .cta::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent); transition: left 0.5s; }
        .cta:hover::before { left: 100%; }
        .cta:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(0, 255, 136, 0.5), 0 12px 32px rgba(255, 107, 138, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.5); }
        .cta:active { transform: translateY(0); }

        /* Trust indicators */
        .trust-bar { display: flex; justify-content: center; gap: 24px; margin-top: 28px; padding-top: 24px; border-top: 1px solid rgba(100, 255, 180, 0.15); font-size: 11px; color: #b8e6d0; flex-wrap: wrap; }
        .trust-item { display: flex; align-items: center; gap: 6px; }
        .trust-icon { width: 16px; height: 16px; background: linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(255, 107, 138, 0.2)); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; }

        /* Terms & Footer */
        .terms { margin-top: 24px; font-size: 12px; color: #8bc5a9; line-height: 1.6; }
        .terms a { background: linear-gradient(135deg, #00ff88, #ff6b8a); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; text-decoration: none; border-bottom: 1px solid rgba(100, 255, 180, 0.3); }
        .terms a:hover { border-bottom-color: #00ff88; }
        .footer { margin-top: 32px; text-align: center; font-size: 11px; letter-spacing: 1.5px; color: rgba(255, 255, 255, 0.4); text-transform: uppercase; }

        /* Aviator Graph Animation */
        .aviator-container { position: relative; width: 100%; height: 180px; margin: 24px 0; background: rgba(0, 0, 0, 0.3); border-radius: 16px; overflow: hidden; border: 1px solid rgba(100, 255, 180, 0.2); box-shadow: inset 0 0 30px rgba(0, 255, 136, 0.05), inset 0 0 30px rgba(255, 107, 138, 0.05); }
        .graph-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(0, 255, 136, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 136, 0.08) 1px, transparent 1px); background-size: 30px 30px; opacity: 0.4; }
        .multiplier-display { position: absolute; top: 16px; left: 50%; transform: translateX(-50%); font-size: 32px; font-weight: 800; background: linear-gradient(135deg, #00ff88, #ff6b8a); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; filter: drop-shadow(0 0 20px rgba(0, 255, 136, 0.5)) drop-shadow(0 0 20px rgba(255, 107, 138, 0.3)); z-index: 10; animation: multiplierPulse 2s ease-in-out infinite; }
        @keyframes multiplierPulse { 0%, 100% { transform: translateX(-50%) scale(1); } 50% { transform: translateX(-50%) scale(1.1); } }
        .curve-path { fill: none; stroke: #00ff88; stroke-width: 3; filter: drop-shadow(0 0 8px rgba(0, 255, 136, 0.6)) drop-shadow(0 0 6px rgba(255, 107, 138, 0.4)); animation: drawPath 3s ease-in-out infinite; }
        .curve-fill { fill: url(#curveGradient); opacity: 0.2; animation: drawPath 3s ease-in-out infinite; }
        @keyframes drawPath { 0% { stroke-dasharray: 0 1000; opacity: 0; } 10% { opacity: 1; } 100% { stroke-dasharray: 1000 0; opacity: 1; } }
        .plane { position: absolute; width: 50px; height: 50px; z-index: 5; filter: drop-shadow(0 0 10px rgba(0, 255, 136, 0.5)) drop-shadow(0 0 8px rgba(255, 107, 138, 0.3)); animation: flyPlane 3s ease-in-out infinite; }
        @keyframes flyPlane { 0% { bottom: 20px; left: 0%; transform: rotate(0deg); } 50% { bottom: 120px; left: 50%; transform: rotate(35deg); } 100% { bottom: 140px; left: 95%; transform: rotate(45deg); } }
        .axis-label { position: absolute; font-size: 10px; color: rgba(255, 255, 255, 0.4); text-transform: uppercase; letter-spacing: 1px; }
        .axis-label.x { bottom: 4px; right: 12px; }
        .axis-label.y { top: 8px; left: 8px; }

        @media (max-width: 480px) {
            .card { padding: 36px 24px 28px; }
            .title { font-size: 28px; }
            .amount { font-size: 40px; }
            .aviator-container { height: 140px; }
            .multiplier-display { font-size: 24px; }
            .plane { width: 40px; height: 40px; }
        }
      `}</style>

            <div className="bg-decoration">
                <div className="glow-orb orb-1"></div>
                <div className="glow-orb orb-2"></div>
            </div>

            <div className="container">
                <div className="brand">
                    <div className="brand-text">Welcome Offer</div>
                </div>

                <div className="card">
                    <div className="bonus-badge">Offer ya Kwanza! 🔥</div>

                    <h1 className="title">
                        Get Your
                        <span className="amount">50 KSh</span>
                        Bure Kabisa!
                    </h1>

                    <p className="subtitle">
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
                                    {/* Plane body */}
                                    <path d="M50 28 L58 32 L50 36 L48 34 L40 32 L48 30 Z" fill="#00ff88" />
                                    {/* Wings */}
                                    <path d="M40 32 L32 28 L28 32 L32 36 Z" fill="#ff6b8a" />
                                    {/* Tail */}
                                    <path d="M28 32 L20 30 L18 32 L20 34 Z" fill="#00ff88" />
                                    {/* Window */}
                                    <circle cx="44" cy="32" r="2" fill="#ffffff" opacity="0.8" />
                                    {/* Trail effect */}
                                    <path d="M18 32 L10 31 L8 32 L10 33 Z" fill="#ff6b8a" opacity="0.6" />
                                </g>
                            </svg>
                        </div>

                        <div className="axis-label x">Time</div>
                        <div className="axis-label y">Multiplier</div>
                    </div>

                    <button className="cta" onClick={handleClaim}>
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

                    <div className="terms">
                        Offer ni limited time bro, wachezaji wapya tu. <a href="#terms">Masharti na Conditions</a> zinaapply. Lazima uwe 18+ to play.
                    </div>
                </div>

                <div className="footer">
                    18+ Only · BeGambleAware · Licensed Operator
                </div>
            </div>
        </>
    );
}
