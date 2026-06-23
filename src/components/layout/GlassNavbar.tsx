import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { assets, navLinks } from "@/content/site";
import { useScrollPast } from "@/hooks/useScrollPast";
import styles from "./GlassNavbar.module.css";

export function GlassNavbar() {
  const scrolled = useScrollPast(80);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`${styles.glassNav} ${scrolled ? styles.scrolled : ""}`}
      >
        <a href="#" aria-label="M Designs Collections — home">
          <img
            className={styles.logo}
            src={assets.logoWhite}
            alt="M Designs Collections"
            loading="eager"
            decoding="async"
          />
        </a>

        <nav className={styles.navLinks} aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} className={styles.navLink} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`${styles.menuBtn} ${menuOpen ? styles.open : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className={styles.overlay}
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                className={styles.overlayLink}
                href={link.href}
                onClick={closeMenu}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
