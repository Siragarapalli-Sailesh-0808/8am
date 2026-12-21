export default function Loading() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full bg-[#FBF8F1]">
      <div className="mx-auto flex min-h-[28rem] max-w-6xl flex-col justify-center px-5 py-16 md:px-8">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
          LOADING
        </p>
        <p className="mt-4 font-serif text-2xl font-bold text-[#222222] sm:text-3xl">
          Preparing the 8am page.
        </p>
      </div>
    </main>
  );
}
