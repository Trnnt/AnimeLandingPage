import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './CTA.css';

const CTA = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    return (
        <section className="cta-section" ref={containerRef}>
            <motion.div
                className="manga-bg"
                style={{
                    y: backgroundY,
                    backgroundImage: "url('https://images6.alphacoders.com/112/1129653.jpg')"
                }}
            >
                <div className="cta-overlay" />
            </motion.div>

            <div className="container cta-content">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="cta-title">A NEW LEGEND <br /> UNFOLDS</h2>
                    <p className="cta-desc">
                        Watch the ascent of the Jura Tempest Federation.
                    </p>
                    <a
                        href="https://www.crunchyroll.com/series/GYZJPR346/that-time-i-got-reincarnated-as-a-slime"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="big-watch-btn"
                    >
                        WATCH ON CRUNCHYROLL
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
