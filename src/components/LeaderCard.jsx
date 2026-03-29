export default function LeaderCard({
  imgSrc,
  imgAlt,
  name,
  role,
  roleColorClass,
  rotateClass,
}) {
  return (
    <div
      className={`border-[5px] border-black p-4 neo-shadow-hover transition-transform bg-white group ${rotateClass} hover:rotate-0`}
    >
      <div className="aspect-square border-[4px] border-black bg-slate-200 mb-6 overflow-hidden">
        <img
          alt={imgAlt}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
          src={imgSrc}
        />
      </div>
      <div className="p-2">
        <h4 className="font-headline font-black text-4xl mb-1">{name}</h4>
        <p
          className={`${roleColorClass} font-black text-lg uppercase tracking-widest border-t-[4px] border-black pt-2 inline-block`}
        >
          {role}
        </p>
      </div>
    </div>
  );
}
