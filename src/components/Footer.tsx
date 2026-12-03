
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link href="/" aria-label="M2 Interiors home">
            <Image
              src="/images/Transparent62.png"
              alt="M Square Interiors — Spaces That Inspire"
              width={220}
              height={110}
            />
          </Link>

          <p className="footer-tagline">
            Spaces that inspire.
            <br />
            Details that matter.
          </p>
        </div>

        {/* Navigation */}
        <div className="footer-links-column">
          <p className="eyebrow">EXPLORE</p>

          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/services">Interior design</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/furniture">Furniture</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        {/* Contact Details */}
        <div className="footer-contact-column">
          <p className="eyebrow">GET IN TOUCH</p>

          <div className="footer-links">
            <small>ADDRESS</small>
            <address>
              #203, V V Centre,
              Palarivattom,
              Cochin - 682025
            </address>
          </div>

          <div className="footer-links">
            <small>EMAIL</small>
            <span>info@msquareinteriors.store</span>
          </div>

          <div className="footer-links">
            <small>PHONE</small>
            <a href="tel:+918075531166">
              +91 8075531166
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} M Square Interiors
        </span>

        <span>Designed with intention.</span>
      </div>
    </footer>
  );
}
