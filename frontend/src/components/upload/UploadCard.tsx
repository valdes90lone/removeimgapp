import type { ReactNode } from "react";
import { Upload } from "lucide-react";

interface UploadCardProps { icon: ReactNode; }

export function UploadCard({ icon }: UploadCardProps) {
  return (
    <section className="glass-panel flex min-h-80 flex-col rounded-3xl p-5 text-left sm:p-7">
      <div className="flex items-center gap-3 text-sm font-medium text-white/85">
        <span className="text-white/60">{icon}</span>Image originale
      </div>
      <label className="mt-5 flex flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/25 bg-white/[0.035] px-5 py-10 text-center transition hover:bg-white/[0.07]">
        <Upload className="mb-4 text-white/65" size={28} />
        <span className="text-sm text-white/85">Déposez votre image ici</span>
        <span className="mt-2 text-xs text-white/45">ou sélectionnez un fichier depuis votre appareil</span>
        <input className="sr-only" type="file" accept="image/png,image/jpeg,image/webp,image/gif" />
        <span className="dark-glass-button mt-6 rounded-full px-5 py-2.5 text-xs">Parcourir les fichiers</span>
      </label>
      <p className="mt-4 text-center text-[11px] text-white/40">PNG · JPG · WEBP · GIF</p>
    </section>
  );
}
