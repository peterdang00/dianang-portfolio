import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Diana Nguyen for design collaborations.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="flex min-h-[80dvh] items-center px-6 pt-32 pb-24">
        <div className="mx-auto w-full max-w-xl">
          <ContactForm />
        </div>
      </section>
    </PageTransition>
  );
}
