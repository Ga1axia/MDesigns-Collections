import { motion } from "framer-motion";
import { collectionPanels } from "@/content/site";
import { fadeUp } from "@/lib/motion";
import styles from "./CollectionStack.module.css";

export function CollectionStack() {
  const lastIndex = collectionPanels.length - 1;

  return (
    <div id="collections" className={styles.stack}>
      {collectionPanels.map((panel, index) => {
        const isFirst = index === 0;
        const isLast = index === lastIndex;

        return (
          <motion.article
            key={panel.id}
            id={panel.id}
            className={`${styles.layer} ${isLast ? styles.layerLast : ""}`}
            style={{ zIndex: index + 1 }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={fadeUp}
          >
            <div
              className={`${styles.clip} ${isFirst ? styles.clipFirst : ""} ${isLast ? styles.clipLast : ""}`}
            >
              <div className={styles.inner}>
                <img src={panel.image} alt="" loading="lazy" decoding="async" />
              </div>
              <div className={styles.scrim} aria-hidden />
            </div>

            <span className={styles.label}>{panel.label}</span>
            <div className={styles.copy}>
              <span className={styles.num}>{panel.num}</span>
              <h2 className={styles.title}>{panel.title}</h2>
              <p className={styles.description}>{panel.description}</p>
            </div>
          </motion.article>
        );
      })}
      <div className={styles.outro} aria-hidden />
    </div>
  );
}
