'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface DotMatrixProps {
    className?: string; // Kept for backwards compatibility but mostly overridden by internal logic now
}

export default function DotMatrix({ className }: DotMatrixProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const pathname = usePathname();
    const isHome = pathname === '/';

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let width = 0;
        let height = 0;
        let mouseX = -1000;
        let mouseY = -1000;

        // Configuration
        const spacing = 32;
        const baseRadius = 2;
        const hoverRadius = 250;
        const k = 0.05;
        const damp = 0.9;

        // Handle scroll opacity for Home
        const handleScroll = () => {
            if (!isHome) {
                canvas.style.opacity = '1';
                return;
            }
            const scrollProgress = window.scrollY / window.innerHeight;
            // Fade out as we scroll past the first viewport (Hero)
            const opacity = Math.max(0, 1 - scrollProgress * 1.5); // 1.5 multiplier to fade slightly faster
            canvas.style.opacity = opacity.toString();
        };

        class Dot {
            x: number; y: number; baseX: number; baseY: number;
            currentScale: number; targetScale: number; scaleVel: number;
            currentYOffset: number; targetYOffset: number; yVel: number;
            r: number; g: number; b: number;
            targetR: number; targetG: number; targetB: number;

            constructor(x: number, y: number) {
                this.baseX = x; this.baseY = y; this.x = x; this.y = y;
                this.currentScale = 1; this.targetScale = 1; this.scaleVel = 0;
                this.currentYOffset = 0; this.targetYOffset = 0; this.yVel = 0;
                this.r = 189; this.g = 193; this.b = 198;
                this.targetR = 189; this.targetG = 193; this.targetB = 198;
            }

            update(time: number) {
                const dx = mouseX - this.baseX;
                const dy = mouseY - this.baseY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Idle Wave
                const idleOffset = Math.sin(this.baseX * 0.01 + time * 0.005) * Math.cos(this.baseY * 0.01 + time * 0.005) * 15;

                // Interaction
                if (distance < hoverRadius) {
                    const normalizedDist = 1 - distance / hoverRadius;
                    this.targetScale = 1 + (normalizedDist * 2);
                    this.targetYOffset = -20 * normalizedDist;

                    if (distance < 50) { this.targetR = 66; this.targetG = 133; this.targetB = 244; }
                    else if (distance < 100) { this.targetR = 234; this.targetG = 67; this.targetB = 53; }
                    else if (distance < 150) { this.targetR = 251; this.targetG = 188; this.targetB = 5; }
                    else { this.targetR = 52; this.targetG = 168; this.targetB = 83; }
                } else {
                    this.targetScale = 1; this.targetYOffset = 0;
                    this.targetR = 189; this.targetG = 193; this.targetB = 198;
                }

                // Physics
                const scaleForce = (this.targetScale - this.currentScale) * k;
                this.scaleVel += scaleForce; this.scaleVel *= damp; this.currentScale += this.scaleVel;

                const totalTargetY = this.targetYOffset + idleOffset;
                const yForce = (totalTargetY - this.currentYOffset) * k;
                this.yVel += yForce; this.yVel *= damp; this.currentYOffset += this.yVel;

                const colorLerp = 0.1;
                this.r += (this.targetR - this.r) * colorLerp;
                this.g += (this.targetG - this.g) * colorLerp;
                this.b += (this.targetB - this.b) * colorLerp;
            }

            draw(context: CanvasRenderingContext2D) {
                context.beginPath();
                const radius = Math.max(0, baseRadius * this.currentScale);
                context.arc(this.baseX, this.baseY + this.currentYOffset, radius, 0, Math.PI * 2);
                const opacity = 0.2 + (this.currentScale - 1) * 0.3;
                context.fillStyle = `rgba(${Math.floor(this.r)}, ${Math.floor(this.g)}, ${Math.floor(this.b)}, ${opacity})`;
                context.fill();
                context.closePath();
            }
        }

        let dots: Dot[] = [];

        const init = () => {
            width = window.innerWidth;
            // On Home: Fullscreen. On Projects: 40vh.
            height = isHome ? window.innerHeight : window.innerHeight * 0.4;

            const dpr = window.devicePixelRatio || 1;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.scale(dpr, dpr);
            canvas.style.width = `100%`;
            canvas.style.height = isHome ? `100vh` : `40vh`;

            // Positioning logic also needs to be updated in CSS or here
            // Logic handled via style prop below return

            dots = [];
            const cols = Math.floor(width / spacing) + 2;
            const rows = Math.floor(height / spacing) + 2;

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    const x = (i * spacing) + (width % spacing) / 2;
                    const y = (j * spacing) + (height % spacing) / 2;
                    dots.push(new Dot(x, y));
                }
            }
        };

        let time = 0;
        const animate = () => {
            time += 1;
            ctx.clearRect(0, 0, width, height);
            dots.forEach(dot => {
                dot.update(time);
                dot.draw(ctx);
            });
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        };

        const handleResize = () => {
            init();
        };

        let resizeTimeout: NodeJS.Timeout;
        const handledResizeDebounced = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(handleResize, 150);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handledResizeDebounced);

        // Only attach scroll listener on Home
        if (isHome) {
            window.addEventListener('scroll', handleScroll);
            // Initial check
            handleScroll();
        } else {
            // Reset opacity if not home
            canvas.style.opacity = '1';
        }

        init();
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handledResizeDebounced);
            window.removeEventListener('scroll', handleScroll);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isHome]); // Re-run effect when route changes

    // Dynamic style based on route
    const style: React.CSSProperties = isHome ? {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: -10,
        pointerEvents: 'none' // Allow clicks to pass through to underlying elements if any? No, canvas is background. 
        // Actually if canvas is fixed -10, it's behind content. Content needs pointer-events-auto.
        // Canvas itself needs to receive mouse events for the effect?
        // If z-index is -10, it won't receive mouse events if body covers it. 
        // This is a common issue. We might need it to be z-index 0 but content z-index 10.
        // Or use pointer-events: none on content containers that don't need interaction.
    } : {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '40vh',
        zIndex: -10,
        pointerEvents: 'none'
    };

    // WARNING: We must ensure the canvas captures mouse events for the effect to work.
    // If we set pointer-events: none on the canvas (to click buttons through it), the mousemove won't trigger on the canvas element itself IF we listened to "canvas.addEventListener".
    // BUT in the code above we use "window.addEventListener('mousemove')", so it works regardless of what element is hovered!
    // So pointer-events: none is SAFE and correct here.

    return (
        <canvas
            ref={canvasRef}
            style={style}
            aria-hidden="true"
        />
    );
}
