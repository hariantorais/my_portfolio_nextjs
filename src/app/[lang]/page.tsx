import type { Metadata } from "next";
import { HiArrowUp } from "react-icons/hi";
import { getDictionary } from "./dictionaries";
import SidebarProfile from "@/src/components/SidebarProfile";
import AboutSection from "@/src/components/AboutSection";
import SkillsSection from "@/src/components/SkillsSection";
import ExperienceSection from "@/src/components/ExperienceSection";
import ServicesSection from "@/src/components/ServicesSection";
import PortfolioSection from "@/src/components/PortfolioSection";

interface PageProps {
  params: Promise<{ lang: "en" | "id" }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const isId = lang === "id";

  const title = "Harianto Rais - Full Stack Developer & Team Lead";
  const description = isId
    ? "Portofolio Harianto Rais, Full Stack Developer berpengalaman lebih dari 7 tahun dalam membangun sistem informasi, e-commerce, POS, dan API Gateway."
    : "Portfolio of Harianto Rais, an experienced Full Stack Developer with 7+ years of experience building information systems, e-commerce, POS, and API Gateways.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: isId ? "id_ID" : "en_US",
      images: [
        {
          url: "/images/harianto2.png",
          width: 800,
          height: 800,
          alt: "Harianto Rais",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/harianto2.png"],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Kiri */}
        <SidebarProfile lang={lang} dict={dict} />

        {/* Konten Kanan */}
        <div className="lg:col-span-8 py-8 space-y-10">
          <AboutSection dict={dict} />
          <SkillsSection />
          <ExperienceSection dict={dict} />
          <ServicesSection dict={dict} />
          <PortfolioSection dict={dict} />

          {/* Footer */}
          <footer className="bg-[#161920] p-6 rounded-xl border border-gray-800/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© 2026 Harianto Rais. All Rights Reserved.</p>
            <div className="flex items-center gap-4 text-xs">
              <a
                href="#"
                aria-label={dict.btn_top}
                title={dict.btn_top}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-800/60 bg-[#0f1115] text-gray-400 transition hover:border-cyan-500/30 hover:text-cyan-400"
              >
                <HiArrowUp size={16} />
              </a>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
