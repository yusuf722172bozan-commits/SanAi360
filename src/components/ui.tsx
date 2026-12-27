import Link from "next/link";
import Image from "next/image";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : ""}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`section-title ${centered ? "mx-auto" : ""}`}>{title}</h2>
      {description && (
        <p className={`section-copy ${centered ? "mx-auto" : ""}`}>{description}</p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/[0.06] pt-36 md:pt-44">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080b12] via-[#080b12]/95 to-[#080b12]/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080b12] via-transparent to-[#080b12]/45" />
      <div className="container-shell relative pb-20 md:pb-28">
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.06em] sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}

export function IconCard({
  icon: Icon,
  title,
  description,
  number,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  number?: string;
}) {
  return (
    <Reveal>
      <article className="surface-card group relative h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/35 md:p-7">
        {number && (
          <span className="absolute right-6 top-6 font-display text-xs font-semibold tracking-[0.15em] text-slate-500">
            {number}
          </span>
        )}
        <span className="grid size-11 place-items-center border border-cyan-300/25 bg-cyan-300/[0.07] text-cyan-200 transition group-hover:bg-cyan-300/15">
          <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <h3 className="mt-7 font-display text-lg font-semibold tracking-tight text-white">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
      </article>
    </Reveal>
  );
}

export function ServiceCard({
  title,
  description,
  image,
  icon: Icon,
}: {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
}) {
  return (
    <Reveal>
      <article className="group overflow-hidden border border-white/10 bg-[#101827] transition duration-300 hover:-translate-y-1 hover:border-cyan-200/35">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/70 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-5 grid size-10 place-items-center border border-white/20 bg-[#080b12]/75 text-cyan-200 backdrop-blur">
            <Icon size={19} aria-hidden="true" />
          </span>
        </div>
        <div className="p-5">
          <h3 className="font-display text-lg font-semibold tracking-tight">{title}</h3>
          <p className="mt-2 min-h-14 text-sm leading-6 text-slate-400">{description}</p>
          <Link
            href="/nasil-calisir"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition group-hover:gap-3"
          >
            İncele <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

export function CallToAction({
  title,
  description,
  buttonLabel = "Nasıl çalıştığını gör",
  href = "/nasil-calisir",
}: {
  title: string;
  description: string;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <section className="container-shell pb-20 md:pb-28">
      <div className="relative overflow-hidden border border-cyan-200/20 bg-[linear-gradient(120deg,#101c2a_0%,#101827_58%,#0b1724_100%)] px-7 py-12 md:px-14 md:py-16">
        <div className="absolute -right-20 -top-40 size-96 rounded-full border border-cyan-200/10" />
        <div className="absolute -right-4 -top-24 size-64 rounded-full border border-cyan-200/[0.08]" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <Eyebrow>Bir sonraki adım</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.05em] md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
              {description}
            </p>
          </div>
          <Link href={href} className="button-primary shrink-0">
            {buttonLabel} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
