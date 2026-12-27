import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CarFront, ClipboardCheck, FileText, Gauge, SearchCheck, Wrench } from "lucide-react";
import { CallToAction, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Nasıl Çalışır?",
  description:
    "Aracınızı eklemekten servis seçeneklerini değerlendirmeye ve işlem geçmişinizi görüntülemeye uzanan SanAİ360 deneyimini keşfedin.",
};

const process = [
  { title: "Aracını sisteme ekle", description: "Aracınızın temel bilgilerini tanımlayarak kişiselleştirilmiş bir deneyim için başlangıç yapın.", icon: CarFront },
  { title: "İhtiyacını belirt", description: "Arıza belirtisini, bakım ihtiyacını veya aradığınız hizmeti açıkça anlatın.", icon: ClipboardCheck },
  { title: "Uygun seçenekleri keşfet", description: "İhtiyacınıza yönelik hizmet kategorilerini ve sunulması halinde servis seçeneklerini görüntüleyin.", icon: SearchCheck },
  { title: "Teklifleri karşılaştır", description: "İşlem kapsamı ve fiyat bilgilerini inceleyerek seçenekleri kendi ihtiyaçlarınıza göre değerlendirin.", icon: Gauge },
  { title: "Servisini seç", description: "Size uygun olduğunu düşündüğünüz hizmet seçeneğiyle devam edin.", icon: Wrench },
  { title: "Süreci takip et", description: "Servis sürecindeki adımları ve durum bilgilerini tek bir görünümde izleyin.", icon: ClipboardCheck },
  { title: "Kayıtlarını görüntüle", description: "Fatura ve araç işlem geçmişinizi ihtiyaç duyduğunuzda tekrar inceleyin.", icon: FileText },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Basit ve anlaşılır"
        title="İhtiyacınızdan hizmet geçmişinize, adım adım."
        description="SanAİ360, araç sahiplerinin otomotiv hizmetlerini daha rahat keşfetmesini ve süreçlerini düzenli takip etmesini hedefleyen bir platform deneyimidir."
        image="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Modern otomobil"
      />
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Kullanıcı yolculuğu"
            title="Yedi adımda daha düzenli bir deneyim."
            description="İhtiyacınızı anlatmaktan araç geçmişinizi görüntülemeye kadar tüm yolculuk, anlaşılır aşamalar halinde tasarlanır."
            centered
          />
          <ol className="relative mx-auto mt-16 max-w-4xl space-y-4 before:absolute before:bottom-12 before:left-[23px] before:top-12 before:w-px before:bg-gradient-to-b before:from-cyan-300/60 before:via-white/10 before:to-transparent md:space-y-5">
            {process.map((step, index) => (
              <li key={step.title} className="relative grid grid-cols-[48px_1fr] gap-5 md:grid-cols-[64px_1fr] md:gap-8">
                <span className="relative z-10 grid size-12 place-items-center border border-cyan-200/30 bg-[#0b111a] text-cyan-200 md:size-13">
                  <step.icon size={19} aria-hidden="true" />
                </span>
                <article className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between md:p-7">
                  <div>
                    <span className="text-[0.68rem] font-semibold tracking-[0.17em] text-cyan-200">ADIM 0{index + 1}</span>
                    <h2 className="mt-2 font-display text-lg font-semibold md:text-xl">{step.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">{step.description}</p>
                  </div>
                  <span className="hidden text-3xl font-light text-white/10 sm:block">0{index + 1}</span>
                </article>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-8 max-w-4xl text-xs leading-6 text-slate-500">
            Bu sayfa platformun hedeflenen kullanım akışını anlatır. Web sitesi
            üzerinden gerçek araç kaydı, teklif veya servis takibi yapılmaz.
          </p>
        </div>
      </section>
      <section className="border-y border-white/[0.06] bg-[#0b111a] py-16">
        <div className="container-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Önce hizmet kategorilerini keşfedin.</h2>
            <p className="mt-2 text-sm text-slate-400">SanAİ360&apos;ın hedeflediği hizmet alanlarına göz atın.</p>
          </div>
          <Link href="/hizmetler" className="button-secondary">
            Hizmetleri keşfet <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CallToAction
        title="SanAİ360 deneyimiyle tanışın."
        description="Araç sahipleri ve otomotiv işletmeleri için tasarlanan dijital deneyimin hedeflerini keşfedin."
      />
    </>
  );
}
