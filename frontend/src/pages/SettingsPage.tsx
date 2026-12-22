import { Link } from "react-router";

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-[#171b1d] px-6 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="text-sm text-white/60 hover:text-white">← Retour</Link>
        <h1 className="mt-8 text-3xl font-light">À propos de RemoveImgApp</h1>
        <p className="mt-3 text-sm leading-6 text-white/60">Une application dédiée à la suppression d'arrière-plan des images et GIF animés. Cette page sera complétée pendant le développement.</p>
      </div>
    </main>
  );
}
