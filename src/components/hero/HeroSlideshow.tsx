import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";
import { useHeroSlideshow } from "@/hooks/useHeroSlideshow";
import { fadeUpStagger } from "@/lib/motion";
import styles from "./HeroSlideshow.module.css";

export function HeroSlideshow() {
  const { src, index, reducedMotion, slideDuration } = useHeroSlideshow();

  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.slides}>
        <AnimatePresence mode="sync">
          <motion.div
            key={index}
            className={styles.slide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          >
            <img
              className={reducedMotion ? undefined : styles.kenBurns}
              style={
                reducedMotion
                  ? undefined
                  : ({ "--slide-duration": `${slideDuration}s` } as CSSProperties)
              }
              src={src}
              alt=""
              decoding="async"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={styles.scrim} aria-hidden />

      <div className={styles.content}>
        <motion.h1
          className={`display ${styles.display}`}
          initial="hidden"
          animate="visible"
          variants={fadeUpStagger(0)}
        >
          {site.tagline}
        </motion.h1>
        <motion.div
          className={styles.cta}
          initial="hidden"
          animate="visible"
          variants={fadeUpStagger(1)}
        >
          <a className={styles.ctaLink} href="#collections">
            Explore Collections
          </a>
        </motion.div>
      </div>
    </section>
  );
}
