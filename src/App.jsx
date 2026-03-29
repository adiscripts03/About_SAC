import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MissionVision from "./components/MissionVision";
import ExecutiveCouncil from "./components/ExecutiveCouncil";
import LeadershipGrid from "./components/LeadershipGrid";
import SecretaryMessage from "./components/SecretaryMessage";
import LegacyTimeline from "./components/LegacyTimeline";

export default function App() {
  return (
    <div className="bg-background font-body text-black selection:bg-primary selection:text-white grid-pattern">
      <Navbar />
      <main className="overflow-x-hidden">
        <HeroSection />
        <MissionVision />
        <ExecutiveCouncil />
        <LeadershipGrid />
        <SecretaryMessage />
        <LegacyTimeline />
      </main>
    </div>
  );
}
