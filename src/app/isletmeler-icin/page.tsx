import type { Metadata } from "next";
import {
  BarChart3,
  ClipboardList,
  FileText,
  MessagesSquare,
  TrendingUp,
} from "lucide-react";
import { DemoForm } from "@/components/forms";
import { CallToAction, Eyebrow, IconCard, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "İşletmeler İçin",
  description:
    "Oto servisleri ve otomotiv işletmeleri için talep, teklif, servis işi ve müşteri iletişimi akışlarını dijitalleştirmeyi hedefleyen platformu keşfedin.",
};

export default function BusinessesPage() {
  return (
    <>
      <PageHero
        eyebrow="İşletmeler ve servisler için"
        title="İşletmenizi dijital dünyada büyütün."
        description="Müşteri taleplerini, teklifleri ve servis iş akışlarını tek bir dijital deneyimde düzenlemeye yardımcı olacak bir platform yaklaşımı."
        image="https://images.unsplash.com/photo-1632823471565-1ecdf5c4b221?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Otomobil servis atölyesinde teknik çalışma"
      />
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="İşletmeniz için"
            title="Günlük iş akışınıza daha fazla görünürlük."
            description="SanAİ360, oto servisleri ve ustaların müşteri iletişimini, iş takibini ve kayıt düzenini kolaylaştırmayı hedefleyen bir platform vizyonuyla geliştiriliyor."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <IconCard icon={ClipboardList} title="Yeni talepleri görüntüleyin" description="Müşteri ihtiyaçlarını ve servis taleplerini tek bir akışta değerlendirin." />
            <IconCard icon={FileText} title="Teklif hazırlayın" description="Hizmet kapsamını ve fiyat bilgisini anlaşılır biçimde paylaşmaya hazırlanın." />
            <IconCard icon={TrendingUp} title="Servis işlerini takip edin" description="İş emirleri ve işlem durumları için düzenli bir görünüm hedefleyin." />
            <IconCard icon={ClipboardList} title="Kayıtları düzenleyin" description="İşlem ve fatura kayıtlarını dijital akışta bir araya getirmeyi hedefleyin." />
            <IconCard icon={MessagesSquare} title="İletişimi kolaylaştırın" description="Müşterilerle hizmet süreci boyunca açık ve düzenli iletişim kurun." />
            <IconCard icon={BarChart3} title="Performansı gözlemleyin" description="İşletme faaliyetlerine dair anlaşılır performans görünümüne ulaşın." />
          </div>
        </div>
      </section>
      <section className="border-y border-white/[0.06] bg-[#0b111a] py-20">
        <div className="container-shell grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>İşletme başvurusu</Eyebrow>
            <h2 className="section-title">Birlikte daha erişilebilir hizmetler tasarlayalım.</h2>
            <p className="section-copy">
              İşletmenizin hangi hizmetleri sunduğunu ve platformdan beklentinizi
              paylaşın. Bu form, başvuru akışının çalışan bir frontend
              önizlemesidir.
            </p>
            <p className="mt-6 text-xs leading-6 text-slate-500">
              Gönderim simüle edilir; form verileri herhangi bir yere
              aktarılmaz, kaydedilmez veya işlenmez. Gerçek başvuru sistemi
              henüz bulunmamaktadır.
            </p>
          </div>
          <DemoForm kind="business" />
        </div>
      </section>
      <CallToAction
        title="Platformun hedeflediği iş akışını inceleyin."
        description="SanAİ360'ın araç sahipleri ve otomotiv işletmeleri arasında kurmayı hedeflediği dijital deneyimi keşfedin."
        buttonLabel="Nasıl çalışır?"
        href="/nasil-calisir"
      />
    </>
  );
}
