import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleDot,
  Clock3,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import {
  CallToAction,
  Eyebrow,
  IconCard,
  SectionHeading,
  ServiceCard,
} from "@/components/ui";
import { services, steps, valueProps } from "@/data/site";

export const metadata: Metadata = {
  title: "Aracınız servisteyken hayatınız durmasın",
  description:
    "Güvenilir otomotiv hizmetlerini keşfedin, ihtiyaçlarınızı daha anlaşılır yönetin ve aracınızın servis sürecini tek bir dijital deneyimde takip edin.",
};

export default function Home() {
  return (
    <>
      <section className="relative isolate min-h-[760px] overflow-hidden border-b border-white/[0.06] pt-28 md:min-h-[830px]">
        <Image
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=90"
          alt="Karanlık şehir yolunda modern bir otomobil"
          fill
          priority
          sizes="100vw"
          className="-z-30 object-cover object-[center_56%]"
        />
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#080b12] via-[#080b12]/95 to-[#080b12]/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080b12] via-transparent to-[#080b12]/65" />
        <div className="muted-grid absolute inset-0 -z-10 opacity-45" />

        <div className="container-shell relative flex min-h-[650px] items-center pb-20 pt-12 md:min-h-[700px] md:pb-24">
          <div className="max-w-[730px]">
            <div className="inline-flex items-center gap-2 border border-cyan-100/20 bg-[#08111b]/65 px-3 py-2 text-xs font-medium text-cyan-100 backdrop-blur">
              <Sparkles size={14} aria-hidden="true" />
              Otomotiv hizmetlerinde yeni bir deneyim
            </div>
            <h1 className="mt-7 font-display text-[clamp(3.2rem,8vw,6.7rem)] font-semibold leading-[0.98] tracking-[-0.075em]">
              Aracınız
              <br />
              servisteyken
              <br />
              <span className="text-cyan-200">hayatınız durmasın.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Aracınız için güvenilir servisleri keşfedin, teklifleri
              karşılaştırın ve tüm hizmet sürecinizi tek bir platformdan takip
              edin.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/hizmetler" className="button-primary">
                SanAİ360&apos;ı Keşfet <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/nasil-calisir" className="button-secondary">
                Nasıl Çalışır? <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Check size={15} className="text-cyan-200" aria-hidden="true" />
                Tek yerde hizmet kategorileri
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={15} className="text-cyan-200" aria-hidden="true" />
                Daha şeffaf süreç hedefi
              </span>
            </div>
          </div>
          <div className="absolute bottom-10 right-0 hidden w-[260px] border border-white/15 bg-[#0a111c]/75 p-5 shadow-2xl backdrop-blur-md lg:block xl:right-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-300">
                <span className="size-1.5 rounded-full bg-cyan-300" />
                SanAİ360 platformu
              </span>
              <CircleDot size={16} className="text-cyan-200" aria-hidden="true" />
            </div>
            <p className="mt-5 font-display text-base font-semibold">Otomotiv deneyimin</p>
            <p className="mt-1 text-xs text-slate-400">daha anlaşılır, tek bir yerde.</p>
            <div className="mt-5 flex gap-2">
              {["Servis", "AI", "Destek"].map((label) => (
                <span key={label} className="border border-white/10 px-2 py-1.5 text-[0.65rem] text-slate-300">
                  {label}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[0.65rem] text-slate-500">Örnek arayüz bileşeni</p>
          </div>
        </div>
        <div className="absolute bottom-0 left-1/2 hidden h-16 w-px bg-gradient-to-b from-cyan-200/70 to-transparent md:block" />
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="SanAİ360 yaklaşımı"
            title="Otomotiv hizmetleri, daha iyi bir dijital deneyimde."
            description="Araç sahibi olmanın getirdiği farklı ihtiyaçları; servis, tamamlayıcı hizmetler ve akıllı yönlendirme ile tek bir deneyimde buluşturmayı hedefliyoruz."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map((item, index) => (
              <IconCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                number={`0${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[#0b111a] py-20 md:py-28">
        <div className="container-shell grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Nasıl çalışır?</Eyebrow>
            <h2 className="section-title">Aracınız için doğru adımlar, tek bir akışta.</h2>
            <p className="section-copy">
              İhtiyacınızı tarif edin, seçenekleri değerlendirin ve servis
              sürecini daha düzenli takip edin.
            </p>
            <Link href="/nasil-calisir" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">
              Tüm adımları incele <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {steps.map((step) => (
              <article key={step.number} className="bg-[#0b111a] p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold tracking-[0.2em] text-cyan-200">
                    {step.number}
                  </span>
                  <step.icon size={20} className="text-slate-500" aria-hidden="true" />
                </div>
                <h3 className="mt-7 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Hizmet alanları"
              title="Aracınızın ihtiyaç duyduğu her kategori."
              description="Platformun hedeflediği otomotiv hizmet alanlarını keşfedin."
            />
            <Link href="/hizmetler" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">
              Tüm hizmetler <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-500">
            Listelenenler hedeflenen hizmet kategorileridir; gerçek hizmet
            sağlayıcı bağlantısı değildir.
          </p>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[radial-gradient(ellipse_at_75%_50%,rgba(0,200,240,.09),transparent_35%),#0b111a] py-20 md:py-28">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div className="max-w-xl">
            <Eyebrow>SanAİ360 AI</Eyebrow>
            <h2 className="section-title">Aracınızı anlamanın daha akıllı yolu.</h2>
            <p className="section-copy">
              Yaşadığınız durumu yazın ya da sesli anlatın. SanAİ360 AI, olası
              nedenler hakkında ön bilgilendirme sunmayı ve uygun hizmet
              kategorisine yönlendirmeyi hedefler.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-slate-300">
              {["Belirtileri kendi kelimelerinizle anlatın", "Araç bilgilerinizi dikkate alan yardımcı deneyim", "İhtiyacınıza uygun hizmet kategorisini keşfedin"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check size={16} className="text-cyan-200" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-l border-cyan-300/60 pl-4 text-xs leading-6 text-slate-400">
              AI önerileri ön bilgilendirme niteliğindedir; kesin teşhis veya
              profesyonel incelemenin yerine geçmez.
            </p>
            <Link href="/ai" className="button-primary mt-7">
              AI deneyimini keşfet <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="surface-card relative overflow-hidden p-6 md:p-8">
            <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="relative flex items-center gap-3 border-b border-white/10 pb-5">
              <span className="grid size-10 place-items-center border border-cyan-200/30 bg-cyan-200/10 text-cyan-200">
                <Sparkles size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">SanAİ360 AI</p>
                <p className="mt-1 text-xs text-slate-500">Araç asistanı · örnek arayüz</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm border border-white/[0.07] bg-white/[0.035] p-4 text-sm leading-6 text-slate-300">
              Aracınızı ve yaşadığınız durumu paylaşın. Size olası sonraki
              adımlar hakkında yardımcı olayım.
            </p>
            <div className="mt-6 flex items-center gap-2 border border-white/10 bg-[#080d15] p-3 text-xs text-slate-500">
              “Aracım fren yaparken ses çıkarıyor...”
              <ArrowUpRight className="ml-auto text-cyan-200" size={15} aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Araç sahipleri için"
            title="Daha fazla kontrol, daha az belirsizlik."
            description="Araç sahiplerinin hizmet arayışını kolaylaştıran, ihtiyaç ve işlem bilgilerini daha düzenli görmelerine yardımcı olan bir platform deneyimi tasarlıyoruz."
            centered
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { icon: FileText, title: "Bilgiler bir arada", body: "Araç bilgileri, işlem kayıtları ve faturalar için düzenli bir dijital alan." },
              { icon: ShieldCheck, title: "Şeffaf hizmet yaklaşımı", body: "Teklif kapsamı, hizmet bedeli ve süreç adımlarının anlaşılır biçimde sunulması." },
              { icon: Clock3, title: "Zamanınıza saygı", body: "Çekici, yıkama ve vale gibi tamamlayıcı hizmetlerle hayatınıza devam etme kolaylığı." },
            ].map((item) => (
              <IconCard key={item.title} icon={item.icon} title={item.title} description={item.body} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[#0b111a] py-20 md:py-24">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="relative min-h-[340px] overflow-hidden border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85"
              alt="Otomobil bakım alanında çalışan teknisyen"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/70 to-transparent" />
            <span className="absolute bottom-5 left-5 border border-white/20 bg-[#080b12]/80 px-4 py-3 text-xs text-slate-200 backdrop-blur">
              İşletmeler ve servisler için dijital iş akışı
            </span>
          </div>
          <div className="lg:pl-8">
            <Eyebrow>İşletmeler için</Eyebrow>
            <h2 className="section-title">İşletmenizi dijital dünyada büyütün.</h2>
            <p className="section-copy">
              Müşteri taleplerini ve teklifleri düzenli takip etmek, iş
              süreçlerinizi dijital bir deneyime taşımak için tasarlanan bir
              platform yaklaşımı.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Talep ve teklif yönetimi", "Servis iş akışı görünümü", "Müşteri iletişimi", "İşletme performans görünümü"].map((item) => (
                <p key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <Check size={15} className="shrink-0 text-cyan-200" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
            <Link href="/isletmeler-icin" className="button-secondary mt-8">
              İşletmeler için detaylar <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>Günlük hayatınıza devam edin</Eyebrow>
            <h2 className="section-title">Servis dışındaki ihtiyaçlar da düşünülür.</h2>
            <p className="section-copy">
              Çekici, oto yıkama ve muayene vale gibi tamamlayıcı hizmetleri aynı
              dijital deneyimin parçaları olarak ele alıyoruz.
            </p>
            <Link href="/partner-hizmetleri" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">
              Partner hizmetlerini incele <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {services.slice(5, 8).map((service) => (
              <Link key={service.title} href="/partner-hizmetleri" className="group border border-white/10 bg-[#101827] p-5 transition hover:border-cyan-200/40">
                <service.icon size={21} className="text-cyan-200" aria-hidden="true" />
                <h3 className="mt-5 font-display text-sm font-semibold">{service.title}</h3>
                <ChevronRight size={16} className="mt-5 text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-200" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,200,240,.08),transparent_40%),#0b111a] py-20 md:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Güven ve şeffaflık"
            title="İyi hizmet, açık bilgiyle başlar."
            description="SanAİ360'ın hedefi; hizmet kapsamını, fiyatlandırmayı ve süreç adımlarını kullanıcıların daha kolay değerlendirebileceği şekilde sunmaya katkı sağlamaktır."
            centered
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { title: "Anlaşılır teklifler", body: "İşlem kapsamı ve olası ek ücretlerin açıkça belirtilmesi." },
              { title: "Net süreç adımları", body: "Araç alım, teslim ve servis güncellemelerinin takip edilebilir olması." },
              { title: "Bilinçli karar", body: "Kullanıcının ihtiyaç ve seçenekleri kendi değerlendirmesiyle karşılaştırabilmesi." },
            ].map((item, index) => (
              <article key={item.title} className="border border-white/10 p-6">
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-cyan-200">0{index + 1}</span>
                <h3 className="mt-5 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <Eyebrow>Merak edilenler</Eyebrow>
            <h2 className="section-title">Sıkça sorulan sorular.</h2>
            <p className="section-copy">SanAİ360 deneyimi ve platformun hedefleri hakkında kısa yanıtlar.</p>
            <Link href="/sikca-sorulanlar" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">
              Tüm sorular <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <FaqAccordion limit={4} />
        </div>
      </section>

      <CallToAction
        title="Otomotiv hizmetlerinde yeni bir deneyimi keşfedin."
        description="SanAİ360'ın hizmet yaklaşımını, araç sahipleri ve işletmeler için tasarlanan akışları inceleyin."
        buttonLabel="Nasıl çalıştığını gör"
      />
    </>
  );
}
