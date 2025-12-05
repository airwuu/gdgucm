"use client";

import React, { useRef } from "react";

const cards = [
    {
        title: "Foster a Community",
        copy: "Create and maintain a network of like-minded developers. Share knowledge, discuss tech, make friendships!",
        iconColor: "#4285F4", // Google Blue
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-10 h-10 text-white"
            >
                <path
                    fillRule="evenodd"
                    d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM15.75 9.75a3 3 0 116 0 3 3 0 01-6 0zM2.25 9.75a3 3 0 116 0 3 3 0 01-6 0zM6.31 15.117A6.745 6.745 0 0112 12a6.745 6.745 0 016.709 7.498.75.75 0 01-.372.568A12.696 12.696 0 0112 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 01-.372-.568 6.787 6.787 0 011.019-4.38z"
                    clipRule="evenodd"
                />
                <path d="M5.082 14.254a8.287 8.287 0 00-1.308 5.135 9.687 9.687 0 01-1.764-.44l-.115-.04a.563.563 0 01-.373-.487l-.01-.121a3.75 3.75 0 013.57-4.047zM20.226 19.389a8.287 8.287 0 00-1.308-5.135 3.75 3.75 0 013.57 4.047l-.01.121a.563.563 0 01-.373.486l-.115.04c-.567.2-1.156.349-1.764.441z" />
            </svg>
        ),
    },
    {
        title: "Provide Funding",
        copy: "Access micro-grants and funding for student-led initiatives and open source contributions.",
        iconColor: "#34A853", // Google Green
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-10 h-10 text-white"
            >
                <path
                    fillRule="evenodd"
                    d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm.75 15.75l6.75-6.75-6.75-6.75v4.5h-6v4.5h6v4.5z" // Placeholder trending up ish
                />
                <path d="M5.566 11.95a6.01 6.01 0 00-2.318 3.016 7.009 7.009 0 014.22-4.18 5.952 5.952 0 00-1.902 1.164zM16.5 6.467a6.007 6.007 0 00-1.906-1.165 7.002 7.002 0 011.907 1.165z" />
                <path fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v.695l1.821 1.821a.75.75 0 01-1.06 1.06l-1.511-1.51v13.558a.75.75 0 01-1.5 0V5.066l-1.51 1.51a.75.75 0 01-1.06-1.06l1.82-1.82V3a.75.75 0 01.75-.75z" clipRule="evenodd" />
                {/* Replacing with better Finance/Trending Up icon */}
                <path fillRule="evenodd" d="M2.25 13.5a8.25 8.25 0 018.25-8.25.75.75 0 01.75.75v6.75H18a.75.75 0 01.75.75 8.25 8.25 0 01-16.5 0z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M12.75 3H12a.75.75 0 010-1.5H12.75A.75.75 0 0113.5 3v1.5a.75.75 0 01-1.5 0V3z" clipRule="evenodd" />
            </svg>
        ),
    },
    {
        title: "Enforce Accountability",
        copy: 'Routine check-ins called "Show N\' Tells" to ensure you stay on track with your shipping goals.',
        iconColor: "#EA4335", // Google Red
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-10 h-10 text-white"
            >
                <path
                    fillRule="evenodd"
                    d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                    clipRule="evenodd"
                />
            </svg>
        ),
    },
];

// Better icons manual override for clarity
const CommunityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
        <path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z" clipRule="evenodd" />
    </svg>
);

const FundingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v.816a3.836 3.836 0 0 0-1.72.756c-.712.566-1.112 1.35-1.112 2.178 0 .829.4 1.612 1.113 2.178.502.4 1.102.647 1.719.756v.816a.75.75 0 0 0 1.5 0v-.816a3.836 3.836 0 0 0 1.72-.756c.712-.566 1.112-1.35 1.112-2.178 0-.829-.4-1.612-1.113-2.178a3.836 3.836 0 0 0-1.719-.756V6Z" clipRule="evenodd" />
        <path d="M11.25 9.75v2.25c.576-.075.986-.252 1.135-.37a.375.375 0 0 0 .076-.51.375.375 0 0 0-.511-.076c-.05.04-.15.093-.325.145V9.75a.705.705 0 0 0-.375 0Z" />
    </svg>
);

const AccountabilityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
        <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Zm3.094 8.016a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
    </svg>
);


export default function ServicesCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);

    const scrollLeft = () => {
        if (containerRef.current) {
            containerRef.current.scrollBy({ left: -320, behavior: "smooth" });
        }
    };

    const scrollRight = () => {
        if (containerRef.current) {
            containerRef.current.scrollBy({ left: 320, behavior: "smooth" });
        }
    };

    return (
        <section className="bg-[var(--background)] py-24 px-4 overflow-hidden transition-colors duration-300 relative z-0">
            <div className="max-w-6xl mx-auto relative group">
                <div className="flex items-center justify-between mb-12 px-4 md:px-0 max-w-4xl mx-auto relative z-10">
                    <h2 className="text-3xl font-bold text-[var(--foreground)]">
                        Our Core Goals
                    </h2>
                    {/* Desktop Controls */}
                    <div className="hidden md:flex gap-3">
                        <button
                            onClick={scrollLeft}
                            className="p-3 rounded-full bg-[var(--card)] shadow-md hover:shadow-lg transition-all border border-[var(--border)] text-[var(--foreground)] hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 cursor-pointer"
                            aria-label="Scroll left"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15.75 19.5L8.25 12l7.5-7.5"
                                />
                            </svg>
                        </button>
                        <button
                            onClick={scrollRight}
                            className="p-3 rounded-full bg-[var(--card)] shadow-md hover:shadow-lg transition-all border border-[var(--border)] text-[var(--foreground)] hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 cursor-pointer"
                            aria-label="Scroll right"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Carousel Container */}
                <div
                    ref={containerRef}
                    className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-[85vw] md:w-[350px] snap-center"
                        >
                            <div
                                className="h-full bg-[var(--card)] border border-[var(--border)] rounded-3xl p-8 transition-all duration-300 shadow-sm flex flex-col items-start gap-6"
                                tabIndex={0}
                            >
                                {/* Icon Pill */}
                                <div
                                    className="p-4 rounded-2xl flex items-center justify-center shadow-sm"
                                    style={{ backgroundColor: card.iconColor }}
                                >
                                    {index === 0 && <CommunityIcon />}
                                    {index === 1 && <FundingIcon />}
                                    {index === 2 && <AccountabilityIcon />}
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-2xl font-bold text-[var(--card-foreground)]">
                                        {card.title}
                                    </h3>
                                    <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
                                        {card.copy}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
