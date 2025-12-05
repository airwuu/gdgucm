import Hero from "./components/Hero";

import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ServicesCarousel from "./components/ServicesCarousel";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />

      {/* Section B: About (The Bio) */}
      <section className="bg-[var(--background)] relative z-0 py-24 px-4  border-[var(--border)]">
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-3xl font-bold mb-10 text-[var(--foreground)]">
            About Us
          </h2>
          <div className="text-lg md:text-xl leading-relaxed text-[var(--muted-foreground)]">
            <p className="mb-6">
              Our GDG on Campus chapter acts as a project accelerator - in other words, we help you make projects by offering mentorship, connecting you with like-minded teammates, and keeping you accountable along the way.
            </p>
          </div>
        </div>
      </section>

      {/* Section C: Services Carousel */}
      <ServicesCarousel />

      {/* Section D: Contact */}
      <section id="contact" className="bg-[var(--background)] py-24 px-4 border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
