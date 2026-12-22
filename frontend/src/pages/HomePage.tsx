import { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import { ImagePlus, Sparkles } from "lucide-react";
import { UploadCard } from "../components/upload/UploadCard";
import { ResultCard } from "../components/result/ResultCard";

export default function HomePage() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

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

    return () => {
      reveal.destroy();
    };
  }, []);

  return (
    <main className="app-shell px-5 py-8 sm:px-8">
      <header
        data-reveal
        className="mx-auto flex w-full max-w-6xl items-center justify-between"
      >
        <a
          href="/"
          className="text-sm font-semibold tracking-[0.22em] text-white/90"
        >
          REMOVEIMGAPP
        </a>
        <a
          href="/settings"
          className="rounded-full border border-white/15 bg-black/20 px-4 py-2 text-xs text-white/75 backdrop-blur-xl transition hover:bg-black/35"
        >
          À propos
        </a>
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-col items-center pb-12 pt-10 text-center sm:pt-24">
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
          Un fond propre.{" "}
          <span className="text-white/55">En quelques secondes.</span>
        </h1>
        <p
          data-reveal
          className="mt-4 max-w-xl text-sm leading-6 text-white/70 sm:text-base"
        >
          Importez une image ou un GIF. RemoveImgApp s'occupe du reste.
        </p>
        <div className="mt-12 grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          <div data-reveal className="h-full">
            <UploadCard icon={<ImagePlus size={20} />} />
          </div>
          <div data-reveal className="h-full">
            <ResultCard />
          </div>
        </div>
      </section>
    </main>
  );
}
