"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function DemoForm({
  kind,
}: {
  kind: "business" | "contact";
}) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  }

  const business = kind === "business";

  return (
    <form onSubmit={handleSubmit} className="surface-card p-6 md:p-8">
      <p className="mb-6 border-l-2 border-cyan-300 bg-cyan-300/[0.06] px-4 py-3 text-xs leading-6 text-slate-300">
        Bu form bir arayüz demosudur. Bilgileriniz gönderilmez veya kaydedilmez.
      </p>
      {submitted ? (
        <div className="flex min-h-64 flex-col items-start justify-center" role="status" aria-live="polite">
          <CheckCircle2 size={34} className="text-cyan-200" aria-hidden="true" />
          <h3 className="mt-5 font-display text-xl font-semibold">
            {business ? "Başvuru demosu tamamlandı" : "Mesaj demosu tamamlandı"}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
            Bu önizleme herhangi bir veri göndermedi. Gerçek iletişim altyapısı
            henüz hazır değil.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-5 text-sm font-semibold text-cyan-200 hover:text-white"
          >
            Formu yeniden görüntüle
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {business && (
            <Field label="İşletme adı" name="business" placeholder="İşletmenizin adı" required />
          )}
          <Field label="Ad soyad" name="name" placeholder="Adınız ve soyadınız" required />
          <Field
            label="E-posta"
            name="email"
            type="email"
            placeholder="ornek@eposta.com"
            required
          />
          <Field
            label="Telefon (isteğe bağlı)"
            name="phone"
            type="tel"
            placeholder="Telefon numaranız"
          />
          {business && (
            <label className="block text-sm text-slate-300">
              Hizmet alanı
              <select className="field-control mt-2" name="category" defaultValue="" required>
                <option value="" disabled>
                  Seçiniz
                </option>
                <option>Oto servis ve tamir</option>
                <option>Çekici hizmeti</option>
                <option>Oto yıkama</option>
                <option>Diğer otomotiv hizmeti</option>
              </select>
            </label>
          )}
          <label className={`block text-sm text-slate-300 ${business ? "sm:col-span-2" : ""}`}>
            {business ? "Kısaca işletmenizden bahsedin" : "Mesajınız"}
            <textarea
              className="field-control mt-2 min-h-32 resize-y"
              name="message"
              placeholder={business ? "Hizmetleriniz ve beklentileriniz..." : "Size nasıl yardımcı olabiliriz?"}
              required
            />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="button-primary w-full sm:w-auto">
              {business ? "Başvuru demosunu tamamla" : "Mesaj demosunu gönder"}
              <Send size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm text-slate-300">
      {label}
      <input
        className="field-control mt-2"
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={name === "name" ? "name" : name === "email" ? "email" : undefined}
      />
    </label>
  );
}
