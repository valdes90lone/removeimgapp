import { ImagePlus, Sparkles } from "lucide-react";
import { UploadCard } from "../components/upload/UploadCard";
import { ResultCard } from "../components/result/ResultCard";

export default function HomePage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#171b1d] px-5 py-8 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_20%,rgba(130,158,163,0.28),transparent_42%),radial-gradient(ellipse_at_82%_75%,rgba(91,116,121,0.24),transparent_44%),linear-gradient(135deg,#20282b,#111719)]" />
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-slate-300/10 blur-[100px]" />
        <div className="absolute -right-20 top-10 h-96 w-96 rounded-full bg-cyan-100/10 blur-[120px]" />
      </div>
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

      <section className="mx-auto flex w-full max-w-5xl flex-col items-center pb-12 pt-16 text-center sm:pt-24">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/65">
          <Sparkles size={14} /> Suppression d'arrière-plan
        </span>
        <h1 className="max-w-3xl text-3xl font-light leading-tight tracking-tight text-white sm:text-5xl">
          Un fond propre.{" "}
          <span className="text-white/55">En quelques secondes.</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-white/55 sm:text-base">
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
