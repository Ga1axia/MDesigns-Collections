import { useEffect, useState } from "react";
import { heroImages } from "@/content/site";

const SLIDE_MS = 7000;

export function useHeroSlideshow(intervalMs = SLIDE_MS) {
  const [index, setIndex] = useState(
    () => Math.floor(Math.random() * heroImages.length),
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    heroImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, reducedMotion]);

  return {
    src: heroImages[index],
    index,
    reducedMotion,
    slideDuration: intervalMs / 1000,
  };
}
