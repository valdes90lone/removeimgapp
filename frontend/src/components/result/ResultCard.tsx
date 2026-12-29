import { AlertCircle, Download, LoaderCircle, Sparkles } from "lucide-react";
import type { ProcessingStatus } from "../../types/media";

type Props = {
  display: string | null;
  processing: ProcessingStatus;
  error: string | null;
  downloadName: string;
};

export function ResultCard({ display, processing, error, downloadName }: Props) {
  return (
    <section className="glass-panel flex h-full min-h-80 flex-col rounded-3xl p-5 text-left sm:p-7">
      <div className="flex items-center gap-3 text-sm font-medium text-white/85">
        <Sparkles size={20} className="text-white/60" />
        Résultat
      </div>

      <div
        className="mt-5 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(45deg,rgba(255,255,255,.045)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.045)_75%),linear-gradient(45deg,rgba(255,255,255,.045)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.045)_75%)] bg-size-[22px_22px] bg-position-[0_0,11px_11px] px-5 py-8 text-center"
        aria-live="polite"
      >
        {processing === "processing" ? (
          <>
            <LoaderCircle size={30} className="animate-spin text-white/60" />
            <p className="mt-4 text-sm text-white/65">
              Votre fichier est en cours de traitement...
            </p>
            <p className="mt-1 text-xs text-white/40">Cela peut prendre quelques instants.</p>
          </>
        ) : error ? (
          <>
            <AlertCircle size={30} className="text-red-300/80" />
            <p className="mt-4 max-w-sm text-sm text-red-100/90">{error}</p>
          </>
        ) : display ? (
          <>
            <img
              src={display}
              alt="Aperçu du média sans arrière-plan"
              className="max-h-64 max-w-full rounded-lg object-contain"
            />
            <p className="mt-3 text-xs text-white/45">
              Arrière-plan supprimé avec succès
            </p>
          </>
        ) : (
          <>
            <Sparkles size={28} className="text-white/45" />
            <p className="mt-4 text-sm text-white/65">
              Votre image détourée apparaîtra ici
            </p>
            <p className="mt-2 text-xs text-white/35">Fond transparent</p>
          </>
        )}
      </div>

      {display && processing !== "processing" && (
        <a
          href={display}
          download={downloadName}
          className="mt-4 inline-flex w-fit self-center items-center justify-center gap-2 rounded-full border border-white/15 bg-black/30 px-5 py-3 text-xs text-white/80 transition hover:bg-black/50"
        >
          <Download size={15} />
          Télécharger
        </a>
      )}
    </section>
  );
}
