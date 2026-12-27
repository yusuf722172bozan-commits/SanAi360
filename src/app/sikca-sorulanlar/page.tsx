import type { Metadata } from "next";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular",
  description:
    "SanAİ360 platformu, hizmet kategorileri, yapay zekâ asistanı ve işletme başvuruları hakkında sıkça sorulan sorular.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Yardım merkezi"
        title="Merak ettikleriniz, açık yanıtlar."
        description="SanAİ360'ın hedeflediği platform deneyimi, hizmet kategorileri ve mevcut demo sınırları hakkında yanıtları inceleyin."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Modern şehir mimarisi"
      />
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.55fr_1.45fr]">
          <div>
            <p className="text-sm leading-7 text-slate-400">
              SanAİ360 hakkında en çok merak edilenler. Ürün geliştikçe bu
              bölüm güncellenecektir.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
