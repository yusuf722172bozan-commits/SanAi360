import type { Metadata } from "next";
import { LegalDraft } from "@/components/legal-draft";

export const metadata: Metadata = {
  title: "Gizlilik Politikası Taslağı",
  description: "SanAİ360 için hazırlanması gereken gizlilik politikası taslak sayfası.",
};

export default function PrivacyPage() {
  return (
    <LegalDraft
      title="Gizlilik Politikası"
      description="SanAİ360 gizlilik politikasının hazırlanması için ayrılmış düzenlenebilir taslak sayfası."
      topics={["Kapsam ve sorumlu taraf", "İşlenen veri türleri", "Veri kullanım amaçları", "Saklama ve güvenlik", "İlgili kişi başvuruları"]}
    />
  );
}
