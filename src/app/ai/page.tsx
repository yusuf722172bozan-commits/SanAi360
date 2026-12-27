import type { Metadata } from "next";
import { AudioLines, BrainCircuit, CarFront, MessageSquareText, ShieldAlert, Sparkles } from "lucide-react";
import { AiDemo } from "@/components/ai-demo";
import { CallToAction, Eyebrow, IconCard, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "SanAİ360 AI",
  description:
    "Araç sorunlarını yazılı veya sesli anlatmaya ve uygun hizmet alanını keşfetmeye yardımcı olan yapay zekâ asistanı konseptini inceleyin.",
};

export default function AiPage() {
  return (
    <>
      <PageHero
        eyebrow="SanAİ360 AI"
        title="Aracınızı anlamanın daha akıllı yolu."
        description="Araçla ilgili yaşadığınız durumu anlatın; belirtiler hakkında ön bilgilendirme alın ve ihtiyacınıza uygun hizmet kategorisini keşfedin."
        image="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Otomobil kokpitinin teknolojik görünümü"
      />
      <section className="section-space">
        <div className="container-shell grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>Birlikte keşfedin</Eyebrow>
            <h2 className="section-title">Aracınızın dilini daha iyi anlamanıza yardımcı olur.</h2>
            <p className="section-copy">
              Bazen sorunu tarif etmek bile doğru hizmet alanını bulmayı
              kolaylaştırır. SanAİ360 AI, araç ve kullanıcı bağlamını dikkate
              alan yardımcı bir deneyim sunmak üzere tasarlanır.
            </p>
            <div className="mt-9 space-y-5">
              {[
                { icon: MessageSquareText, title: "Yazarak anlatın", text: "Belirtileri, uyarı ışıklarını veya bakım ihtiyacınızı kendi kelimelerinizle paylaşın." },
                { icon: AudioLines, title: "Sesli anlatım hedefi", text: "Araç ve sorun anlatımını sesli olarak paylaşmayı destekleyen bir deneyim hedeflenir." },
                { icon: BrainCircuit, title: "Yönlendirme alın", text: "Olası nedenlere dair ön bilgilendirme ve ilgili hizmet kategorisi önerisi sunulur." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center border border-cyan-200/20 bg-cyan-200/[0.07] text-cyan-200">
                    <item.icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <AiDemo />
        </div>
      </section>
      <section className="border-y border-white/[0.06] bg-[#0b111a] py-20">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Sorumlu yapay zekâ"
            title="Ön bilgilendirme. Kesin teşhis değil."
            description="Araç güvenliği söz konusu olduğunda fiziksel kontrol ve uzman değerlendirmesi önemlidir. AI önerileri yalnızca başlangıç niteliğindedir."
            centered
          />
          <div className="mx-auto mt-10 flex max-w-3xl gap-4 border border-amber-100/15 bg-amber-100/[0.035] p-5 md:p-6">
            <ShieldAlert size={23} className="mt-0.5 shrink-0 text-amber-200" aria-hidden="true" />
            <p className="text-sm leading-7 text-slate-300">
              SanAİ360 AI&apos;ın paylaştığı bilgiler olası nedenler hakkında genel
              ön bilgilendirmedir; kesin arıza teşhisi, bakım tavsiyesi veya
              profesyonel servis incelemesinin yerini tutmaz. Güvenlikle ilgili
              belirtilerde aracınızı kullanmaya devam etmeden önce uzman desteği
              alın.
            </p>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading eyebrow="Deneyim tasarımı" title="Yardımcı, bağlamı gözeten, anlaşılır." centered />
          <div className="mt-11 grid gap-5 md:grid-cols-3">
            <IconCard icon={CarFront} title="Araç bilgisiyle uyumlu" description="Kullanıcının paylaşmayı seçtiği araç bilgilerini dikkate alan bir deneyim hedeflenir." />
            <IconCard icon={Sparkles} title="Anlaşılır öneriler" description="Karmaşık teknik ifadeleri sadeleştirmeye ve doğru soruları bulmaya destek olur." />
            <IconCard icon={MessageSquareText} title="Hizmete yönlendirme" description="İhtiyaçtan uygun hizmet kategorisine geçişi kolaylaştırmayı amaçlar." />
          </div>
        </div>
      </section>
      <CallToAction
        title="Aracınız için doğru hizmet alanını keşfedin."
        description="SanAİ360'ın hedeflediği hizmet kategorilerini ve kullanım akışını inceleyin."
        buttonLabel="Hizmet kategorileri"
        href="/hizmetler"
      />
    </>
  );
}
