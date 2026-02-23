import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import './Trailer.css';

const Trailer = ({ videoSrc }) => {
    return (
        <section className="trailer-section section-padding">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="trailer-header"
                >
                    <span className="subtitle">Official Reveal</span>
                    <h2>World in Motion</h2>
                    <div className="accent-line"></div>
                </motion.div>

                <motion.div
                    className="trailer-container glass"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="video-viewport">
                        <video
                            src={videoSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                        <div className="video-glow"></div>
                        <div className="overlay-content">
                            <motion.div
                                className="play-hint"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Play size={60} fill="var(--accent-blue)" />
                            </motion.div>
                            <p>ENJOY THE CINEMATIC EXPERIENCE</p>
                        </div>
                    </div>
                </motion.div>

                <div className="trailer-footer">
                    <p className="broadcast-msg">Currently broadcasting the Tempest Chronicles Trailer #01</p>
                </div>
            </div>
        </section>
    );
};

export default Trailer;
