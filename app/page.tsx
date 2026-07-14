import PhoneFrame from "@/components/PhoneFrame";
import Header from "@/components/Header";
import CurrentCard from "@/components/CurrentCard";
import Timeline from "@/components/Timeline";

export default function Home() {
  return (
    <PhoneFrame>
      <Header />

      <main>
        <CurrentCard />
        <Timeline />
      </main>
    </PhoneFrame>
  );
}