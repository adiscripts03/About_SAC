import CouncilCard from "./CouncilCard";

const COUNCIL_MEMBERS = [
  {
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAsFZEN2S_zJmp5f53iEr1XPBsOmMwRbShg8lCx-q7OelGv5_CoxUgrIuUTxhTftEOBQlvkm0gMIDaEyXZ5gEK-3uolZwVrvMgJiPF5fpF60RDmslHmXq4wZEbP3TzZTHLgbgTFHU_uSew-zeKczoMK974UZHZ_G3jDwv7lfaDKhGzQQT3sftFV32MUuGepg4g7Og-jdZ6EXXo61wJD-S_IctujL9W2Aw_JDpyTwlrYqhJ9X0QiLHm_NISsLcfqvhw-wud-eBwqCcE",
    imgAlt: "Dean of Student Affairs",
    badgeLabel: "Faculty Leadership",
    badgeBgClass: "bg-tertiary",
    name: "Dr. Arthur Vance",
    role: "Dean of Student Affairs",
    roleColorClass: "text-primary",
    quote:
      "Empowering the next generation of campus leaders is our core mandate.",
    rotateClass: "-rotate-1",
  },
  {
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuABtv9onflnaAW-a2yDAsyzj41R6jPMwh8M-V0vj0spSggPwbetRg0gK8FVUQWyu-mwKOMOXNizUlACLCrHGBZJA1pALfrfP3ZU--C_8WFzaAqiraSSgELPoqvR3zJ7fzy6tnVT99KTo9rFiJlQe_bT9lLyzDnOJWO_0JzaSrOhXyJdqQn6BuQjvqVhDpD5wKcD3q4XlHaSn9mLXwbBA0KqhqJNFNp0J-dUnamRBWX-r3L5rBsYzBPZhWDEuMSJc3E-L4j0XOEw0rc",
    imgAlt: "Faculty Advisor",
    badgeLabel: "Primary Mentor",
    badgeBgClass: "bg-secondary",
    name: "Prof. Elena Rossi",
    role: "Faculty Advisor",
    roleColorClass: "text-secondary",
    quote:
      "SAC is where academic excellence meets practical organizational leadership.",
    rotateClass: "rotate-1",
  },
];

export default function ExecutiveCouncil() {
  return (
    <section className="pt-12 pb-24 px-6 border-t-[5px] border-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="font-headline font-black text-6xl md:text-8xl uppercase tracking-tighter mb-4 italic">
            Executive Council
          </h2>
          <div className="h-[10px] w-64 bg-primary border-[3px] border-black"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {COUNCIL_MEMBERS.map((member) => (
            <CouncilCard key={member.name} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
}
