import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './Intro.css';

const Intro = () => {
    const { scrollY } = useScroll();

    // Transitions based on scroll
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const scale = useTransform(scrollY, [0, 400], [1, 1.1]);
    const titleY = useTransform(scrollY, [0, 400], [0, -100]);

    return (
        <motion.section className="intro" style={{ opacity }}>
            <motion.div
                className="intro-bg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 2, ease: "easeOut" }}
                style={{ scale }}
            >
                <div className="clouds-overlay"></div>
                <div className="intro-artwork"></div>
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="intro-video"
                    poster="https://images4.alphacoders.com/978/978625.jpg"
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-particles-of-light-on-a-dark-background-2337-large.mp4" type="video/mp4" />
                </video>
                <div className="vignette"></div>
            </motion.div>

            <div className="intro-content">
                <motion.h1
                    className="intro-title reveal-text"
                    initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)", letterSpacing: "5rem" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)", letterSpacing: "2rem" }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    style={{ y: titleY }}
                >
                    TEMPEST
                </motion.h1>

                <motion.div
                    className="scroll-hint"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5, duration: 1 }}
                >
                    <p>SCROLL</p>
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        <ChevronDown size={32} color="#00bfff" />
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Intro;
