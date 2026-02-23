import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './CharacterMontage.css';

const characters = [
    {
        name: "Veldora Tempest",
        role: "Storm Dragon",
        color: "#cfd9ff",
        accent: "#00bfff",
        image: "https://www.pngkit.com/png/full/245-2453629_veldora-tempest-that-time-i-got-reincarnated-as.png",
        bg: "#050510"
    },
    {
        name: "Milim Nava",
        role: "Demon Lord",
        color: "#ffd9ef",
        accent: "#ff3cbf",
        image: "https://vignette.wikia.nocookie.net/tensura/images/3/30/Milim_Nava_Anime_Full_Body.png/revision/latest?cb=20181126154546",
        bg: "#100510"
    },
    {
        name: "Benimaru",
        role: "Samurai General",
        color: "#ffd9cf",
        accent: "#ff3c3c",
        image: "https://vignette.wikia.nocookie.net/tensura/images/0/02/Benimaru_Anime.png/revision/latest?cb=20181210143809",
        bg: "#150505"
    },
    {
        name: "Shion",
        role: "Secretary",
        color: "#e2cfff",
        accent: "#8000ff",
        image: "https://vignette.wikia.nocookie.net/tensura/images/1/1a/Shion_Anime.png/revision/latest?cb=20181210144445",
        bg: "#0a0515"
    }
];

const CharacterMontage = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <div className="montage-container" ref={containerRef}>
            {characters.map((char, index) => {
                const start = index / characters.length;
                const end = (index + 1) / characters.length;

                // eslint-disable-next-line react-hooks/rules-of-hooks
                const opacity = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
                // eslint-disable-next-line react-hooks/rules-of-hooks
                const scale = useTransform(scrollYProgress, [start, end], [0.8, 1.2]);
                // eslint-disable-next-line react-hooks/rules-of-hooks
                const x = useTransform(scrollYProgress, [start, end], [100, -100]);

                return (
                    <motion.div
                        key={char.name}
                        className="montage-slide"
                        style={{
                            opacity,
                            backgroundColor: char.bg
                        }}
                    >
                        <div className="montage-content">
                            <motion.div className="montage-text" style={{ x }}>
                                <h2 style={{ color: char.accent }}>{char.name.split(' ')[0]}</h2>
                                <h3 className="pop-text">{char.role}</h3>
                            </motion.div>

                            <div className="montage-img-wrap">
                                <motion.img
                                    src={char.image}
                                    alt={char.name}
                                    style={{ scale }}
                                    onError={(e) => {
                                        e.target.src = "https://pngimg.com/uploads/slime/small/slime_PNG15.png";
                                    }}
                                />
                            </div>
                        </div>

                        <div className="pop-art-bg" style={{ borderColor: char.accent }}></div>
                    </motion.div>
                );
            })}
        </div>
    );
};

export default CharacterMontage;
