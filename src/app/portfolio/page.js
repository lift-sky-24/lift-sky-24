import PageHero from "@/components/common/PageHero";
import CtaBand from "@/components/common/CtaBand";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import { FilterProvider, FilterBar } from "@/components/common/Filter";
import { projects, portfolioCategories } from "@/data/portfolio";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";

const description = "Websites and digital projects built by LiftSky24 for growing businesses.";
export const metadata = buildMetadata({ title: "Portfolio", description, path: "/portfolio" });

export default function PortfolioPage() {
  // No projects yet = no page (a 404 is better for SEO than an empty page).
  if (!projects.length) notFound();
  return (
    <FilterProvider>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Portfolio", href: "/portfolio" }]}
        lines={["Work that", <>moves the <em>needle.</em></>]}
        lead="A look at real projects we have built and launched for our clients."
        extra={<FilterBar categories={portfolioCategories} />}
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <div className="wrap"><PortfolioGrid projects={projects} /></div>
      </section>
      <CtaBand />
    </FilterProvider>
  );
}
