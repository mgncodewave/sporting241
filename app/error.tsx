"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="grid min-h-[70svh] place-items-center px-5 pt-32 text-center">
      <div>
        <h1 className="display text-4xl">Un incident est survenu</h1>
        <p className="mt-3 text-white/85">Réessayez dans un instant.</p>
        <button type="button" onClick={reset} className="btn btn-primary mt-6">Réessayer</button>
      </div>
    </section>
  );
}
