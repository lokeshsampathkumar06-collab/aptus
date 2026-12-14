import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Featured from "@/components/Featured";
import Capabilities from "@/components/Capabilities";
import Industries from "@/components/Industries";
import Platforms from "@/components/Platforms";
import Results from "@/components/Results";
import Insights from "@/components/Insights";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import Interactions from "@/components/Interactions";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <Featured />
        <Capabilities />
        <Industries />
        <Platforms />
        <Results />
        <Insights />
        <Cta />
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
