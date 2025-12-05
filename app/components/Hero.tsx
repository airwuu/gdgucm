import Link from 'next/link';
import React from 'react';

export default function Hero() {
    return (
        <section className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-transparent">
            {/* Content Layer */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pointer-events-none">
                {/* Pointer events none on container, auto on buttons to allow clicking, 
            but letting hover pass through to canvas elsewhere */}

                <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-[var(--foreground)] mb-6 opacity-0 animate-fade-in-up">
                    Google Developer Group <br></br><span className="text-[var(--accent)]">On Campus</span>
                </h1>
                <h1 className="text-7xl md:text-9xl text-[var(--accent)] font-bold tracking-tight text-[var(--foreground)] mb-6 opacity-0 animate-fade-in-up">UC Merced</h1>

                <p className="text-xl md:text-2xl text-[var(--foreground)]/80 mb-10 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up delay-100">
                    a tech community of UC Merced students
                </p>
                <br></br>
                <div className="flex gap-4 justify-center pointer-events-auto opacity-0 animate-fade-in-up delay-200">
                    <Link href="/projects" className="px-8 py-3 rounded-full bg-[var(--accent)] text-white font-medium text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 active:scale-95">
                        View Projects
                    </Link>
                    <a href="#contact" className="px-8 py-3 rounded-full bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] font-medium text-lg shadow-sm hover:bg-[var(--muted)] hover:shadow-md transition-all duration-200 active:scale-95">
                        Contact Us
                    </a>
                </div>
            </div>
        </section>
    );
}
