export interface ProjectStats {
    label: string;
    value: string;
}

export interface Project {
    id: number;
    slug: string;
    title: string;
    description: string;
    shortDescription: string;
    tags: string[];
    image: string; // Placeholder color or path
    challenge: string;
    solution: string;
    outcome: string;
    stats: ProjectStats[];
    liveJson?: string; // Optional link
    repoUrl?: string; // Optional link
}

export const projects: Project[] = [
    {
        id: 1,
        slug: "neon-fintech-dashboard",
        title: "Neon Fintech Dashboard",
        shortDescription: "Real-time crypto and stock visualization dashboard with WebGL charts.",
        description: "A high-performance financial analytics platform designed for real-time data visualization. Utilizing WebGL for charting allows for rendering thousands of data points without UI lag, ensuring traders miss nothing.",
        tags: ["React 18", "WebGL", "D3.js", "Tailwind"],
        image: "bg-gradient-to-br from-purple-600 to-blue-600",
        challenge: "Rendering 50,000+ data points in real-time while maintaining 60fps on low-end devices was the primary bottleneck. Traditional DOM-based charting libraries caused significant frame drops.",
        solution: "I implemented a custom WebGL renderer using Three.js to offload calculation to the GPU. Data aggregation was moved to a Web Worker to prevent main-thread blocking during high-frequency updates.",
        outcome: "Achieved a stable 60fps even during volatility spikes, with a 90% reduction in memory usage compared to the legacy implementation.",
        stats: [
            { label: "Performance", value: "60fps" },
            { label: "Data Points", value: "50k+" },
            { label: "Latency", value: "<100ms" }
        ],
        liveJson: "#",
        repoUrl: "#"
    },
    {
        id: 2,
        slug: "ai-medical-imaging",
        title: "AI Medical Imaging",
        shortDescription: "Diagnostic tool interface for radiologists using browser-based inference.",
        description: "An interface for radiologists to analyze X-rays with AI assistance. The tool runs lightweight inference models directly in the browser to highlight abnormalities, ensuring data privacy and speed.",
        tags: ["TensorFlow.js", "Canvas API", "Next.js"],
        image: "bg-gradient-to-br from-emerald-500 to-teal-700",
        challenge: "Medical images are massive (DICOM format), and uploading them for server-side processing introduced unacceptable latency and privacy concerns.",
        solution: "Leveraged TensorFlow.js (WASM backend) to run pre-trained models on the client side. A custom tiled-rendering canvas system was built to handle zoom/pan of 4k+ resolution images efficiently.",
        outcome: "Zero data egress for sensitive patient data and instant feedback for radiologists, reducing detailed analysis time by 30%.",
        stats: [
            { label: "Privacy", value: "100% Local" },
            { label: "Resolution", value: "4k+" },
            { label: "Inference", value: "0.5s" }
        ],
        liveJson: "#",
        repoUrl: "#"
    },
    {
        id: 3,
        slug: "cyberpunk-lp",
        title: "Cyberpunk 2099 LP",
        shortDescription: "Award-winning immersive landing page with 3D scroll interactions.",
        description: "A promotional landing page for a sci-fi game application. It features heavy use of shaders, post-processing effects, and scroll-linked animations to transport the user into a dystopian future.",
        tags: ["Three.js", "GSAP", "GLSL Shaders"],
        image: "bg-gradient-to-br from-pink-600 to-rose-500",
        challenge: "Balancing high-fidelity visuals (bloom, chromatic aberration) with fast load times and mobile compatibility.",
        solution: "Used GLSL for custom post-processing passes to minimize overhead. Assets were aggressively compressed and loaded progressively based on scroll position.",
        outcome: "Won 'Site of the Day' on Awwwards. Mobile retention increased by 45% due to the optimized experience.",
        stats: [
            { label: "Lighthouse", value: "98" },
            { label: "Awards", value: "1" },
            { label: "Load Time", value: "1.2s" }
        ],
        liveJson: "#",
        repoUrl: "#"
    },
    {
        id: 4,
        slug: "spatial-audio-player",
        title: "Spatial Audio Player",
        shortDescription: "Web-based ambisonic audio player for VR experiences.",
        description: "A web player capable of decoding and rendering ambisonic (360-degree) audio for VR environments on the web.",
        tags: ["Web Audio API", "React", "Rust (WASM)"],
        image: "bg-gradient-to-br from-orange-400 to-amber-600",
        challenge: "Decoding 4-channel ambisonic audio in real-time requires significant computational power, often choking the Javascript main thread.",
        solution: "Ported the DSP (Digital Signal Processing) logic to Rust and compiled it to WebAssembly (WASM). This allowed for near-native performance for audio mixing.",
        outcome: "Enabled high-fidelity spatial audio in web browsers without audio stuttering, unlocking new possibilities for web-based VR.",
        stats: [
            { label: "Channels", value: "4 (B-Format)" },
            { label: "Performance", value: "Native-like" },
            { label: "Tech", value: "WASM" }
        ],
        liveJson: "#",
        repoUrl: "#"
    }
];
