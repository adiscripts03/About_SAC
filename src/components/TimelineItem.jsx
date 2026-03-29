export default function TimelineItem({
  year,
  yearBgClass,
  yearTextClass,
  yearRotateClass,
  name,
  titleColorClass,
  titleBorderClass,
  cardBgClass,
  cardTextClass,
  cardRotateClass,
  reversed,
}) {
  return (
    <div
      className={`relative flex flex-col ${
        reversed ? "md:flex-row-reverse" : "md:flex-row"
      } items-center w-full`}
    >
      {/* Year block */}
      <div
        className={`md:w-1/2 flex justify-start ${
          reversed ? "md:pl-16" : "md:justify-end md:pr-16"
        } z-10`}
      >
        <div
          className={`${yearBgClass} p-6 border-[8px] border-black neo-shadow ${yearRotateClass} group hover:rotate-0 transition-all duration-300`}
        >
          <span
            className={`font-headline font-black text-7xl md:text-9xl tracking-tighter ${yearTextClass}`}
          >
            {year}
          </span>
        </div>
      </div>

      {/* Name card */}
      <div
        className={`md:w-1/2 flex justify-start ${
          reversed ? "md:justify-end md:pr-16" : "md:pl-16"
        } mt-10 md:mt-0 z-20`}
      >
        <div
          className={`${cardBgClass} ${cardTextClass} p-10 border-[8px] border-black neo-shadow-sm ${cardRotateClass} w-full md:w-auto min-w-[320px]`}
        >
          <h4 className="font-headline font-black text-5xl uppercase leading-none mb-2">
            {name}
          </h4>
          <p
            className={`font-black ${titleColorClass} text-2xl uppercase tracking-[0.2em] border-b-[6px] ${titleBorderClass} inline-block`}
          >
            Secretary
          </p>
        </div>
      </div>
    </div>
  );
}
