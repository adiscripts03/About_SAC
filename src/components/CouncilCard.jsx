export default function CouncilCard({
  imgSrc,
  imgAlt,
  badgeLabel,
  badgeBgClass,
  name,
  role,
  roleColorClass,
  quote,
  rotateClass,
}) {
  return (
    <div
      className={`group bg-white border-[5px] border-black p-6 neo-shadow-hover transition-all flex flex-col md:flex-row gap-8 items-center ${rotateClass} hover:rotate-0`}
    >
      <div className="w-48 h-48 bg-gray-200 flex-shrink-0 border-[4px] border-black overflow-hidden neo-shadow-sm">
        <img
          alt={imgAlt}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
          src={imgSrc}
        />
      </div>
      <div>
        <span
          className={`inline-block ${badgeBgClass} text-black px-4 py-1 font-headline font-black text-sm uppercase mb-3 border-[3px] border-black neo-shadow-sm`}
        >
          {badgeLabel}
        </span>
        <h3 className="font-headline font-black text-4xl mb-1">{name}</h3>
        <p
          className={`${roleColorClass} font-black text-xl uppercase tracking-widest`}
        >
          {role}
        </p>
        <p className="mt-4 text-gray-700 font-bold italic text-lg leading-tight">
          &quot;{quote}&quot;
        </p>
      </div>
    </div>
  );
}
