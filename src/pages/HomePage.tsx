import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSlideshow } from "@/components/hero/HeroSlideshow";
import { IntroSection } from "@/components/sections/IntroSection";
import { DiagonalCollection } from "@/components/sections/DiagonalCollection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { SiteFooter } from "@/components/sections/SiteFooter";

export function HomePage() {
  return (
    <PageLayout>
      <main>
        <HeroSlideshow />
        <IntroSection />
        <DiagonalCollection />
        <ApproachSection />
        <SiteFooter />
      </main>
    </PageLayout>
  );
}
