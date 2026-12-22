import { ImagePlus, Sparkles } from "lucide-react";
import { UploadCard } from "../components/upload/UploadCard";
import { ResultCard } from "../components/result/ResultCard";

export default function HomePage() {
  return (
    <main className="app-shell px-5 py-8 sm:px-8">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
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
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/65">
          <Sparkles size={14} /> Suppression d'arrière-plan
        </span>
        <h1 className="max-w-3xl text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl">
          Un fond propre.{" "}
          <span className="text-white/55">En quelques secondes.</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-white/70 sm:text-base">
          Importez une image ou un GIF. RemoveImgApp s'occupe du reste.
        </p>
        <div className="mt-12 grid w-full grid-cols-1 gap-5 md:grid-cols-2">
          <UploadCard icon={<ImagePlus size={20} />} />
          <ResultCard />
        </div>
      </section>
    </main>
  );
}
