import { Download, Sparkles } from "lucide-react";
import type { ProcessingStatus } from "../../types/media";

type Props = {
  display: string | null;
  processing: ProcessingStatus;
};
export function ResultCard({ display, processing }: Props) {
  return (
    <section className="glass-panel flex h-full min-h-80 flex-col rounded-3xl p-5 text-left sm:p-7">
      <div className="flex items-center gap-3 text-sm font-medium text-white/85">
        <Sparkles size={20} className="text-white/60" />
        Résultat
      </div>
      <div className="mt-5 flex flex-1 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(45deg,rgba(255,255,255,.045)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.045)_75%),linear-gradient(45deg,rgba(255,255,255,.045)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.045)_75%)] bg-size-[22px_22px] bg-position-[0_0,11px_11px] px-5 py-10 text-center">
        <Sparkles size={28} className="text-white/45" />
        {display ? (
          <img src={display}></img>
        ) : (
          <p
            className={[
              "flex mt-4 text-sm text-white/65",
              processing === "processing" && "hidden",
            ].join("")}
          >
            Votre image détourée apparaîtra ici
          </p>
        )}
        {processing === "processing" && (
          <div>
            <p className="mt-4 text-sm text-white/65">
              Votre image est en cours de traitement...
            </p>
            <span className="loading loading-spinner"></span>
          </div>
        )}
        <p className="mt-2 text-xs text-white/35">Fond transparent</p>
      </div>
      <button
        type="button"
        disabled={!display}
        className={[
          "mt-4 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs ",
          !display && "cursor-not-allowed",
          display && "btn btn-primary w-[50%] opacity-45 self-center bg-blue-500",
        ].join(" ")}
      >
        <Download size={15} />
        {display !== null && (
          <a href={display} download="no_bg.png">
            Télécharger
          </a>
        )}
      </button>
    </section>
  );
}
