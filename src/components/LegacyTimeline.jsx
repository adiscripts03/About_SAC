import TimelineItem from "./TimelineItem";

const TIMELINE_ITEMS = [
  {
    year: "24-25",
    yearBgClass: "bg-primary",
    yearTextClass: "text-white",
    yearRotateClass: "rotate-3",
    name: "Jordan Sterling",
    titleColorClass: "text-primary",
    titleBorderClass: "border-primary",
    cardBgClass: "bg-white",
    cardTextClass: "text-black",
    cardRotateClass: "-rotate-2",
    reversed: false,
  },
  {
    year: "23-24",
    yearBgClass: "bg-secondary",
    yearTextClass: "text-black",
    yearRotateClass: "-rotate-3",
    name: "Sofia Mendez",
    titleColorClass: "text-primary",
    titleBorderClass: "border-primary",
    cardBgClass: "bg-tertiary",
    cardTextClass: "text-black",
    cardRotateClass: "rotate-1",
    reversed: true,
  },
  {
    year: "22-23",
    yearBgClass: "bg-black",
    yearTextClass: "text-tertiary",
    yearRotateClass: "rotate-1",
    name: "Kenji Tanaka",
    titleColorClass: "text-tertiary",
    titleBorderClass: "border-tertiary",
    cardBgClass: "bg-white",
    cardTextClass: "text-black",
    cardRotateClass: "-rotate-3",
    reversed: false,
  },
];

export default function LegacyTimeline() {
  return (
    <section className="py-24 px-6 relative overflow-hidden border-t-[10px] border-black">
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="font-headline font-black text-6xl md:text-9xl uppercase mb-32 tracking-tighter text-left leading-none">
          <span className="bg-black text-white px-6 inline-block mb-4 -rotate-2">
            Legacy
          </span>
          <br />
          <span className="bg-primary text-white px-6 inline-block rotate-3 border-[6px] border-black">
            Timeline
          </span>
        </h2>

        <div className="relative space-y-40">
          {/* Jagged Vertical Spine */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[20px] bg-black border-[4px] hidden md:block jagged-line border-black"></div>

          {TIMELINE_ITEMS.map((item) => (
            <TimelineItem key={item.year} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
