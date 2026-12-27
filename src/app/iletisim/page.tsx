import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { DemoForm } from "@/components/forms";
import { Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "SanAİ360 ekibine ulaşmak için iletişim formu önizlemesini kullanın. Form şu an herhangi bir veri göndermez.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="Düşüncelerinizi bizimle paylaşın."
        description="SanAİ360 hakkında merak ettiklerinizi veya önerilerinizi iletin. İletişim formu bu sitede yalnızca frontend demosu olarak çalışır."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Modern ve sade çalışma alanı"
      />
      <section className="section-space">
        <div className="container-shell grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Eyebrow>Bize ulaşın</Eyebrow>
            <h2 className="section-title">İletişim kanalları yakında burada.</h2>
            <p className="section-copy">
              Resmî iletişim bilgileri henüz eklenmedi. Gerçek olmayan adres,
              telefon veya e-posta bilgisi paylaşmıyoruz.
            </p>
            <div className="mt-8 space-y-4">
              {[
                { icon: Mail, title: "E-posta", value: "E-posta adresi eklenecek" },
                { icon: Phone, title: "Telefon", value: "Telefon bilgisi eklenecek" },
                { icon: MapPin, title: "Konum", value: "Adres bilgisi eklenecek" },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-4 border-b border-white/[0.08] pb-4">
                  <span className="grid size-10 place-items-center border border-white/10 bg-white/[0.03] text-cyan-200">
                    <item.icon size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-300">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7">
              <p className="text-xs text-slate-500">Sosyal medya bağlantıları</p>
              <div className="mt-3 flex gap-3">
                <span className="inline-flex items-center gap-2 border border-white/10 px-3 py-2 text-xs text-slate-400">
                  Instagram <span className="text-slate-500">· bağlantı eklenecek</span>
                </span>
                <span className="inline-flex items-center gap-2 border border-white/10 px-3 py-2 text-xs text-slate-400">
                  LinkedIn <span className="text-slate-500">· bağlantı eklenecek</span>
                </span>
              </div>
            </div>
            <div className="relative mt-9 flex min-h-52 items-center justify-center overflow-hidden border border-white/10 bg-[#0b111a]">
              <div className="muted-grid absolute inset-0 opacity-70" />
              <div className="relative text-center">
                <MapPin className="mx-auto text-cyan-200" size={25} aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-slate-200">Harita alanı</p>
                <p className="mt-1 text-xs text-slate-500">Konum bilgisi eklenecek</p>
              </div>
            </div>
          </div>
          <DemoForm kind="contact" />
        </div>
      </section>
    </>
  );
}
