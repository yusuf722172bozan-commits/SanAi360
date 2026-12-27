import {
  Activity,
  CarFront,
  ClipboardCheck,
  Droplets,
  Gauge,
  Headset,
  Lightbulb,
  Paintbrush,
  Sparkles,
  Truck,
  Wrench,
} from "lucide-react";

export const navigation = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Nasıl Çalışır?", href: "/nasil-calisir" },
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "SanAİ360 AI", href: "/ai" },
  { label: "İşletmeler İçin", href: "/isletmeler-icin" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
];

export const services = [
  {
    title: "Oto servis ve tamir",
    description: "Aracınızın ihtiyaçlarına yönelik servis ve onarım kategorileri.",
    icon: Wrench,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Mekanik bakım",
    description: "Periyodik bakım ve mekanik kontroller için hizmet seçenekleri.",
    icon: Gauge,
    image:
      "https://images.unsplash.com/photo-1632823471565-1ecdf5c4b221?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Elektrik ve elektronik",
    description: "Araç elektroniği ve elektrik sistemi ihtiyaçlarına yönelik kategoriler.",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1599256872237-5dcc0fbe9668?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Kaporta ve boya",
    description: "Kaporta onarımı ve boya işlemleri için hizmet alanları.",
    icon: Paintbrush,
    image:
      "https://images.unsplash.com/photo-1635784063387-1b7e8d2f111c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Lastik hizmetleri",
    description: "Lastik değişimi, kontrolü ve ilgili destek hizmetleri.",
    icon: Activity,
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Çekici hizmeti",
    description: "Yolda kalma durumları için çekici hizmeti kategorileri.",
    icon: Truck,
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Oto yıkama",
    description: "Aracınızın temizliği için farklı yıkama ve bakım seçenekleri.",
    icon: Droplets,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Muayene vale hizmeti",
    description: "Muayene randevusu sürecinde araç alım ve teslim kolaylığı.",
    icon: CarFront,
    image:
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1000&q=85",
  },
];

export const steps = [
  {
    number: "01",
    title: "Aracını ekle",
    description: "Araç bilgilerini tanımla, ihtiyaçlarını tek yerde düzenli tut.",
    icon: CarFront,
  },
  {
    number: "02",
    title: "İhtiyacını anlat",
    description: "Bakım veya arıza ihtiyacını yazılı ya da sesli olarak belirt.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Teklifleri karşılaştır",
    description: "İhtiyacına uygun seçenekleri ve kapsam bilgilerini incele.",
    icon: Gauge,
  },
  {
    number: "04",
    title: "Süreci takip et",
    description: "Servis sürecini, işlem kayıtlarını ve araç geçmişini görüntüle.",
    icon: Activity,
  },
];

export const faqs = [
  {
    question: "SanAİ360 nedir?",
    answer:
      "SanAİ360; araç sahiplerinin servis, bakım ve tamamlayıcı otomotiv hizmetlerini daha anlaşılır bir dijital deneyimle keşfetmesini hedefleyen bir platform projesidir.",
  },
  {
    question: "SanAİ360 nasıl çalışır?",
    answer:
      "Araç ve ihtiyaç bilgilerinizi paylaşmanız, uygun hizmet kategorilerini keşfetmeniz ve sunulması halinde teklifleri karşılaştırmanız için tasarlanır. Bu web sitesi şu an tanıtım ve arayüz demosudur.",
  },
  {
    question: "Nasıl servis bulabilirim?",
    answer:
      "Hizmetler sayfasındaki kategorileri inceleyerek ihtiyacınıza uygun alanı keşfedebilirsiniz. Bu tanıtım sitesinde gerçek servis araması veya servis bağlantısı bulunmaz.",
  },
  {
    question: "Birden fazla teklif alabilir miyim?",
    answer:
      "Platformun hedeflenen deneyiminde teklifler karşılaştırılabilir. Bu sitedeki içerikler örnek arayüzdür; gerçek teklif talebi gönderilmez.",
  },
  {
    question: "Servis sürecimi takip edebilir miyim?",
    answer:
      "Servis sürecinin, işlem kayıtlarının ve araç geçmişinin tek bir yerde görüntülenmesi hedeflenen özellikler arasındadır. Şu an gerçek bir servis takibi yapılmamaktadır.",
  },
  {
    question: "SanAİ360 AI nedir?",
    answer:
      "Araçla ilgili belirtileri anlamaya yardımcı olmak ve uygun hizmet kategorilerine yönlendirmek üzere tasarlanan ön bilgilendirme deneyimidir. Profesyonel incelemenin veya kesin teşhisin yerine geçmez.",
  },
  {
    question: "İşletmemi platforma nasıl dahil edebilirim?",
    answer:
      "İşletmeler İçin sayfasındaki form, başvuru akışının önizlemesidir. Form verileri gönderilmez veya saklanmaz; gerçek başvuru altyapısı henüz bulunmamaktadır.",
  },
  {
    question: "Çekici ve vale hizmetleri nasıl çalışır?",
    answer:
      "Bu hizmet kategorilerinde araç alım ve teslim kolaylığı hedeflenir. Olası ücretler, mesafe, tahmini süre ve ek bedellerin işlem öncesinde açıkça belirtilmesi esastır.",
  },
];

export const siteLinks = {
  about: "/hakkimizda",
  contact: "/iletisim",
  faq: "/sikca-sorulanlar",
  businesses: "/isletmeler-icin",
  services: "/hizmetler",
};

export const valueProps = [
  {
    title: "Daha anlaşılır süreç",
    description:
      "İhtiyacınızı tarif etmekten işlem geçmişini görüntülemeye kadar otomotiv deneyimini sadeleştiren bir yaklaşım.",
    icon: ClipboardCheck,
  },
  {
    title: "Karşılaştırma imkânı",
    description:
      "Teklif kapsamını ve hizmet detaylarını daha bilinçli değerlendirmeye yardımcı olacak bir deneyim hedefi.",
    icon: Gauge,
  },
  {
    title: "Akıllı ön bilgilendirme",
    description:
      "Yapay zekâ destekli yönlendirme ile doğru soruları sormayı ve ilgili hizmet alanını keşfetmeyi kolaylaştırma.",
    icon: Sparkles,
  },
  {
    title: "Tek dijital deneyim",
    description:
      "Servis, çekici, oto yıkama ve vale gibi farklı otomotiv hizmetlerini tek bir çatı altında buluşturma vizyonu.",
    icon: Headset,
  },
];
