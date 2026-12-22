import { Download, Sparkles } from "lucide-react";

export function ResultCard() {
  return (
    <section className="glass-panel flex h-full min-h-[34rem] flex-col rounded-3xl p-5 text-left sm:p-7">
      <div className="flex items-center gap-3 text-sm font-medium text-white/85">
        <Sparkles size={20} className="text-white/60" />
        Résultat
      </div>
      <div className="mt-5 flex flex-1 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(45deg,rgba(255,255,255,.045)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.045)_75%),linear-gradient(45deg,rgba(255,255,255,.045)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.045)_75%)] bg-size-[22px_22px] bg-position-[0_0,11px_11px] px-5 py-10 text-center">
        <Sparkles size={28} className="text-white/45" />
        <p className="mt-4 text-sm text-white/65">
          Votre image détourée apparaîtra ici
        </p>
        <p className="mt-2 text-xs text-white/35">Fond transparent</p>
      </div>
      <button
        type="button"
        disabled
        className="dark-glass-button mt-4 inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full px-5 py-3 text-xs opacity-45"
      >
        <Download size={15} /> Télécharger
      </button>
    </section>
  );
}
