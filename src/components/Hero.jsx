import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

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
        <section className="hero-3d-section">
            <div className="container">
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
                    <div style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }} className="card-inner">
                        <div className="hero-text-overlay">
                            <span className="hero-badge">Great Jura Forest</span>
                            <h1 className="hero-title-main">RIMURU <span className="text-gradient">TEMPEST</span></h1>
                            <p className="hero-p">
                                From a simple slime to the leader of a nation. Rimuru builds a legacy
                                where monsters and humans can live together in harmony.
                            </p>
                            <button className="watch-btn">
                                <Play size={18} fill="currentColor" /> WATCH TRAILER
                            </button>
                        </div>
                    </div>

                    <div className="character-layer" style={{ transform: "translateZ(50px)" }}>
                        <img
                            src="https://www.pngmart.com/files/13/That-Time-I-Got-Reincarnated-As-A-Slime-Rimuru-Tempest-PNG-Image.png"
                            alt="Rimuru"
                            className="main-char-img"
                            onError={(e) => {
                                e.target.src = "https://pngimg.com/uploads/slime/small/slime_PNG15.png";
                            }}
                        />
                    </div>

                    <div className="bg-layer" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
