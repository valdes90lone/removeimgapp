import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import ScrollReveal from "scrollreveal";
import { ImagePlus, Sparkles } from "lucide-react";
import { UploadCard } from "../components/upload/UploadCard";
import { ResultCard } from "../components/result/ResultCard";
import { removeBackground } from "../services/mediaService";
import type { ProcessingStatus } from "../types/media";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];

export default function HomePage() {
  const [imageObject, setImageObject] = useState<File | undefined>();
  const [display, setDisplay] = useState<string | null>(null);
  const [status, setStatus] = useState<ProcessingStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Format non pris en charge. Choisissez un fichier PNG, JPG, WEBP ou GIF.");
      setStatus("error");
      setImageObject(undefined);
      setDisplay(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Le fichier est trop volumineux. La taille maximale autorisée est de 10 Mo.");
      setStatus("error");
      setImageObject(undefined);
      setDisplay(null);
      return;
    }

    setError(null);
    setImageObject(file);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveal = ScrollReveal();
    reveal.reveal("[data-reveal]", {
      origin: "bottom",
      distance: "28px",
      duration: 850,
      delay: 100,
      interval: 130,
      opacity: 0,
      scale: 0.98,
      easing: "cubic-bezier(0.2, 0.65, 0.3, 1)",
      reset: false,
      viewFactor: 0.12,
    });

    return () => reveal.destroy();
  }, []);

  useEffect(() => {
    if (!imageObject) return;

    const controller = new AbortController();
    let objectUrl: string | null = null;

    async function processFile() {
      setStatus("processing");
      setError(null);
      setDisplay(null);

      try {
        const result = await removeBackground(imageObject, controller.signal);
        objectUrl = URL.createObjectURL(result);
        setDisplay(objectUrl);
        setStatus("success");
      } catch (cause) {
        if (cause instanceof DOMException && cause.name === "AbortError") return;

        setError(
          cause instanceof Error
            ? cause.message
            : "Une erreur inattendue est survenue. Veuillez réessayer.",
        );
        setStatus("error");
      }
    }

    void processFile();

    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [imageObject]);

  const isGif = imageObject?.type === "image/gif";
  const downloadName = isGif ? "removeimgapp-sans-fond.gif" : "removeimgapp-sans-fond.png";

  return (
    <main className="app-shell px-5 py-8 sm:px-8">
      <header
        data-reveal
        className="mx-auto flex w-full max-w-6xl items-center justify-between"
      >
        <a href="/" className="text-sm font-semibold tracking-[0.22em] text-white/90">
          REMOVEIMGAPP
        </a>
        <a
          href="/settings"
          className="rounded-full border border-white/15 bg-black/20 px-4 py-2 text-xs text-white/75 backdrop-blur-xl transition hover:bg-black/35"
        >
          À propos
        </a>
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-col items-center pb-8 pt-8 text-center sm:pt-24">
        <span
          data-reveal
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/65"
        >
          <Sparkles size={14} /> Suppression d'arrière-plan
        </span>
        <h1
          data-reveal
          className="max-w-3xl text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl"
        >
          Un fond propre. <span className="text-white/55">En quelques secondes.</span>
        </h1>
        <p
          data-reveal
          className="mt-4 max-w-xl text-sm leading-6 text-white/70 sm:text-base"
        >
          Importez une image ou un GIF. RemoveImgApp s'occupe du reste.
        </p>

        <div className="mt-12 grid w-full grid-cols-1 items-stretch gap-10 md:grid-cols-2">
          <div data-reveal className="h-full">
            <UploadCard
              icon={<ImagePlus size={20} />}
              value={imageObject}
              onInputChange={handleInputChange}
            />
          </div>
          <div data-reveal className="h-full">
            <ResultCard
              display={display}
              processing={status}
              error={error}
              downloadName={downloadName}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
