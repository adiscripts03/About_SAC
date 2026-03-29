const NAV_LINKS = [
  { label: "Home", hoverClass: "hover:bg-primary hover:text-white" },
  { label: "Clubs", hoverClass: "hover:bg-secondary hover:text-on-secondary" },
  { label: "Events", hoverClass: "hover:bg-tertiary hover:text-on-tertiary" },
  { label: "Profile", hoverClass: "hover:bg-black hover:text-white" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#F8FAFC] border-b-[5px] border-black flex justify-between items-center w-full px-6 py-4 max-w-none">
      <div className="flex items-center gap-12">
        <div className="text-4xl font-black text-black uppercase tracking-tighter font-headline border-[5px] border-black px-3 py-1 bg-white neo-shadow-sm">
          SAC
        </div>
        <div className="hidden md:flex gap-10 items-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              className={`font-headline font-black tracking-tight text-base text-black ${link.hoverClass} px-2 transition-all`}
              href="#"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-6">
        <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform font-black text-3xl">
          notifications
        </span>
        <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform font-black text-3xl">
          person_outline
        </span>
      </div>
    </nav>
  );
}
