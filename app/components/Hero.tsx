import Link from 'next/link';
import React from 'react';

export default function Hero() {
    return (
        <section className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-transparent">
            {/* Content Layer */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pointer-events-none">
                {/* Pointer events none on container, auto on buttons to allow clicking, 
            but letting hover pass through to canvas elsewhere */}

                <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-[var(--foreground)] mb-6 opacity-0 animate-fade-in-up">
                    Hello, I&apos;m <span className="text-[var(--accent)]">Antigravity</span>.
                </h1>

                <p className="text-xl md:text-2xl text-[var(--foreground)]/80 mb-10 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up delay-100">
                    Building high-performance interfaces with a focus on minimalism and fluid interaction.
                </p>

                <div className="flex gap-4 justify-center pointer-events-auto opacity-0 animate-fade-in-up delay-200">
                    <Link href="/projects" className="px-8 py-3 rounded-full bg-[var(--accent)] text-white font-medium text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 active:scale-95">
                        View Projects
                    </Link>
                    <a href="#contact" className="px-8 py-3 rounded-full bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] font-medium text-lg shadow-sm hover:bg-[var(--muted)] hover:shadow-md transition-all duration-200 active:scale-95">
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
}
