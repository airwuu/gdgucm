"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Prevent hydration mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null; // Or a placeholder to match server render
    }

    const toggleTheme = () => {
        if (theme === 'system') setTheme('light');
        else if (theme === 'light') setTheme('dark');
        else setTheme('system');
    };

    return (
        <button
            onClick={toggleTheme}
            className="fixed top-6 right-6 z-50 p-2 rounded-lg bg-[var(--background)] border border-[var(--foreground)]/10 shadow-lg hover:shadow-xl transition-all duration-300 group"
            aria-label="Toggle Theme"
        >
            <div className="w-6 h-6 relative flex items-center justify-center text-[var(--foreground)]">
                {/* Simple Geometric SVG Logo representing duality/switch */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 transition-transform duration-500 group-hover:rotate-180">
                    {resolvedTheme === 'dark' ? (
                        // Dark Mode Icon (Moon-ish / Inverse)
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    ) : (
                        // Light Mode Icon (Sun)
                        <circle cx="12" cy="12" r="5"></circle>
                    )}
                    {resolvedTheme === 'light' && (
                        <>
                            <line x1="12" y1="1" x2="12" y2="3"></line>
                            <line x1="12" y1="21" x2="12" y2="23"></line>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                            <line x1="1" y1="12" x2="3" y2="12"></line>
                            <line x1="21" y1="12" x2="23" y2="12"></line>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                        </>
                    )}
                </svg>
            </div>
            <span className="sr-only">Toggle theme</span>
        </button>
    );
}
