import {Link} from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer__content">
                <section className="footer__column">
                    <h3 className="footer__heading">Informatie</h3>
                    <nav aria-label="Juridische informatie">
                        <ul className="footer__links">
                            <li>
                                <Link to="/privacyverklaring">Privacyverklaring</Link>
                            </li>
                            <li>
                                <Link to="/cookieverklaring">Cookieverklaring</Link>
                            </li>
                            <li>
                                <Link to="/bedrijfsgegevens">Bedrijfsgegevens</Link>
                            </li>
                            <li>
                                <Link to="/contact">Contact</Link>
                            </li>
                        </ul>
                    </nav>
                </section>

                <section className="footer__column">
                    <h3 className="footer__heading">Contact</h3>
                    <address className="footer__contact">
                        <a
                            className="footer__email"
                            href="mailto:scribbelsdierenverhaaltjes@gmail.com"
                        >
                            scribbelsdierenverhaaltjes@gmail.com
                        </a>
                        <p>KVK: XXXXXXXX</p>
                    </address>
                </section>
            </div>

            <div className="footer__bottom">
                <p>© 2026 Scribbels. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;