import { useState, useEffect } from "react";
import { ShoppingBag, Search, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { dispatch, itemCount } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const navLinks = [
    { href: "#collections", label: "Collections" },
    { href: "#shop", label: "Shop" },
    { href: "#story", label: "Our Story" },
    { href: "#newsletter", label: "Journal" },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <a href="#" className="nav-logo">
          4ENSE
        </a>

        <ul className="nav-links">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="nav-icon-btn"
            aria-label="Search"
            id="nav-search-btn"
          >
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button
            className="nav-icon-btn"
            aria-label="Wishlist"
            id="nav-wishlist-btn"
          >
            <Heart size={18} strokeWidth={1.5} />
          </button>
          <button
            className="nav-icon-btn"
            aria-label="Cart"
            id="nav-cart-btn"
            onClick={() => dispatch({ type: "OPEN" })}
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span className={`badge ${itemCount > 0 ? "show" : ""}`}>
              {itemCount}
            </span>
          </button>
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            aria-label="Menu"
            id="nav-hamburger-btn"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
