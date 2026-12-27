import type { Metadata } from "next";
import { LegalDraft } from "@/components/legal-draft";

export const metadata: Metadata = {
  title: "KVKK Bilgilendirme Taslağı",
  description: "SanAİ360 için hazırlanması gereken KVKK bilgilendirme taslak sayfası.",
};

export default function KvkkPage() {
  return (
    <LegalDraft
      title="KVKK Bilgilendirme"
      description="SanAİ360 kişisel verilerin korunması bilgilendirmesinin hazırlanması için ayrılmış düzenlenebilir taslak sayfası."
      topics={["Veri sorumlusunun kimliği", "Kişisel verilerin işlenme amaçları", "Veri aktarımı ve hukuki sebepler", "Toplama yöntemi", "İlgili kişinin hakları"]}
    />
  );
}
