import { Download, Sparkles } from "lucide-react";

export function ResultCard() {
  return (
    <section className="card glass-panel min-h-80 text-left">
      <div className="card-body p-5 sm:p-7">
        <h2 className="card-title gap-3 text-sm font-medium text-white/85">
          <Sparkles size={20} className="text-white/60" />
          Résultat
        </h2>

        <div className="checkerboard mt-2 flex flex-1 flex-col items-center justify-center rounded-box border border-white/10 px-5 py-10 text-center">
          <Sparkles size={28} className="text-white/45" />
          <p className="mt-4 text-sm text-white/65">
            Votre image détourée apparaîtra ici
          </p>
          <p className="mt-2 text-xs text-white/35">Fond transparent</p>
        </div>

        <button type="button" disabled className="btn btn-sm btn-glass mt-4 w-full gap-2">
          <Download size={15} />
          Télécharger
        </button>
      </div>
    </section>
  );
}
