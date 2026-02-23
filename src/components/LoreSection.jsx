import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Users, Crown } from 'lucide-react';
import './LoreSection.css';

const LoreSection = () => {
    const [selectedRegion, setSelectedRegion] = useState(null);

    const regions = [
        {
            title: "Jura Forest",
            subtitle: "Territory of the Brave",
            desc: "A vast forest inhabited by various monster tribes, now under the protection of Rimuru.",
            details: "The Forest of Jura is a massive expanse of greenery and ancient magic. Once a chaotic region of warring tribes, it has now become the heart of the Jura Tempest Federation under Rimuru's leadership. It spans across the central continent, serving as a natural barrier and a source of nearly infinite magical essence.",
            image: "https://images4.alphacoders.com/109/1090635.jpg",
            stats: { monsters: "100k+", safety: "High", resources: "Infinite" }
        },
        {
            title: "Tempest",
            subtitle: "The Promised Land",
            desc: "The Jura Tempest Federation, a nation where monsters and humans interact freely.",
            details: "Capital city of the Jura Tempest Federation. Originally a small village of goblins and direwolves, it has evolved into a hyper-advanced metropolitan hub. Featuring high-class restaurants, research facilities, and hot springs, it is a testament to Rimuru's vision of a peaceful multi-racial society.",
            image: "https://images7.alphacoders.com/112/1126743.jpg",
            stats: { monsters: "500k+", safety: "Perfect", resources: "Abundant" }
        },
        {
            title: "Dwargon",
            subtitle: "Armed Nation",
            desc: "The Armed Nation of Dwargon, a neutral city-state of skilled dwarven craftsmen.",
            details: "The oldest nation in the world, carved directly into the bedrock of the mountain range. Ruled by King Gazel Dwargo, it is a pinnacle of craftsmanship and military discipline. It maintains strict neutrality and serves as the primary trade partner for the newly formed Tempest federation.",
            image: "https://images2.alphacoders.com/978/978622.jpg",
            stats: { monsters: "Varies", safety: "Extreme", resources: "Minerals" }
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
                                <button
                                    className="read-more"
                                    onClick={() => setSelectedRegion(region)}
                                >
                                    Explore Region
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedRegion && (
                    <div className="lore-modal-overlay">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 50 }}
                            className="lore-modal glass"
                        >
                            <button className="close-modal" onClick={() => setSelectedRegion(null)}>
                                <X size={24} />
                            </button>

                            <div className="modal-inner">
                                <div className="modal-image">
                                    <img src={selectedRegion.image} alt={selectedRegion.title} />
                                    <div className="modal-image-overlay"></div>
                                </div>
                                <div className="modal-text">
                                    <span className="modal-subtitle">{selectedRegion.subtitle}</span>
                                    <h2>{selectedRegion.title}</h2>
                                    <p className="detailed-desc">{selectedRegion.details}</p>

                                    <div className="region-stats-grid">
                                        <div className="r-stat">
                                            <Users size={18} />
                                            <div>
                                                <label>Population</label>
                                                <span>{selectedRegion.stats.monsters}</span>
                                            </div>
                                        </div>
                                        <div className="r-stat">
                                            <Shield size={18} />
                                            <div>
                                                <label>Safety Level</label>
                                                <span>{selectedRegion.stats.safety}</span>
                                            </div>
                                        </div>
                                        <div className="r-stat">
                                            <Crown size={18} />
                                            <div>
                                                <label>Resources</label>
                                                <span>{selectedRegion.stats.resources}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <button className="visit-btn">VISIT REGION</button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default LoreSection;
