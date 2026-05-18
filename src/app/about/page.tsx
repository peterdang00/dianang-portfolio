import type { Metadata } from "next";
import Image from "next/image";
import AboutContent from "./AboutContent";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "About",
  description:
    "A results-driven UI/UX designer with 6+ years of experience shipping user-centric, scalable products across e-commerce, health tech.",
};

const skills = [
  "Figma",
  "Sketch",
  "Adobe XD",
  "Photoshop",
  "Illustrator",
  "After Effects",
  "InVision",
  "Zeplin",
  "Miro",
  "Jira",
  "User Research",
  "Wireframing",
  "Prototyping",
  "Design Systems",
];

export default function AboutPage() {
  return (
    <PageTransition>
    <section className="px-6 pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:items-center md:gap-20">
        {/* Photo */}
        <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl md:mx-0">
          <Image
            src="/diana-photo.jpg"
            alt="Diana Nguyen"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        {/* Text content */}
        <AboutContent skills={skills} />
      </div>
    </section>
    </PageTransition>
  );
}
