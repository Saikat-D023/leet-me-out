import { db } from "@/lib/db";
import { LANGUAGES } from "@/lib/compiler";
import { currentUserRole, onBoardUser } from "@/modules/auth/actions";
import Navbar from "@/modules/home/components/navbar";
import { Cta } from "@/modules/home/components/landing/cta";
import { Faq } from "@/modules/home/components/landing/faq";
import { Features } from "@/modules/home/components/landing/features";
import { Footer } from "@/modules/home/components/landing/footer";
import { Hero } from "@/modules/home/components/landing/hero";
import { HowItWorks } from "@/modules/home/components/landing/how-it-works";
import { TopicMarquee } from "@/modules/home/components/landing/topic-marquee";

export default async function Home() {
  await onBoardUser();
  const [role, problemCount, submissionCount] = await Promise.all([
    currentUserRole(),
    db.problem.count(),
    db.submission.count(),
  ]);

  const stats = [
    { label: "Problems", value: problemCount.toLocaleString("en-US") },
    { label: "Submissions judged", value: submissionCount.toLocaleString("en-US") },
    { label: "Languages", value: String(Object.keys(LANGUAGES).length) },
  ];

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <Navbar isAdmin={role === "ADMIN"} />
      <Hero />
      <TopicMarquee />
      <Features />
      <HowItWorks stats={stats} />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
