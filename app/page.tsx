import Header from "./components/Header";
import ScrollBuilding from "./components/ScrollBuilding";
import Marquee from "./components/Marquee";
import HomepageContent from "./components/HomepageContent";
import UnderMaintenance from "./components/UnderMaintenance";
import { HOMEPAGE_MAINTENANCE } from "./maintenance";

export default function Home() {
  if (HOMEPAGE_MAINTENANCE) return <UnderMaintenance title="PEOPLE'S EDUCATION PROGRAMME" />;

  return (
    <>
      <div className="sticky top-0 z-0">
        <Header />
      </div>

      <ScrollBuilding />

      <div className="relative z-20 -mt-1 bg-[#23150d] text-[#d49b6a] py-3.5 sm:py-4 overflow-hidden w-full">
        <Marquee />
      </div>
      <HomepageContent />
    </>
  );
}
