"use client";

import { useEffect, useState } from "react";
import styles from "./sticky-nav.module.css";

const LINKS = [
  { href: "#gallery", label: "Gallery" },
  { href: "#details", label: "Details" },
  { href: "#neighborhood", label: "Neighborhood" },
];

export function StickyNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navText = scrolled ? "#2a2620" : "#fff";

  return (
    <div className={styles.nav} style={{ background: scrolled ? "#faf6efee" : "transparent" }}>
      <div className={styles.title} style={{ color: navText }}>
        132 Thulin St S
      </div>
      <div className={styles.navLinks}>
        <div className={styles.linksGroup}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink} style={{ color: navText }}>
              {link.label}
            </a>
          ))}
        </div>
        <a href="#contact" className={styles.cta}>
          Schedule a Showing
        </a>
      </div>
    </div>
  );
}
