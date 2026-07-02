import { Hero } from "@/components/guide/Hero";
import { Navigation } from "@/components/guide/Navigation";
import { Ecosystem } from "@/components/guide/Ecosystem";
import { Quiz } from "@/components/guide/Quiz";
import { Essays } from "@/components/guide/Essays";
import { Glossary } from "@/components/guide/Glossary";
import { TechnicalGuide } from "@/components/guide/TechnicalGuide";
import { Footer } from "@/components/guide/Footer";

export default function Home() {
  return (
    <div className="grain relative flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <Ecosystem />
        <Quiz />
        <Essays />
        <Glossary />
        <TechnicalGuide />
      </main>
      <Footer />
    </div>
  );
}
