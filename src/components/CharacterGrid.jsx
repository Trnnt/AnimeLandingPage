import { motion } from 'framer-motion';
import './CharacterGrid.css';

const characters = [
    {
        id: 1,
        name: "Rimuru Tempest",
        role: "Leader of Tempest",
        image: "https://images6.alphacoders.com/981/981880.png",
        color: "#00bfff"
    },
    {
        id: 2,
        name: "Veldora Tempest",
        role: "Storm Dragon",
        image: "https://images.alphacoders.com/112/1126742.jpg",
        color: "#ffd700"
    },
    {
        id: 3,
        name: "Shizue Izawa",
        role: "Inhibitor",
        image: "https://images.alphacoders.com/109/1090632.jpg",
        color: "#ff3c3c"
    },
    {
        id: 4,
        name: "Diablo",
        role: "Black Primordial",
        image: "https://images6.alphacoders.com/112/1129657.jpg",
        color: "#000000"
    },
    {
        id: 5,
        name: "Milim Nava",
        role: "Demon Lord",
        image: "https://images6.alphacoders.com/100/1000679.png",
        color: "#ff99cc"
    },
    {
        id: 6,
        name: "Hinata Sakaguchi",
        role: "Holy Knight",
        image: "https://images4.alphacoders.com/114/1142512.jpg",
        color: "#ffffff"
    }
];

const CharacterCard = ({ character }) => {
    return (
        <motion.div
            className="char-card"
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <div className="char-img-container">
                <img src={character.image} alt={character.name} className="char-img" />
                <div className="char-overlay" style={{ background: `linear-gradient(to top, ${character.color} 0%, transparent 70%)` }}></div>
            </div>
            <div className="char-info">
                <h3 className="char-name">{character.name}</h3>
                <p className="char-role">{character.role}</p>
            </div>
        </motion.div>
    );
};

const CharacterGrid = () => {
    return (
        <section className="character-section" id="characters">
            <div className="container">
                <div className="section-header">
                    <span className="subtitle">The Tempest Federation</span>
                    <h2 className="section-title">ALLIES & <span className="text-gradient">ENEMIES</span></h2>
                </div>

                <div className="char-grid">
                    {characters.map((char) => (
                        <CharacterCard key={char.id} character={char} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CharacterGrid;
