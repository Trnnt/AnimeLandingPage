import { motion } from 'framer-motion';
import './LoreSection.css';

const LoreSection = () => {
    const regions = [
        {
            title: "Jura Forest",
            desc: "A vast forest inhabited by various monster tribes, now under the protection of Rimuru.",
            image: "https://images4.alphacoders.com/109/1090635.jpg"
        },
        {
            title: "Tempest",
            desc: "The Jura Tempest Federation, a nation where monsters and humans interact freely.",
            image: "https://images7.alphacoders.com/112/1126743.jpg"
        },
        {
            title: "Dwargon",
            desc: "The Armed Nation of Dwargon, a neutral city-state of skilled dwarven craftsmen.",
            image: "https://images2.alphacoders.com/978/978622.jpg"
        }
    ];

    return (
        <section className="lore-section section-padding">
            <div className="container">
                <div className="section-header">
                    <span className="subtitle">Exploration</span>
                    <h2 className="section-title">THE NEW <span className="text-gradient">WORLD</span></h2>
                </div>

                <div className="lore-grid">
                    {regions.map((region, index) => (
                        <motion.div
                            key={region.title}
                            className="lore-card glass"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="lore-img-wrap">
                                <img src={region.image} alt={region.title} />
                            </div>
                            <div className="lore-content">
                                <h3>{region.title}</h3>
                                <p>{region.desc}</p>
                                <button className="read-more" style={{ borderColor: 'var(--accent-orange)', color: 'var(--accent-orange)' }}>Learn More</button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LoreSection;
