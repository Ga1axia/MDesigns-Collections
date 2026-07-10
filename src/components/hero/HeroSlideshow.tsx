import { site, assets } from "@/content/site";
import styles from "./HeroSlideshow.module.css";

export function HeroSlideshow() {
  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.bg} aria-hidden>
        <img src={assets.heroBg} alt="" decoding="async" />
      </div>

      <div className={styles.scrim} aria-hidden />

      <div className={styles.content}>
        <h1 className={`display ${styles.display}`}>{site.tagline}</h1>
        <div className={styles.cta}>
          <a className={styles.ctaLink} href="#collections">
            Explore Collections
          </a>
        </div>
      </div>
    </section>
  );
}
