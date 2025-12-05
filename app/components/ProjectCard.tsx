import Link from 'next/link';
import React from 'react';

interface ProjectCardProps {
    slug: string;
    title: string;
    description: string;
    tags: string[];
    image?: string; // Tailwind class for gradient or image path
    delay: number;
    status: 'in-progress' | 'finished';
    lastEdited: string;
}

export default function ProjectCard({ slug, title, description, tags, image = 'bg-[var(--muted)]', delay, status, lastEdited }: ProjectCardProps) {
    const statusColor = status === 'finished'
        ? 'bg-emerald-500 text-[var(--foreground)] border-emerald-500/20'
        : 'bg-amber-500 text-[var(--foreground)] border-amber-500/20';

    const statusLabel = status === 'finished' ? 'Finished' : 'In Progress';

    // Format date: "Oct 2024"
    const dateObj = new Date(lastEdited);
    const dateStr = dateObj.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

    return (
        <Link
            href={`/projects/${slug}`}
            className="bg-[var(--card)] rounded-[24px] overflow-hidden border border-[var(--border)] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group opacity-0 animate-fade-in-up flex flex-col h-full cursor-pointer relative z-10 block"
            style={{ animationDelay: `${delay}ms` }}
        >
            {/* 16:9 Image Placeholder / Gradient */}
            <div className="w-full aspect-video relative overflow-hidden flex items-center justify-center bg-[var(--muted)]">
                {(image?.startsWith('http') || image?.startsWith('/')) ? (
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className={`w-full h-full ${image}`} />
                )}

                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none"></div>

                {/* Status Badge - Top Right */}
                <div className="absolute top-4 right-4 z-20">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${statusColor}`}>
                        {statusLabel}
                    </span>
                </div>
            </div>

            <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors line-clamp-1">{title}</h3>
                </div>
                <p className="text-[var(--muted-foreground)] mb-6 leading-relaxed flex-grow line-clamp-3">
                    {description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                    {tags.map(tag => (
                        <span
                            key={tag}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[var(--muted-foreground)] font-mono">Last updated: {dateStr}</span>
                </div>
                <div className="flex items-center mt-auto pt-6 border-t border-[var(--border)]">
                    <span className="text-sm font-bold text-[var(--accent)] flex items-center gap-1 group-hover:gap-2 transition-all">
                        More Info
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </span>
                </div>

            </div>
        </Link>
    );
}
