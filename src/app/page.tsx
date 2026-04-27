import TrackingForm from "@/components/TrackingForm";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-10 sm:py-16">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
          Cek Resi
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 text-balance">
          Lacak paket dari JNE, J&amp;T, SiCepat, POS, TIKI, AnterAja, Wahana,
          Ninja, Lion Parcel, dan SPX/Shopee Express — cepat dan gratis.
        </p>
      </div>

      <TrackingForm />

      <footer className="mt-16 text-center text-xs text-slate-500 dark:text-slate-500">
        Data tracking disediakan oleh{" "}
        <a
          href="https://binderbyte.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-slate-700 dark:hover:text-slate-300"
        >
          BinderByte API
        </a>
        .
      </footer>
    </main>
  );
}
