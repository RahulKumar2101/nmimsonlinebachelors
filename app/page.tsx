import Image from "next/image";
import Hero from "./components/sections/Hero";
import Specialisations from "./components/sections/Specialisations";
import LeadTheFuture from "./components/sections/LeadTheFuture";
import ImpactSection from "./components/sections/AboutAndForte";
import ProgramLearnMore from "./components/sections/ProgramLearnMore";
import CampusAddress from "./components/sections/CampusAddress";

export default function Home() {
  return (
   <>
   <Hero /> 
   <Specialisations />
   <LeadTheFuture />
   <ImpactSection />
   {/* <ProgramLearnMore /> */}
   <CampusAddress />
   </>
  );
}
