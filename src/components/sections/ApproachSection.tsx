import { motion } from "framer-motion";
import { site } from "@/content/site";
import { fadeUp } from "@/lib/motion";
import styles from "./ApproachSection.module.css";

export function ApproachSection() {
  return (
    <section id="approach" className={styles.section} aria-labelledby="our-approach">
      <motion.div
        className={styles.inner}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        transition={{ staggerChildren: 0.12 }}
      >
        <motion.p className={`eyebrow ${styles.eyebrow}`} variants={fadeUp}>
          {site.approach.title}
        </motion.p>
        <motion.h2 className={`h2 ${styles.title}`} id="our-approach" variants={fadeUp}>
          From conversation to finish
        </motion.h2>
        <motion.p className="lead" variants={fadeUp}>
          {site.approach.lead}
        </motion.p>
        <motion.p className={styles.cta} variants={fadeUp}>
          {site.approach.cta}
        </motion.p>
        <motion.div className={styles.buttonWrap} variants={fadeUp}>
          <a className="btn" href={site.approach.button.href}>
            {site.approach.button.label}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
