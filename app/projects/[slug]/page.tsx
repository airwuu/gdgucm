import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/app/utils/projectData';

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="w-full min-h-screen bg-[var(--background)] transition-colors duration-300">
            {/* Header / Hero */}
            <section className="relative px-4 pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[var(--background)] border-b border-[var(--border)]">
                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Back Link */}
                    <Link href="/projects" className="inline-flex items-center text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--accent)] mb-8 transition-colors group">
                        <svg className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                        Back to Projects
                    </Link>

                    <h1 className="text-5xl md:text-7xl font-bold mb-8 text-[var(--foreground)] tracking-tight">
                        {project.title}
                    </h1>

                    <div className="flex flex-wrap gap-3">
                        {project.tags.map(tag => (
                            <span key={tag} className="px-4 py-2 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm font-medium text-[var(--muted-foreground)]">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Content Area */}
            <section className="px-4 py-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">

                {/* Main Content (Left) */}
                <div className="md:col-span-8 space-y-16">
                    {/* Image Hero */}
                    <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-xl relative bg-[var(--muted)]">
                        {(project.image?.startsWith('http') || project.image?.startsWith('/')) ? (
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className={`w-full h-full ${project.image}`} />
                        )}
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-[var(--foreground)]">The Challenge</h3>
                        <p className="text-lg text-[var(--muted-foreground)] leading-relaxed font-light">{project.challenge}</p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-[var(--foreground)]">The Solution</h3>
                        <p className="text-lg text-[var(--muted-foreground)] leading-relaxed font-light">{project.solution}</p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-[var(--foreground)]">The Outcome</h3>
                        <p className="text-lg text-[var(--muted-foreground)] leading-relaxed font-light">{project.outcome}</p>
                    </div>
                </div>

                {/* Sidebar (Right) */}
                <div className="md:col-span-4 space-y-12">
                    <div className="bg-[var(--card)] p-8 rounded-3xl border border-[var(--border)] sticky top-10">
                        <h3 className="text-xl font-bold mb-6 text-[var(--foreground)]">At a Glance</h3>
                        <div className="space-y-6">
                            {project.stats.map(stat => (
                                <div key={stat.label} className="flex justify-between items-center border-b border-[var(--border)] pb-4 last:border-0 last:pb-0">
                                    <span className="text-[var(--muted-foreground)]">{stat.label}</span>
                                    <span className="font-bold text-[var(--foreground)] text-lg">{stat.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-[var(--border)] flex flex-col gap-3">
                            <a href={project.liveJson}>
                                <button className="w-full py-3 bg-[var(--foreground)] text-[var(--background)] rounded-full font-bold hover:bg-[var(--accent)] transition-colors">
                                    Launch Live Demo
                                </button>
                            </a>
                            <a href={project.repoUrl}>
                                <button className="w-full py-3 bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] rounded-full font-bold hover:bg-[var(--muted)] transition-colors">
                                    View Source Code
                                </button>
                            </a>
                        </div>
                    </div>
                </div>

            </section>

            {/* Next Project (Simple Navigation) */}
            <section className="border-t border-[var(--border)] py-20 bg-[var(--background)]">
                <div className="max-w-4xl mx-auto text-center">
                    <Link href="/projects" className="text-[var(--muted-foreground)] mb-4 font-medium uppercase tracking-widest text-2xl md:text-3xl hover:text-[var(--accent)] transition-colors inline-flex items-center gap-4 group">
                        Back To Projects
                        <svg className="w-8 h-8 md:w-12 md:h-12 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </Link>
                </div>
            </section>
        </main>
    );
}
