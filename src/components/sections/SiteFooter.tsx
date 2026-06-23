import { assets, navLinks, site } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img src={assets.logoBlack} alt="M Designs Collections" loading="lazy" />
          <p className={styles.tagline}>{site.tagline}</p>
        </div>
        <nav className={styles.links} aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} className={styles.link} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <p className={styles.bottom}>{site.footer.copyright}</p>
    </footer>
  );
}
