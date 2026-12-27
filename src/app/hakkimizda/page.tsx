import type { Metadata } from "next";
import { Compass, Eye, HeartHandshake, Layers3, Target } from "lucide-react";
import { CallToAction, Eyebrow, IconCard, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "SanAİ360'ın araç sahipleri için güvenilir hizmete erişimi kolaylaştırma ve otomotiv süreçlerini daha şeffaf hale getirme vizyonu.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="SanAİ360 hakkında"
        title="Otomotiv deneyimini yeniden düşünmek."
        description="SanAİ360; araç sahiplerini, servisleri, tamamlayıcı hizmetleri ve yapay zekâ destekli yardımcı deneyimleri bir araya getirmeyi hedefleyen bir platform vizyonudur."
        image="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Otomotiv teknolojisi ve tasarımını temsil eden araç"
      />
      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Eyebrow>Çıkış noktamız</Eyebrow>
            <h2 className="section-title">Aracınızın bakım süreci, hayatınızın geri kalanını durdurmamalı.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-300">
            <p>
              Araç bakımı veya onarımı gerektiğinde doğru hizmeti bulmak, seçenekleri
              anlamak ve süreç boyunca bilgi sahibi olmak zorlayıcı olabilir.
              Farklı hizmet ihtiyaçlarının birbirinden kopuk deneyimler sunması
              da bu süreci daha karmaşık hale getirebilir.
            </p>
            <p>
              SanAİ360, bu deneyimi sadeleştirme fikriyle yola çıkar: araç
              sahiplerinin güvenilir hizmete ulaşmasını kolaylaştırmak, servis
              süreçlerini daha şeffaf hale getirmek ve otomotiv hizmetlerini tek
              bir dijital deneyimde birleştirmek.
            </p>
            <p className="border-l-2 border-cyan-300 pl-5 font-display text-xl font-medium leading-8 text-white">
              Aracınız servisteyken hayatınız durmasın.
            </p>
          </div>
        </div>
      </section>
      <section className="border-y border-white/[0.06] bg-[#0b111a] py-20 md:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Vizyonumuz"
            title="Daha erişilebilir, anlaşılır ve bütünleşik bir otomotiv hizmet deneyimi."
            description="Başarıyı doğrulanmamış sayılarla değil, kullanıcıların günlük otomotiv ihtiyaçlarını daha güvenle ve daha az belirsizlikle yönetebilmesine katkı sunan bir deneyimle tanımlıyoruz."
            centered
          />
          <div className="mt-11 grid gap-5 md:grid-cols-3">
            <IconCard icon={Target} title="Amacımız" description="Hizmet arayışını kolaylaştıran ve seçenekleri daha anlaşılır sunan bir platform deneyimi oluşturmak." />
            <IconCard icon={Eye} title="Yaklaşımımız" description="Ücret, süreç ve hizmet kapsamı gibi bilgilerin açıkça görülebildiği bir deneyimi desteklemek." />
            <IconCard icon={HeartHandshake} title="İlkelerimiz" description="Kullanıcı ihtiyaçlarına, şeffaf iletişime ve sorumlu teknoloji kullanımına öncelik vermek." />
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading eyebrow="Tek bir deneyim" title="Araç sahipleri, işletmeler ve destek hizmetleri." centered />
          <div className="mt-11 grid gap-5 md:grid-cols-2">
            <IconCard icon={Compass} title="Araç sahipleri için" description="Servis, bakım ve tamamlayıcı hizmet ihtiyaçlarını keşfetme ve takip etme kolaylığı." />
            <IconCard icon={Layers3} title="İşletmeler için" description="Müşteri taleplerini, teklifleri ve servis akışlarını dijital olarak yönetmeye yardımcı olacak araçlar." />
          </div>
          <p className="mt-7 text-center text-xs leading-6 text-slate-500">
            SanAİ360 şu anda ürün vizyonunu anlatan bir frontend tanıtım
            sitesidir. Sitede gerçek kullanıcı, işletme veya hizmet sağlayıcı
            bağlantısı bulunmaz.
          </p>
        </div>
      </section>
      <CallToAction
        title="SanAİ360 deneyimini keşfedin."
        description="Platformun hedeflediği hizmet alanlarını ve kullanıcı yolculuğunu inceleyin."
        buttonLabel="Hizmetleri gör"
        href="/hizmetler"
      />
    </>
  );
}
