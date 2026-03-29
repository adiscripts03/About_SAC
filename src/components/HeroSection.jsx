export default function HeroSection() {
  return (
    <section className="relative min-h-[400px] flex items-center justify-center p-6 lg:p-12">
      {/* Background decorative shapes */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border-[15px] border-primary rotate-12"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-tertiary -rotate-6"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 border-[8px] border-secondary rounded-full"></div>
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        <h1 className="font-headline font-black text-7xl md:text-[10rem] tracking-tighter text-black mb-4 uppercase leading-none skew-brutalist">
          About{" "}
          <span className="text-primary italic underline decoration-[10px] underline-offset-[10px]">
            SAC
          </span>
        </h1>
        <p className="font-headline font-black text-2xl md:text-3xl text-black bg-white inline-block px-6 py-2 border-[5px] border-black neo-shadow-sm max-w-3xl mx-auto leading-tight">
          Fueling campus creativity, leadership, and student life. We are the
          voice of the rebels.
        </p>
      </div>
    </section>
  );
}
