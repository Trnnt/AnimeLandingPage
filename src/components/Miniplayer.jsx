import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Maximize2, X, Film } from 'lucide-react';
import './Miniplayer.css';

const Miniplayer = ({ videoSrc }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMinimized, setIsMinimized] = useState(true);
    const videoRef = useRef(null);

    const togglePlay = () => {
        if (!videoRef.current) return;
        if (isPlaying) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="miniplayer-container">
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="miniplayer-trigger glass"
                        onClick={() => setIsOpen(true)}
                        whileHover={{ scale: 1.1 }}
                    >
                        <Film size={24} />
                        <span className="live-tag">LIVE TRAILER</span>
                    </motion.button>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        className={`miniplayer-window glass ${isMinimized ? 'minimized' : 'expanded'}`}
                    >
                        <div className="miniplayer-header">
                            <span className="title">GLOBAL BROADCAST: TRAILER</span>
                            <div className="controls">
                                <button onClick={() => setIsMinimized(!isMinimized)}><Maximize2 size={16} /></button>
                                <button onClick={() => setIsOpen(false)}><X size={16} /></button>
                            </div>
                        </div>

                        <div className="video-wrap">
                            <video
                                ref={videoRef}
                                src={videoSrc}
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                            <div className="video-overlay" onClick={togglePlay}>
                                {!isPlaying && <Play size={40} fill="white" />}
                            </div>
                        </div>

                        <div className="player-footer">
                            <button className="play-toggle" onClick={togglePlay}>
                                {isPlaying ? <Pause size={18} fill="white" /> : <Play size={18} fill="white" />}
                            </button>
                            <div className="progress-bar">
                                <motion.div
                                    className="progress-fill"
                                    animate={{ width: isPlaying ? "100%" : "0%" }}
                                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Miniplayer;
