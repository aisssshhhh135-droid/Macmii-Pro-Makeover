
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <h2>MACMII</h2>
                    <p>
                        Beauty, elegance and confidence.
                        Making every special moment beautiful.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </div>

                <div className="footer-contact">
                    <h3>Our Services</h3>
                    <p>Saree Draping</p>
                    <p>Saree Pre-Pleating</p>
                    <p>Hair Styling</p>
                    <p>Makeover Packages</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} Macmii Pro Makeover. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
