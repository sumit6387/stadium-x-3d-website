import { HeroContent } from "./HeroContent";

/** Transparent 100vh frame over the fixed stadium canvas; only the text panel takes pointer events. */
export function HeroSection() {
  return (
    <section id="top" data-view="aerial" aria-label="Stadium hero"
      className="pointer-events-none relative flex min-h-[100svh] items-end px-5 pb-10 pt-28 md:px-10 md:landscape:items-center md:landscape:pb-0 xl:px-16">
      <div className="absolute inset-y-0 left-0 hidden w-[60%] md:landscape:block bg-gradient-to-r from-bg/85 via-bg/30 to-transparent transition-opacity duration-500 in-data-[exploring=true]:opacity-0" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-bg via-bg/80 to-transparent transition-opacity duration-500 in-data-[exploring=true]:opacity-0 md:landscape:h-40 md:landscape:via-transparent" aria-hidden />
      <div className="relative mx-auto w-full max-w-7xl">
        <HeroContent />
      </div>
    </section>
  );
}
