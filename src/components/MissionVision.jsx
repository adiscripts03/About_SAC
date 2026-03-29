export default function MissionVision() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-16 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className="bg-secondary p-10 border-[5px] border-black neo-shadow -rotate-2 hover:-translate-y-2 transition-all duration-300 group">
        <h2 className="font-headline font-black text-5xl mb-6 uppercase text-black inline-block px-2 transition-colors">
          Our Mission
        </h2>
        <p className="text-2xl md:text-3xl font-black leading-tight text-black">
          To bridge the gap between students and administration through
          transparent communication, radical inclusivity, and relentless
          advocacy for student welfare.
        </p>
      </div>

      <div className="bg-tertiary p-10 border-[5px] border-black neo-shadow rotate-2 hover:-translate-y-2 transition-all duration-300 group">
        <h2 className="font-headline font-black text-5xl mb-6 uppercase text-black inline-block px-2 transition-colors">
          Our Vision
        </h2>
        <p className="text-2xl md:text-3xl font-black leading-tight text-black">
          A campus ecosystem where every student&apos;s creative energy is
          recognized, supported, and amplified to create lasting institutional
          change.
        </p>
      </div>
    </section>
  );
}
