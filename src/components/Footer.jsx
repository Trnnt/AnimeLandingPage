import { Github, Twitter, Youtube, Instagram } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container footer-content">
                    <div className="footer-brand">
                        <h2 className="footer-logo" style={{ color: 'var(--accent-orange)' }}>TEN-SURA</h2>
                        <p className="footer-tagline">
                            A fan-made tribute to "That Time I Got Reincarnated as a Slime".
                            All media rights belong to their respective owners.
                        </p>
                    </div>

                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Project</h4>
                            <p className="credit-text">Created by <span>Nishant kumar</span></p>
                            <div className="social-icons">
                                <a href="#"><Twitter size={20} /></a>
                                <a href="#"><Youtube size={20} /></a>
                                <a href="#"><Instagram size={20} /></a>
                                <a href="https://github.com/Trnnt" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-content">
                    <p>&copy; 2026 TEN-SURA Fan Project. Educational non-profit.</p>
                    <div className="disclaimer">
                        <p>DISCLAIMER: This is a Fan-Made Landing Page Tribute.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
