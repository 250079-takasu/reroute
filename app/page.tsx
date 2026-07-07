import PhoneFrame from "@/components/PhoneFrame";
import Header from "@/components/Header";
import CurrentCard from "@/components/CurrentCard";

export default function Home() {
  return (
    <PhoneFrame>
      <Header />

      <main>
        <CurrentCard />
      </main>
    </PhoneFrame>
  );
}