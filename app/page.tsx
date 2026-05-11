import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import AuditForm from "@/components/AuditForm";

export default function Home() {
  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <AuditForm />
    </main>
  );
}