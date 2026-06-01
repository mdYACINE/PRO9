import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Program } from "@/components/sections/Program";
import { CitizensForm } from "@/components/sections/CitizensForm";
import { News } from "@/components/sections/News";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "كريم بلقاسم — الرئاسيات الجزائرية" },
      {
        name: "description",
        content:
          "كريم بلقاسم، مرشح للانتخابات الرئاسية. جزائر جديدة، معاً: البرنامج، الرؤية والالتزامات من أجل المواطنين.",
      },
      { property: "og:title", content: "كريم بلقاسم — الرئاسيات الجزائرية" },
      {
        property: "og:description",
        content: "جزائر جديدة. معاً. اكتشف البرنامج الانتخابي وانضم إلى الحملة الآن.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Program />
        <CitizensForm />
        <News />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}