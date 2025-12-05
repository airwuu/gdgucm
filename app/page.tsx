import Hero from "./components/Hero";

import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />

      {/* Section B: About (The Bio) */}
      <section className="bg-[var(--background)] relative z-0 py-24 px-4 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-3xl font-bold mb-10 text-[var(--foreground)]">
            About Us
          </h2>
          <div className="text-lg md:text-xl leading-relaxed text-[var(--muted-foreground)]">
            <p className="mb-6">
              Our GDG on Campus chapter acts as a project accelerator - in other words, we help you make projects by offering mentorship, connecting you with like-minded teammates, and keeping you accountable along the way.
            </p>
            <p>
              <br></br>
              Our community is built on three core goals:
              <br></br>
              1. Fostering a community around tech
              <br></br>
              2. Learning skills that help us grow and create
              <br></br>
              3. Building cool projects
            </p>
          </div>
        </div>
      </section>

      {/* Section C: Technical Stack */}
      <section className="bg-[var(--card)] py-24 px-4 transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-[var(--foreground)]">Technical Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "React 18", "Next.js 14", "TypeScript", "Tailwind CSS",
              "Three.js", "WebGL", "Node.js", "Rust (WASM)",
              "PostgreSQL", "Redis", "Docker", "AWS"
            ].map((tech) => (
              <div key={tech} className="p-6 border border-[var(--border)] rounded-xl bg-[var(--muted)] text-center font-medium text-[var(--foreground)] hover:bg-[var(--card)] hover:shadow-md transition-all duration-300">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section D: Experience */}
      {/* <section className="bg-[var(--background)] py-24 px-4 border-t border-[var(--border)] pb-40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-[var(--foreground)]">Experience</h2>
          <div className="space-y-12">
            <div className="relative pl-8 border-l-2 border-[var(--accent)]">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[var(--accent)]"></div>
              <h3 className="text-xl font-bold">Senior Frontend Engineer @ TechCorp</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-2">2022 - Present</p>
              <p className="text-[var(--foreground)]">Led the migration of a monolithic PHP app to Next.js, improving LCP by 40%.</p>
            </div>
            <div className="relative pl-8 border-l-2 border-[var(--border)]">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[var(--border)]"></div>
              <h3 className="text-xl font-bold">Frontend Developer @ Creative Agency</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-2">2019 - 2022</p>
              <p className="text-[var(--foreground)]">Built award-winning experiential websites using WebGL and GSAP.</p>
            </div>
            <div className="relative pl-8 border-l-2 border-[var(--border)]">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[var(--border)]"></div>
              <h3 className="text-xl font-bold">Freelance Developer</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-2">2017 - 2019</p>
              <p className="text-[var(--foreground)]">Delivered 20+ projects for SMBs, focusing on SEO and performance.</p>
            </div>
          </div>
        </div>
      </section> */}
      {/* Section E: Contact */}
      <section id="contact" className="bg-[var(--background)] py-24 px-4 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
