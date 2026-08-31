import { Hero } from "@/components/scenes/Hero";
import { Problem } from "@/components/scenes/Problem";
import { OperatingModel } from "@/components/scenes/OperatingModel";
import { Capabilities } from "@/components/scenes/Capabilities";
import { BuildVsGc } from "@/components/scenes/BuildVsGc";
import { Clients } from "@/components/scenes/Clients";
import { Team } from "@/components/scenes/Team";
import { Close } from "@/components/scenes/Close";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <OperatingModel />
      <Capabilities />
      <BuildVsGc />
      <Clients />
      <Team />
      <Close />
    </main>
  );
}
