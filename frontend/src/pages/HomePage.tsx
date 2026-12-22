import { ImagePlus, Sparkles } from "lucide-react";
import { UploadCard } from "../components/upload/UploadCard";
import { ResultCard } from "../components/result/ResultCard";

export default function HomePage() {
  return (
    <main className="app-shell px-5 py-8 sm:px-8">
      <header className="navbar mx-auto w-full max-w-6xl rounded-box border border-white/10 bg-black/15 px-4 backdrop-blur-xl">
        <a href="/" className="text-sm font-semibold tracking-[0.22em] text-white/90">
          REMOVEIMGAPP
        </a>
        <div className="ml-auto">
          <a href="/settings" className="btn btn-ghost btn-sm text-xs text-white/70 hover:bg-white/10">
            À propos
          </a>
        </div>
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-col items-center pb-12 pt-16 text-center sm:pt-24">
        <div className="badge badge-outline gap-2 border-white/20 bg-white/5 px-3 py-3 text-xs text-white/70">
          <Sparkles size={14} />
          Suppression d'arrière-plan
        </div>

        <h1 className="mt-5 max-w-3xl text-3xl font-light leading-tight tracking-tight text-white sm:text-5xl">
          Un fond propre. <span className="text-white/55">En quelques secondes.</span>
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-6 text-white/60 sm:text-base">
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
