
const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>AURUM</h3>
                        <p>Elevating style, one piece at a time.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Shop</h4>
                        <ul>
                            <li><a href="#">Men</a></li>
                            <li><a href="#">Women</a></li>
                            <li><a href="#">Accessories</a></li>
                            <li><a href="#">New Arrivals</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Shipping & Returns</a></li>
                            <li><a href="#">FAQ</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Social</h4>
                        <ul>
                            <li><a href="#">Instagram</a></li>
                            <li><a href="#">Twitter</a></li>
                            <li><a href="#">Pinterest</a></li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    {/* &copy; 2024 AURUM Collective. All rights reserved. */}
                    <p>© {new Date().getFullYear()} AURUM Collective. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
