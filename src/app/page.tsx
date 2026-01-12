import { getContent } from "@/lib/content";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ServicesSection } from "@/components/sections/services";
import { ContactSection } from "@/components/sections/contact";
import { PortfolioSection } from "@/components/sections/portfolio";
import { Footer } from "@/components/sections/footer";

export const revalidate = 0;
export const fetchCache = 'force-no-store';


export default async function Home() {
  const content = await getContent();

  if (!content) {
    return <div className="flex h-screen items-center justify-center">Loading or Config Error...</div>;
  }

  return (
    <main className="min-h-screen">
      <Navbar appName={content.branding?.appName} logo={content.branding?.logo} />
      <HeroSection data={content.hero} />
      <AboutSection data={content.about} />
      <ServicesSection data={content.services} />
      <PortfolioSection data={content.projects} />
      <ContactSection data={content} />
      <Footer appName={content.branding?.appName || "MoTechPro"} data={content} />
    </main>
  );
}
