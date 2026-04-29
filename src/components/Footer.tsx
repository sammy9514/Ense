import { Instagram } from "lucide-react";
import { FaTiktok } from "react-icons/fa";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <p className="nav-logo">4ENSE</p>
          <p>
            Premium athletic and street style built exclusively for women. Move,
            sweat, and own it.
          </p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li>
              <a href="#shop">New Arrivals</a>
            </li>
            <li>
              <a href="#collections">Tops & Bras</a>
            </li>
            <li>
              <a href="#collections">Leggings & Shorts</a>
            </li>
            <li>
              <a href="#collections">Seamless Sets</a>
            </li>
            <li>
              <a href="#collections">Hoodies & Jackets</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            <li>
              <a href="#">Size Guide</a>
            </li>
            <li>
              <a href="#">Shipping & Returns</a>
            </li>
            <li>
              <a href="#">Care Instructions</a>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
            <li>
              <a href="#">FAQs</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <a href="#story">Our Story</a>
            </li>
            <li>
              <a href="#">Sustainability</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
            <li>
              <a href="#">Press</a>
            </li>
            <li>
              <a href="#">Affiliates</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} 4ENSE. All rights reserved. ·{" "}
          <a href="#" style={{ opacity: 0.6, transition: "opacity 0.2s" }}>
            Privacy Policy
          </a>{" "}
          ·{" "}
          <a href="#" style={{ opacity: 0.6, transition: "opacity 0.2s" }}>
            Terms
          </a>
        </p>
        <div className="footer-social">
          <a
            href="https://www.instagram.com/4ense.official_?igsh=NDV3Z2o2emFtYW1l&utm_source=qr"
            aria-label="Instagram"
            id="footer-instagram"
          >
            <Instagram size={16} strokeWidth={1.5} />
          </a>
          <a
            href="https://www.tiktok.com/@4ense.official?is_from_webapp=1&sender_device=pc"
            aria-label="Tiktok"
            id="footer-tiktok"
          >
            <FaTiktok size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
