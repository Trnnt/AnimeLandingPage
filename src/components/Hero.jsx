import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { Play, Shield, Zap, Wind } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    // Scroll-triggered entry animations
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
    const scale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);
    const yPos = useTransform(scrollYProgress, [0, 0.3], [100, 0]);

    // Parallax layers movement
    const charX = useTransform(mouseXSpring, [-0.5, 0.5], ["10px", "-10px"]);
    const charY = useTransform(mouseYSpring, [-0.5, 0.5], ["10px", "-10px"]);
    const textX = useTransform(mouseXSpring, [-0.5, 0.5], ["-20px", "20px"]);
    const textY = useTransform(mouseYSpring, [-0.5, 0.5], ["-20px", "20px"]);

    const handleMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section ref={containerRef} className="hero-3d-section">
            <motion.div
                className="container"
                style={{ opacity, scale, y: yPos }}
            >
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="hero-subtitle"
                    >
                        THE CHRONICLES OF TEMPEST
                    </motion.h2>
                </div>

                <motion.div
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        rotateY,
                        rotateX,
                        transformStyle: "preserve-3d",
                    }}
                    className="hero-card-3d"
                >
                    <motion.div
                        style={{
                            transform: "translateZ(100px)",
                            transformStyle: "preserve-3d",
                            x: textX,
                            y: textY
                        }}
                        className="card-inner"
                    >
                        <div className="hero-text-overlay">
                            <motion.div
                                className="hero-badge"
                                whileHover={{ scale: 1.1, backgroundColor: "rgba(244, 117, 33, 0.2)" }}
                            >
                                <Wind size={14} style={{ marginRight: '6px' }} />
                                Great Jura Forest
                            </motion.div>
                            <h1 className="hero-title-main">RIMURU <br /><span className="text-gradient">TEMPEST</span></h1>
                            <p className="hero-p">
                                Embark on the epic journey of a slime who defied fate.
                                Master of magic, leader of monsters, and friend to all.
                            </p>
                            <div className="hero-stats">
                                <div className="stat-item">
                                    <Shield size={20} color="#f47521" />
                                    <span>Ultimate Defense</span>
                                </div>
                                <div className="stat-item">
                                    <Zap size={20} color="#00bfff" />
                                    <span>Infinite Mana</span>
                                </div>
                            </div>
                            <button className="watch-btn">
                                <Play size={18} fill="currentColor" /> ENTER TEMPEST
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        className="character-layer"
                        style={{
                            transform: "translateZ(60px)",
                            x: charX,
                            y: charY
                        }}
                    >
                        <img
                            src="https://www.pngmart.com/files/13/That-Time-I-Got-Reincarnated-As-A-Slime-Rimuru-Tempest-PNG-Image.png"
                            alt="Rimuru"
                            className="main-char-img"
                            onError={(e) => {
                                e.target.src = "https://pngimg.com/uploads/slime/small/slime_PNG15.png";
                            }}
                        />
                    </motion.div>

                    <div className="bg-layer">
                        <div className="background-artwork" />
                        <div className="bg-glow" />
                        <div className="bg-grid" />
                    </div>

                    <div className="card-border" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
