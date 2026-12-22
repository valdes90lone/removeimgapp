import type { ReactNode } from "react";
import { Upload } from "lucide-react";

interface UploadCardProps {
  icon: ReactNode;
}

export function UploadCard({ icon }: UploadCardProps) {
  return (
    <section className="card glass-panel min-h-80 text-left">
      <div className="card-body p-5 sm:p-7">
        <h2 className="card-title gap-3 text-sm font-medium text-white/85">
          <span className="text-white/60">{icon}</span>
          Image originale
        </h2>

        <label className="upload-zone mt-2 flex flex-1 cursor-pointer flex-col items-center justify-center rounded-box px-5 py-10 text-center">
          <Upload className="mb-4 text-white/65" size={28} />
          <span className="text-sm text-white/85">Déposez votre image ici</span>
          <span className="mt-2 text-xs text-white/45">
            ou sélectionnez un fichier depuis votre appareil
          </span>
          <input
            className="sr-only"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
          />
          <span className="btn btn-sm btn-glass mt-6 px-5 text-xs">
            Parcourir les fichiers
          </span>
        </label>

        <p className="mt-1 text-center text-[11px] text-white/40">
          PNG · JPG · WEBP · GIF
        </p>
      </div>
    </section>
  );
}
