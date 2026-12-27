import type { Metadata } from "next";
import { LegalDraft } from "@/components/legal-draft";

export const metadata: Metadata = {
  title: "Kullanım Koşulları Taslağı",
  description: "SanAİ360 için hazırlanması gereken kullanım koşulları taslak sayfası.",
};

export default function TermsPage() {
  return (
    <LegalDraft
      title="Kullanım Koşulları"
      description="SanAİ360 kullanım koşullarının hazırlanması için ayrılmış düzenlenebilir taslak sayfası."
      topics={["Platformun kapsamı", "Kullanıcı sorumlulukları", "Hizmet sağlayıcı ilişkisi", "İçerik ve fikrî haklar", "Koşul değişiklikleri"]}
    />
  );
}
