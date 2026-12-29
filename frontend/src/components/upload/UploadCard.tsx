import type { ChangeEvent, ReactNode } from "react";
import { Aperture, FileImage, Film, Image, Upload } from "lucide-react";

interface UploadCardProps {
  icon: ReactNode;
  onInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
  value: File | undefined;
}

export function UploadCard({ icon, onInputChange, value }: UploadCardProps) {
  return (
    <section className="card glass-panel h-full min-h-80 text-left">
      <div className="card-body p-5 sm:p-7">
        <h2 className="card-title gap-3 text-sm font-medium text-white/85">
          <span className="text-white/60">{icon}</span>
          Image originale
        </h2>

        <label className="upload-zone mt-2 flex flex-1 cursor-pointer flex-col items-center justify-center rounded-box px-5 py-10 text-center">
          <Upload className="mb-4 text-white/65" size={28} />
          <span className="max-w-full truncate text-sm text-white/85">
            {value ? value.name : "Déposez votre image ici"}
          </span>
          <span className="mt-2 text-xs text-white/45">
            {value
              ? `${(value.size / (1024 * 1024)).toFixed(2)} Mo · Cliquez pour remplacer`
              : "ou sélectionnez un fichier depuis votre appareil"}
          </span>
          <input
            className="sr-only"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={onInputChange}
          />
          <span className="btn btn-sm btn-glass mt-6 px-5 text-xs">
            Parcourir les fichiers
          </span>
        </label>

        <div
          className="mt-3 flex flex-wrap items-center justify-center gap-2"
          aria-label="Formats pris en charge"
        >
          <span className="badge badge-outline gap-1.5 border-white/15 px-3 py-3 text-[13px] text-white/65">
            <FileImage size={20} aria-hidden="true" /> PNG
          </span>
          <span className="badge badge-outline gap-1.5 border-white/15 px-3 py-3 text-[13px] text-white/65">
            <Image size={20} aria-hidden="true" /> JPG
          </span>
          <span className="badge badge-outline gap-1.5 border-white/15 px-3 py-3 text-[13px] text-white/65">
            <Aperture size={20} aria-hidden="true" /> WEBP
          </span>
          <span className="badge badge-outline gap-1.5 border-white/15 px-3 py-3 text-[13px] text-white/65">
            <Film size={20} aria-hidden="true" /> GIF
          </span>
        </div>
      </div>
    </section>
  );
}
