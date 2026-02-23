import { motion } from 'framer-motion';
import './Narrative.css';

const Narrative = () => {
    return (
        <section className="narrative-section section-padding">
            <div className="container narrative-wrapper">
                <motion.div
                    className="narrative-content"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="narrative-tag">A World of Monsters</span>
                    <h2 className="narrative-title">
                        THE JURA <br />
                        <span className="text-red" style={{ color: 'var(--accent-orange)' }}>TEMPEST</span>
                    </h2>
                    <p className="narrative-text">
                        Satoru Mikami was an ordinary office worker until he was reincarnated in
                        another world as a slime. Named Rimuru by the Storm Dragon Veldora, he
                        begins a journey to build a nation where all races can live in peace.
                    </p>
                    <div className="typography-detail">
                        <p>GREAT JURA</p>
                        <p>FEDERATION</p>
                    </div>
                </motion.div>

                <motion.div
                    className="narrative-visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="rotating-card glass">
                        <motion.img
                            animate={{
                                opacity: [0.8, 1, 0.8],
                            }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            src="https://images.alphacoders.com/114/1146740.jpg"
                            alt="Tempest Federation Group Art"
                            className="narrative-img"
                        />
                        <div className="card-border-glow" style={{ boxShadow: 'inset 0 0 50px rgba(0, 191, 255, 0.2)' }}></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Narrative;
