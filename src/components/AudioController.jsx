import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './AudioController.css';

const AudioController = ({ audioSrc }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const audioRef = useRef(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.4; // Set a default comfortable volume
        }
    }, []);

    const togglePlay = () => {
        if (!audioRef.current) return;

        if (isMuted) {
            audioRef.current.play().catch(err => console.log("User interaction required for audio:", err));
            setIsMuted(false);
            setIsPlaying(true);
        } else {
            audioRef.current.pause();
            setIsMuted(true);
            setIsPlaying(false);
        }
    };

    return (
        <div className="audio-controller">
            <audio
                ref={audioRef}
                src={audioSrc}
                loop
            />
            <motion.button
                className={`audio-toggle-btn ${!isMuted ? 'active' : ''}`}
                onClick={togglePlay}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
            >
                <AnimatePresence mode="wait">
                    {isMuted ? (
                        <motion.div
                            key="muted"
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                        >
                            <VolumeX size={24} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="unmuted"
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                        >
                            <Volume2 size={24} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {!isMuted && (
                    <span className="audio-bars">
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </span>
                )}
            </motion.button>
        </div>
    );
};

export default AudioController;
