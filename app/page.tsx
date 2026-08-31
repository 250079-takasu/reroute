import Link from "next/link";
import PhoneFrame from "@/components/PhoneFrame/PhoneFrame";
import Header from "@/components/Header/Header";
import CurrentCard from "@/components/CurrentCard/CurrentCard";
import Timeline from "@/components/Timeline/Timeline";
import AICard from "@/components/AICard/AICard";
import AddButton from "@/components/AddButton/AddButton";

export default function Home() {
  return (
    <PhoneFrame>
      <Header />

      <main>
        <CurrentCard />

        <Timeline />

        <AICard />

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            margin: "24px 0",
          }}
        >
          
        </div>
      </main>

      <AddButton />
    </PhoneFrame>
  );
}