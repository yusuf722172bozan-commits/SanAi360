import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, services } from "@/data/site";

const legalLinks = [
  { title: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
  { title: "Kullanım Koşulları", href: "/kullanim-kosullari" },
  { title: "KVKK Bilgilendirme", href: "/kvkk" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#dfeceb]">
      <div className="container-shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
        <div className="max-w-sm">
          <Link href="/" className="font-display text-xl font-bold tracking-[-0.06em]">
            SanAİ<span className="text-cyan-300">360</span>
          </Link>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Araç sahiplerini, servisleri ve tamamlayıcı hizmetleri tek bir dijital
            deneyimde buluşturmayı hedefliyoruz.
          </p>
          <p className="mt-5 text-xs leading-6 text-slate-500">
            Bu web sitesi tanıtım amaçlıdır. Gerçek hizmet sağlayıcı bağlantısı
            veya işlem sunmaz.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Keşfet</h2>
          <ul className="mt-4 space-y-3">
            {navigation.slice(1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-slate-400 transition-colors hover:text-cyan-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Hizmet kategorileri</h2>
          <ul className="mt-4 space-y-3">
            {services.slice(0, 4).map((service) => (
              <li key={service.title}>
                <Link
                  href="/hizmetler"
                  className="text-sm text-slate-400 transition-colors hover:text-cyan-200"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">İletişim</h2>
          <p className="mt-4 text-sm text-slate-400">E-posta: eklenecek</p>
          <p className="mt-2 text-sm text-slate-400">Telefon: eklenecek</p>
          <p className="mt-2 text-sm text-slate-500">Sosyal bağlantılar hazırlanıyor.</p>
          <Link
            href="/iletisim"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 hover:text-white"
          >
            İletişim sayfası <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <div className="mt-6 flex flex-col items-start gap-2">
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-slate-500 transition-colors hover:text-slate-300"
              >
                {item.title} <span className="text-cyan-300/70">(taslak)</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/[0.07]">
        <div className="container-shell flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SanAİ360. Tüm hakları saklıdır.</p>
          <p>Fikir aşamasındaki bir platform deneyimi.</p>
        </div>
      </div>
    </footer>
  );
}
