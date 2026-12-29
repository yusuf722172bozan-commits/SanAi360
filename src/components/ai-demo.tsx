"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Bot, RotateCcw, Sparkles, UserRound } from "lucide-react";

type Message = {
  role: "assistant" | "user";
  content: string;
};

const sampleReply =
  "Bu belirti birden fazla nedenle ortaya çıkabilir; buradan kesin arıza teşhisi koyamam. Öncelikle aracınızdaki uyarı ışıklarını ve sesin ne zaman duyulduğunu not edin. Daha sağlıklı değerlendirme için profesyonel bir servis incelemesi gerekir. İsterseniz mekanik bakım ve kontrol kategorisini inceleyebilirsiniz.";

export function AiDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Merhaba! Aracınızla ilgili yaşadığınız durumu anlatın. Size yalnızca genel ön bilgilendirme sunabilirim.",
    },
  ]);
  const [input, setInput] = useState("");

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((current) => [
      ...current,
      { role: "user", content: text },
      { role: "assistant", content: sampleReply },
    ]);
    setInput("");
  }

  return (
    <section className="overflow-hidden border border-white/10 bg-[#e8f1f0] shadow-2xl shadow-black/30">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
            <Sparkles size={18} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">SanAİ360 AI</p>
            <p className="mt-0.5 text-xs text-slate-500">Arayüz demosu · çevrimdışı</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Sohbeti sıfırla"
          title="Sohbeti sıfırla"
          onClick={() =>
            setMessages([
              {
                role: "assistant",
                content:
                  "Merhaba! Aracınızla ilgili yaşadığınız durumu anlatın. Size yalnızca genel ön bilgilendirme sunabilirim.",
              },
            ])
          }
          className="grid size-9 place-items-center text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="flex min-h-[330px] max-h-[430px] flex-col gap-4 overflow-y-auto p-5" aria-live="polite" aria-label="Sohbet mesajları">
        {messages.map((message, index) => (
          <div
            key={`${index}-${message.role}`}
            className={`flex items-start gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <span
              className={`grid size-8 shrink-0 place-items-center ${
                message.role === "assistant"
                  ? "border border-cyan-300/20 bg-cyan-300/10 text-cyan-200"
                  : "border border-white/10 bg-white/[0.06] text-slate-300"
              }`}
            >
              {message.role === "assistant" ? (
                <Bot size={15} aria-hidden="true" />
              ) : (
                <UserRound size={15} aria-hidden="true" />
              )}
            </span>
            <p
              className={`max-w-[85%] px-4 py-3 text-sm leading-6 ${
                message.role === "assistant"
                  ? "border border-white/[0.06] bg-white/[0.035] text-slate-300"
                  : "bg-cyan-300/[0.12] text-slate-100"
              }`}
            >
              {message.content}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={submitMessage} className="border-t border-white/10 p-4">
        <label className="sr-only" htmlFor="ai-message">
          Araçla ilgili sorunuzu yazın
        </label>
        <div className="flex items-center gap-2 border border-white/10 bg-[#dfeceb] p-1.5 pl-3 focus-within:border-cyan-200/60">
          <input
            id="ai-message"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Aracınızda neler oluyor?"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-600"
          />
          <button
            type="submit"
            className="grid size-10 shrink-0 place-items-center bg-cyan-300 text-[#061018] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Mesajı gönder"
            disabled={!input.trim()}
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-3 text-[0.69rem] leading-5 text-slate-500">
          Bu önceden tanımlı örnek yanıtları kullanan bir arayüz demosudur; gerçek
          AI servisine bağlanmaz ve teşhis koymaz.
        </p>
      </form>
    </section>
  );
}
