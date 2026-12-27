import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownRight, CarFront, Clock3, MapPin, ReceiptText, ShieldCheck, Sparkles } from "lucide-react";
import { CallToAction, Eyebrow, IconCard, PageHero, SectionHeading } from "@/components/ui";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Partner Hizmetleri",
  description:
    "Çekici, oto yıkama ve muayene vale hizmet kategorileri ile araç alım ve teslim sürecinde şeffaflık yaklaşımını keşfedin.",
};

const serviceImages = services.slice(5);

export default function PartnerServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tamamlayıcı hizmetler"
        title="Aracınız bizdeyken hayatınıza devam edin."
        description="Çekici, oto yıkama ve muayene vale gibi hizmet kategorilerini araç alım ve teslim kolaylığı odağında ele alıyoruz."
        image="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Yol desteği ve taşıma hizmeti aracı"
      />
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Araç alım ve teslim kolaylığı"
            title="Aracınızın yolculuğu boyunca yanınızda."
            description="Planlı bakım, beklenmedik yol ihtiyacı veya günlük temizlik... Tamamlayıcı hizmetleri daha kolay keşfetmeyi ve süreç adımlarını önceden anlamayı hedefliyoruz."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {serviceImages.map((service) => (
              <article key={service.title} className="group overflow-hidden border border-white/10 bg-[#101827]">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/70 to-transparent" />
                </div>
                <div className="p-6">
                  <span className="grid size-10 place-items-center border border-cyan-200/20 bg-cyan-200/[0.07] text-cyan-200">
                    <service.icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-white/[0.06] bg-[#0b111a] py-20 md:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Açık ve anlaşılır süreç"
            title="Hizmet başlamadan önce bilmeniz gerekenler."
            description="Özellikle araç teslimi gerektiren hizmetlerde, hangi adımda ne olacağını ve ücretlerin nasıl oluştuğunu baştan anlamak önemlidir."
            centered
          />
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <IconCard icon={ReceiptText} title="Fiyat" description="Hizmet bedelinin işlem öncesinde açık biçimde gösterilmesi." number="01" />
            <IconCard icon={MapPin} title="Mesafe" description="Araç alım ve teslim sürecindeki mesafenin hesaba katılması." number="02" />
            <IconCard icon={Clock3} title="Tahmini süre" description="Planlama için tahmini sürenin mümkün olduğunca erken paylaşılması." number="03" />
            <IconCard icon={ShieldCheck} title="Ek hizmet bedeli" description="Varsa ek ücretlerin kullanıcı onayından önce açıkça belirtilmesi." number="04" />
          </div>
          <div className="mx-auto mt-8 flex max-w-4xl items-start gap-4 border border-cyan-200/15 bg-cyan-200/[0.035] p-5 md:p-6">
            <Sparkles size={20} className="mt-1 shrink-0 text-cyan-200" aria-hidden="true" />
            <p className="text-sm leading-7 text-slate-300">
              SanAİ360&apos;ın hedefi; hizmet kapsamı, fiyat, mesafe, tahmini süre
              ve ek bedellerin kullanıcı tarafından anlaşılır ve
              karşılaştırılabilir biçimde sunulmasına katkı sağlamaktır.
            </p>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2">
          <div className="relative min-h-[330px] overflow-hidden border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=85"
              alt="Otomobil yıkama hizmeti"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow>Süreç kontrolü</Eyebrow>
            <h2 className="section-title">Aracınızın nerede ve hangi aşamada olduğunu bilin.</h2>
            <p className="section-copy">
              Araç tesliminden hizmet tamamlanmasına kadar durum bilgisinin
              paylaşılması ve kullanıcı onayının gözetilmesi hedeflenen
              deneyimin önemli parçalarıdır.
            </p>
            <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5 text-sm text-slate-300">
              <CarFront size={19} className="text-cyan-200" aria-hidden="true" />
              Araç alım ve teslim adımlarında net bilgilendirme
              <ArrowDownRight size={17} className="ml-auto text-slate-500" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
      <CallToAction
        title="İhtiyacınıza uygun hizmet kategorisini bulun."
        description="SanAİ360'ın hedeflediği servis ve tamamlayıcı hizmet alanlarını inceleyin."
        buttonLabel="Hizmetleri keşfet"
        href="/hizmetler"
      />
    </>
  );
}
