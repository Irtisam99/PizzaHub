import Banner from "@/components/home/banner";
import Featured from "@/components/home/featured";
import HowItWorks from "@/components/home/how-it-works";
import WhyChoose from "@/components/home/why-choose";

export default function Home() {
  return (
    <main>
      <Banner />
      <Featured />
      <WhyChoose />
      <HowItWorks />
    </main>
  );
}
