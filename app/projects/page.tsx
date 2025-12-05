import React from 'react';
import ProjectCard from '../components/ProjectCard';
import Link from 'next/link';
import { projects } from '../utils/projectData';

export default function Projects() {
    return (
        <main className="min-h-screen">
            {/* Height spacer for the canvas header (40vh) */}
            <div className="h-[40vh] w-full flex items-center justify-center pointer-events-none">
                {/* Header Content overlaying canvas */}
                <div className="text-center opacity-0 animate-fade-in-up">
                    <h1 className="text-5xl font-bold text-[var(--foreground)] mb-4">Selected Work</h1>
                    <Link href="/" className="text-[var(--accent)] hover:underline font-medium pointer-events-auto">
                        &larr; Back Home
                    </Link>
                </div>
            </div>

            {/* Content starts here */}
            <div className="bg-[var(--background)] min-h-[60vh] px-4 py-20 border-t border-[var(--border)] relative z-10 transition-colors duration-300">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((p, i) => (
                            <ProjectCard
                                key={p.slug}
                                slug={p.slug}
                                title={p.title}
                                description={p.shortDescription}
                                tags={p.tags}
                                image={p.image}
                                delay={i * 100} // Stagger effect
                            />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
