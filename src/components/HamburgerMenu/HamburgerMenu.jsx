import {useState} from "react";
import {Link} from "react-router-dom";
import "./HamburgerMenu.css";

function HamburgerMenu() {
    const [isOpen, setIsOpen] = useState(false);

    function closeMenu() {
        setIsOpen(false);
    }

    function toggleMenu() {
        setIsOpen((open) => !open);
    }

    return (
        <div className="hamburger-menu">
            <button
                className="burger-btn"
                type="button"
                onClick={toggleMenu}
                aria-label="Navigatiemenu openen"
                aria-expanded={isOpen}
            >
                ☰
            </button>

            {isOpen && (
                <ul className="hamburger-menu-list">
                    <li>
                        <Link to="/" onClick={closeMenu}>
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link to="/verhaaltjes" onClick={closeMenu}>
                            Verhaaltjes
                        </Link>
                    </li>

                    <li>
                        <Link to="/over-scribbels" onClick={closeMenu}>
                            Over Scribbels
                        </Link>
                    </li>

                    <li>
                        <Link to="/over-de-makers" onClick={closeMenu}>
                            Over de Makers
                        </Link>
                    </li>

                    <li>
                        <Link to="/winkeltje" onClick={closeMenu}>
                            Winkeltje
                        </Link>
                    </li>

                    <li>
                        <Link to="/contact" onClick={closeMenu}>
                            Contact
                        </Link>
                    </li>
                </ul>
            )}
        </div>
    );
}

export default HamburgerMenu;