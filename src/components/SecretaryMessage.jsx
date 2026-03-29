export default function SecretaryMessage() {
  return (
    <section className="py-12 px-6 overflow-hidden">
      <div className="mx-auto max-w-4xl">
        <div className="relative bg-primary border-[8px] border-black p-8 md:p-12 neo-shadow rotate-1 hover:rotate-0 transition-transform duration-500">
          {/* Floating quote icon */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-tertiary border-[5px] border-black flex items-center justify-center -rotate-12 neo-shadow-sm">
            <span className="material-symbols-outlined text-black text-5xl font-black">
              format_quote
            </span>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-2/3">
              <h2 className="font-headline font-black text-4xl md:text-5xl uppercase mb-4 leading-none text-white skew-brutalist">
                Message from SAC Secretary
              </h2>
              <p className="text-lg md:text-xl font-black leading-tight mb-6 text-white">
                Student life isn&apos;t just about what happens in the lecture
                hall. It&apos;s about the connections we build, the events we
                organize, and the legacy we leave behind. We are building a
                culture of radical creativity.
              </p>
              <div className="inline-block bg-white p-3 border-[4px] border-black neo-shadow-sm">
                <h4 className="font-headline font-black text-2xl">
                  Jordan Sterling
                </h4>
                <p className="font-black text-primary uppercase tracking-widest text-sm">
                  Secretary, SAC (2024-25)
                </p>
              </div>
            </div>

            <div className="lg:w-1/3 w-3/4">
              <div className="aspect-square border-[6px] border-black bg-white -rotate-6 overflow-hidden neo-shadow group hover:rotate-0 transition-all">
                <img
                  alt="Jordan Sterling"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDr39gGLuTejSIf1DwnRu-WgJIP78xWm0F31XQXcakNT3iR-WBv41oFo-q3fsnK5TXsZmwVQIOSDoK-Gsb_-Bg71Jlkk-nh9y2OIAGBIR0XB-acgtCpAYqNa_BkmadXKVmk-JGrPQiiVgzz5mRaqZl-xxk3-ZLpNQgxm4nncXrD7Z6triUqHSR-ogWDkHDhLxyXPNClwi23OVbQVe5WkXOJtp-VTzO_mzEh0OpWyE5wbUFVzJf2HwCuVnSxDzGdwCRFXwNSPnyH10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
