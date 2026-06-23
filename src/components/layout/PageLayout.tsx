import type { ReactNode } from "react";
import { GlassNavbar } from "./GlassNavbar";
import styles from "./PageLayout.module.css";

type PageLayoutProps = {
  children: ReactNode;
};

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className={styles.root}>
      <GlassNavbar />
      {children}
    </div>
  );
}
