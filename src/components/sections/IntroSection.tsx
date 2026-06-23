import { motion } from "framer-motion";
import { site } from "@/content/site";
import { fadeUp } from "@/lib/motion";
import styles from "./IntroSection.module.css";

export function IntroSection() {
  return (
    <section className={styles.section} aria-labelledby="who-we-are">
      <motion.div
        className={styles.inner}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.12 }}
      >
        <motion.p className={`eyebrow ${styles.eyebrow}`} variants={fadeUp}>
          Who We Are
        </motion.p>
        <motion.h2 className={`h2 ${styles.title}`} id="who-we-are" variants={fadeUp}>
          {site.intro.title}
        </motion.h2>
        <motion.p className="lead" variants={fadeUp}>
          {site.intro.lead}
        </motion.p>
      </motion.div>
    </section>
  );
}
