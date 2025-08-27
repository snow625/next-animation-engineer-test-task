import AnimatedHero from '@/components/AnimatedHero';
import AnimatedPopUp from '@/components/AnimatedWelcomePopUp';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a102b] to-[#2b1740]">
      <div className="flex  items-center justify-center">
        <AnimatedHero />
      </div>
      <AnimatedPopUp />
    </div>
  );
}
