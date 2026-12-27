import type { Metadata } from "next";
import { PageHero, SectionHeading, ServiceCard } from "@/components/ui";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Hizmet kategorileri",
  description:
    "Oto servis, mekanik bakım, elektrik, kaporta, lastik, çekici, oto yıkama ve muayene vale hizmet kategorilerini keşfedin.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Hizmet kategorileri"
        title="Aracınızın her ihtiyacı için doğru kategori."
        description="SanAİ360'ın tek bir otomotiv deneyiminde buluşturmayı hedeflediği hizmet alanlarını keşfedin."
        image="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Otomobil servisinde bakım çalışması"
      />
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Keşfet"
            title="İhtiyacınıza göre hizmet alanları."
            description="Her kategori, araç sahiplerinin farklı bakım ve ulaşım ihtiyaçlarına yönelik platform vizyonunun bir parçasıdır."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
          <aside className="mt-9 border border-cyan-200/15 bg-cyan-100/[0.035] p-5 text-sm leading-7 text-slate-300 md:p-6">
            <strong className="font-semibold text-cyan-100">Bilgilendirme:</strong>{" "}
            Bu sayfadaki hizmetler platformun hedeflediği kategorilerdir. Burada
            gerçek işletmeler listelenmez, hizmet sağlayıcı bağlantısı kurulmaz
            ve hizmet talebi alınmaz.
          </aside>
        </div>
      </section>
    </>
  );
}
