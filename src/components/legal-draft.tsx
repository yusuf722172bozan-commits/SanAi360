import { FileWarning } from "lucide-react";
import { PageHero } from "@/components/ui";

export function LegalDraft({
  title,
  description,
  topics,
}: {
  title: string;
  description: string;
  topics: string[];
}) {
  return (
    <>
      <PageHero
        eyebrow="Düzenlenebilir hukuki metin taslağı"
        title={title}
        description={description}
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Hukuki belge ve notlar"
      />
      <section className="section-space">
        <div className="container-shell max-w-4xl">
          <div className="flex items-start gap-4 border border-amber-100/15 bg-amber-100/[0.035] p-5 md:p-6">
            <FileWarning className="mt-0.5 shrink-0 text-amber-200" size={22} aria-hidden="true" />
            <div>
              <h2 className="font-semibold text-amber-100">Bu metin henüz hazırlanmadı</h2>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Aşağıdaki içerik yalnızca düzenlenebilir taslak başlıklarıdır;
                yürürlükte olan, tamamlanmış veya hukuki danışmanlık alınmış bir
                metin değildir. Yayından önce uzman incelemesi ve SanAİ360&apos;a
                ait gerçek bilgilerle güncelleme gerekir.
              </p>
            </div>
          </div>
          <article className="mt-8 border border-white/10 bg-[#0d1521] p-6 md:p-9">
            {topics.map((topic, index) => (
              <section key={topic} className="border-b border-white/[0.08] py-6 first:pt-0 last:border-0 last:pb-0">
                <p className="text-xs font-semibold tracking-[0.15em] text-cyan-200">BÖLÜM 0{index + 1}</p>
                <h2 className="mt-2 font-display text-lg font-semibold">{topic}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Bu bölüm, SanAİ360&apos;ın gerçek uygulama kapsamı ve geçerli
                  gereklilikler doğrultusunda hazırlanacaktır.
                </p>
              </section>
            ))}
            <p className="mt-7 border-t border-white/[0.08] pt-5 text-xs text-slate-500">
              Son güncelleme tarihi: eklenecek
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
