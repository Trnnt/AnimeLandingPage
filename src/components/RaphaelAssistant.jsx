import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, X, Zap, Shield, Database, Activity } from 'lucide-react';
import './RaphaelAssistant.css';

const RaphaelAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [activeLore, setActiveLore] = useState(null);

    const insights = [
        { label: "Analysis", text: "Individual: Rimuru Tempest. Species: Demon Slime. Threat Level: Special S Rank.", icon: <Cpu size={18} /> },
        { label: "Skill detected", text: "Ultimate Skill [Raphael] is managing all magical circuits and site stability.", icon: <Zap size={18} /> },
        { label: "Territory Info", text: "Jura Tempest Federation is currently at 98% efficiency. All citizens reported safe.", icon: <Shield size={18} /> },
        { label: "Magicule Density", text: "Atmospheric magicule levels are optimal for high-tier monsters.", icon: <Activity size={18} /> },
        { label: "Archive Data", text: "Veldora the Storm Dragon's status: Sealed (Infinite Prison). Core stable.", icon: <Database size={18} /> }
    ];

    const runAnalysis = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            setIsAnalyzing(false);
            setActiveLore(insights[Math.floor(Math.random() * insights.length)]);
        }, 1500);
    };

    useEffect(() => {
        if (isOpen && !activeLore) {
            runAnalysis();
        }
    }, [isOpen]);

    return (
        <div className="raphael-system">
            {/* Floating FAB */}
            <motion.button
                className={`raphael-fab ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <div className="fab-inner">
                    <div className="hex-border"></div>
                    <Cpu size={24} color={isOpen ? '#fff' : '#00f2ff'} />
                </div>
                <div className="ping-effect"></div>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 50, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 50, scale: 0.9 }}
                        className="raphael-panel glass"
                    >
                        <header>
                            <div className="system-status">
                                <span className="status-dot"></span>
                                <span className="status-text">SYSTEM: GREAT SAGE (RAPHAEL)</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="close-panel">
                                <X size={20} />
                            </button>
                        </header>

                        <div className="analysis-window">
                            {isAnalyzing ? (
                                <div className="scanning-ui">
                                    <div className="scan-line"></div>
                                    <div className="scrolling-bytes">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i}>01011001 11001010 00110101</span>
                                        ))}
                                    </div>
                                    <p className="analyzing-text">COMPUTING PATHS...</p>
                                </div>
                            ) : activeLore ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="lore-display"
                                >
                                    <div className="lore-header">
                                        {activeLore.icon}
                                        <span>{activeLore.label}</span>
                                    </div>
                                    <p>{activeLore.text}</p>
                                    <button className="rerun-btn" onClick={runAnalysis}>RE-ANALYZE</button>
                                </motion.div>
                            ) : null}
                        </div>

                        <div className="hex-grid-bg"></div>
                        <div className="footer-stats">
                            <div className="stat">
                                <label>CPU</label>
                                <span>99%</span>
                            </div>
                            <div className="stat">
                                <label>MP</label>
                                <span>MAX</span>
                            </div>
                            <div className="stat">
                                <label>VER</label>
                                <span>[UL-SKL]</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RaphaelAssistant;
