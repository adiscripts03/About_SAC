import LeaderCard from "./LeaderCard";

const LEADERS = [
  {
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAihFbYYp7hLNNx3hZHwQwAg8UCIeYKlf8Kii8esYgtYpCy70derFThbpn8bL7_FbHftMauF47sn7qCkPDYokJRIwl35j5RgpSeigBSYcCwa73JjzmPtMSHqALfY8DMgqOFWQEaRMGQtcq0spCV2j_DIBNdSV25SSRyHMYG50Uxw16ZggSyjI1A9ljHOjlse-wGSyCkFbMy09Dt-s3A3cKLEI9wwwgtYB95mu-2qQFW4e_wI4eW_uYcmM4w9jjIVURseCygg5Bq36M",
    imgAlt: "General Secretary",
    name: "Sarah Chen",
    role: "General Secretary",
    roleColorClass: "text-tertiary",
    rotateClass: "-rotate-2",
  },
  {
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBazyzVjlZz27-dnsRHvb5HopsAhF1HHRExkBBuDAV5DbmFUkhBMUMQ1wQEoVzW5yiLQBQ3IFuO8GEWu_Cc08RtINC6cpnoYnjTq4xlTekau7a432tKdFWV6nGr-3SjQ404kQqiAH7Q1HkFE4fZzJaBfMp94E3gYOrGK2DX1pTBzVV1WblZFBdgOIfj3o-5LiTHSpOU5-PKJxdGCamY51fhuNlsmsiQWZb_rtc3DbaLfu0Hl7v13l1tQ30CF2ZERWTyXFbRfozlwq8",
    imgAlt: "Cultural Secretary",
    name: "Marcus Thorne",
    role: "Cultural Secretary",
    roleColorClass: "text-secondary",
    rotateClass: "rotate-3",
  },
  {
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDHxTG0QMqVER13TAy8wzPF4Ferqx59qKlI8R9ueSfaIR3KG1FDcF0FqCGBP2a3mIyBcOZZdCsbej3FrAhht-Vmfiu4JOcrcrK3eiHYLZj12OX12O5-68OADfkoiNsDwoBt9smOj-H53QW_c1XjVBGbP7Z8njwW8sGRv3HdFy8LXm3yzoD_xGl0f5hbiQdrsmAhgNE4k9-uNzvI7qvX9HgRhv5r1JHQG2fBSJ-kT8ER8SqJRvJSkQaGLPF5YkZKeSy6x1i9CWX-imA",
    imgAlt: "Technical Secretary",
    name: "Amara Okafor",
    role: "Technical Secretary",
    roleColorClass: "text-primary",
    rotateClass: "-rotate-1",
  },
];

export default function LeadershipGrid() {
  return (
    <section className="py-24 px-6 border-y-[5px] border-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <h2 className="font-headline font-black text-6xl md:text-9xl uppercase tracking-tighter leading-none">
              SAC Leadership
            </h2>
            <p className="text-2xl font-black text-black uppercase tracking-widest mt-4 bg-secondary inline-block px-4 py-1 border-[3px] border-black">
              The 2024 - 2025 Core Team
            </p>
          </div>
          <div className="hidden md:block">
            <span className="material-symbols-outlined text-[120px] text-black opacity-10">
              groups
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {LEADERS.map((leader) => (
            <LeaderCard key={leader.name} {...leader} />
          ))}
        </div>
      </div>
    </section>
  );
}
