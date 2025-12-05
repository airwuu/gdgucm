'use client';

import React, { useState, useMemo } from 'react';
import ProjectCard from '../components/ProjectCard';
import Link from 'next/link';
import { projects } from '../utils/projectData';

export default function Projects() {
    const [searchQuery, setSearchQuery] = useState('');
    const [yearFilter, setYearFilter] = useState<string>('all');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 6;

    // Derived Data: Years & Tags
    const { availableYears, availableTags } = useMemo(() => {
        const years = new Set<string>();
        const tags = new Set<string>();

        projects.forEach(p => {
            years.add(new Date(p.lastEdited).getFullYear().toString());
            p.tags.forEach(t => tags.add(t));
        });

        return {
            availableYears: Array.from(years).sort((a, b) => b.localeCompare(a)),
            availableTags: Array.from(tags).sort()
        };
    }, []);

    const toggleTag = (tag: string) => {
        setSelectedTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    const filteredProjects = useMemo(() => {
        // First filter
        const filtered = projects.filter(project => {
            const matchesSearch =
                project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());

            const projectYear = new Date(project.lastEdited).getFullYear().toString();
            const matchesYear = yearFilter === 'all' || projectYear === yearFilter;

            const matchesStatus = statusFilter === 'all' || project.status === statusFilter;

            const matchesTags = selectedTags.length === 0 || selectedTags.every(t => project.tags.includes(t));

            return matchesSearch && matchesYear && matchesStatus && matchesTags;
        });

        // Then sort by lastEdited (descending)
        return filtered.sort((a, b) => {
            return new Date(b.lastEdited).getTime() - new Date(a.lastEdited).getTime();
        });
    }, [searchQuery, yearFilter, statusFilter, selectedTags]);

    // Pagination Logic
    const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
    const paginatedProjects = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredProjects.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredProjects, currentPage]);

    // Reset page when filters change
    useMemo(() => {
        setCurrentPage(1);
    }, [searchQuery, yearFilter, statusFilter, selectedTags]);

    return (
        <main className="min-h-screen">
            {/* Height spacer for the canvas header (40vh) */}
            <div className="h-[40vh] w-full flex items-center justify-center pointer-events-none">
                {/* Header Content overlaying canvas */}
                <div className="text-center opacity-0 animate-fade-in-up">
                    <h1 className="text-5xl font-bold text-[var(--foreground)] mb-4">Our Projects</h1>
                    <Link href="/" className="text-[var(--accent)] hover:underline font-medium pointer-events-auto">
                        &larr; Back Home
                    </Link>
                </div>
            </div>

            {/* Content starts here */}
            <div className="bg-[var(--background)] min-h-[60vh] px-6 py-12 relative z-10 transition-colors duration-300">
                <div className="w-full max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-16">

                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-72 space-y-5 animate-fade-in-up lg:sticky lg:top-32 h-fit" style={{ animationDelay: '100ms' }}>

                        {/* Search */}
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-[var(--muted-foreground)] tracking-wide">Search</label>
                            <br></br>
                            <input
                                type="text"
                                placeholder="Find a project..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all shadow-sm"
                            />
                        </div>

                        {/* Status */}
                        <div className="space-y-4">
                            <label className="text-sm font-medium text-[var(--muted-foreground)] tracking-wide">Status</label>
                            <br></br>
                            <div className="flex flex-col gap-3">
                                {['all', 'in-progress', 'finished'].map(status => (
                                    <label key={status} className="flex items-center gap-3 cursor-pointer group">
                                        <div className="relative flex items-center justify-center w-5 h-5">
                                            <input
                                                type="radio"
                                                name="status"
                                                value={status}
                                                checked={statusFilter === status}
                                                onChange={(e) => setStatusFilter(e.target.value)}
                                                className="peer appearance-none w-5 h-5 rounded-full border-2 border-[var(--muted-foreground)] checked:border-[var(--accent)] checked:bg-[var(--accent)] transition-all"
                                            />
                                            <div className="absolute inset-0 hidden peer-checked:block text-white pointer-events-none">
                                                <svg className="w-full h-full p-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                                                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </div>
                                        <span className="capitalize text-[var(--foreground)] text-sm group-hover:text-[var(--accent)] transition-colors">
                                            {status === 'all' ? 'All Projects' : status.replace('-', ' ')}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Year */}
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-[var(--muted-foreground)] tracking-wide">Year</label>
                            <br></br>
                            <div className="relative">
                                <select
                                    value={yearFilter}
                                    onChange={(e) => setYearFilter(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] appearance-none cursor-pointer shadow-sm transition-all"
                                >
                                    <option value="all">All Years</option>
                                    {availableYears.map(year => (
                                        <option key={year} value={year}>{year}</option>
                                    ))}
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--muted-foreground)]">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>
                        </div>

                        {/* Tech Stack Tags */}
                        <div className="space-y-4">
                            <label className="text-sm font-medium text-[var(--muted-foreground)] tracking-wide">Tech Stack</label>
                            <br></br>
                            <div className="flex flex-wrap gap-2">
                                {availableTags.map(tag => {
                                    const isSelected = selectedTags.includes(tag);
                                    return (
                                        <button
                                            key={tag}
                                            onClick={() => toggleTag(tag)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${isSelected
                                                ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-md transform scale-105'
                                                : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--foreground)]'
                                                }`}
                                        >
                                            {tag}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                    </aside>

                    {/* Main Content: Grid & Pagination */}
                    <div className="flex-1 flex flex-col">

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 min-h-[600px] content-start">
                            {paginatedProjects.length > 0 ? (
                                paginatedProjects.map((p, i) => (
                                    <ProjectCard
                                        key={p.slug}
                                        slug={p.slug}
                                        title={p.title}
                                        description={p.shortDescription}
                                        tags={p.tags}
                                        image={p.image}
                                        delay={i * 50} // Faster stagger
                                        status={p.status}
                                        lastEdited={p.lastEdited}
                                    />
                                ))
                            ) : (
                                <div className="col-span-full flex flex-col items-center justify-center h-64 text-[var(--muted-foreground)] border-2 border-dashed border-[var(--border)] rounded-2xl">
                                    <p className="text-xl mb-2">No projects found</p>
                                    <p className="text-sm">Try adjusting your filters</p>
                                    <button
                                        onClick={() => {
                                            setSearchQuery('');
                                            setYearFilter('all');
                                            setStatusFilter('all');
                                            setSelectedTags([]);
                                        }}
                                        className="mt-4 px-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg hover:border-[var(--accent)] text-[var(--accent)] transition-all"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="mt-12 flex justify-center items-center gap-4 animate-fade-in-up">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--foreground)] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--muted)] transition-colors"
                                >
                                    Previous
                                </button>

                                <div className="flex gap-2 bg-[var(--card)] p-1 rounded-lg border border-[var(--border)]">
                                    {Array.from({ length: totalPages }).map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentPage(i + 1)}
                                            className={`w-8 h-8 rounded-md flex items-center justify-center text-sm font-medium transition-all ${currentPage === i + 1
                                                ? 'bg-[var(--accent)] text-white shadow-sm'
                                                : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]'
                                                }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--foreground)] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--muted)] transition-colors"
                                >
                                    Next
                                </button>
                            </div>
                        )}

                        <div className="mt-4 text-center text-xs text-[var(--muted-foreground)]">
                            Showing {paginatedProjects.length} of {filteredProjects.length} projects
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
