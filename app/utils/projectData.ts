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
    status: 'in-progress' | 'finished';
    lastEdited: string; // ISO Date string YYYY-MM-DD
}

export const projects: Project[] = [
    {
        id: 1,
        slug: "ucmmm",
        title: "ucmmm",
        shortDescription: "An open-source improved dining hall website by UC Merced students for UC Merced students",
        description: "ucmmm is an open-source menu website that improves on the official UC Merced dining website. Better UX, Crowd-sourcing, themes, etc.",
        tags: ["React", "Next.js", "Cloudflare", "Tailwind"],
        image: "https://private-user-images.githubusercontent.com/77591592/387089249-854749c8-cad6-4bb0-8733-86c3c4b2e07f.gif?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjQ5NzUwMDksIm5iZiI6MTc2NDk3NDcwOSwicGF0aCI6Ii83NzU5MTU5Mi8zODcwODkyNDktODU0NzQ5YzgtY2FkNi00YmIwLTg3MzMtODZjM2M0YjJlMDdmLmdpZj9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNTEyMDUlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjUxMjA1VDIyNDUwOVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTQ0MjBlOWNiYjBhZWJkNGYxMDZiNjk1YzU5YmY0MzA0MDBhYjZkNDQ0YjAwZDY3ZjE2M2U1NTI0NWVkOWZlMGUmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0In0.M0Wm93p1F9FYxlIDkA6OM4BwqXIsg7Y5eYFOKSfLSCs", // placeholder coding image
        challenge: "Checking the status of a dining hall is just not time efficient! Comparing each dining hall can take up to 3 minutes, with over 20 clicks! Sometimes, the menu isn't even accurate, especially when they run out of food! ",
        solution: "The solution is simple. With a better approach at UI/UX, you can see what is available at each dining hall side by side in real-time, without lifting a finger! Users can report missing food items, enabling crowdsourced information to keep the website up-to-date.",
        outcome: "Viewing the menu is now easy, as we cut out all the fluff in the menu description. No more clicking, and definitely no more walking to the dining hall only to find out that they ran out of chicken tenders!",
        stats: [
            { label: "Lead", value: "Aaron Wu" },
            { label: "Contributers", value: "4" },
            { label: "Maintenance Status", value: "Low" }
        ],
        liveJson: "https://ucmmm.com",
        repoUrl: "https://github.com/airwuu/ucmmm",
        status: 'finished',
        lastEdited: '2024-11-15'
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
        repoUrl: "#",
        status: 'in-progress',
        lastEdited: '2024-12-01'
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
        repoUrl: "#",
        status: 'finished',
        lastEdited: '2023-08-20'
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
        repoUrl: "#",
        status: 'finished',
        lastEdited: '2022-05-10'
    },
    {
        id: 5,
        slug: "eco-tracker-mobile",
        title: "EcoTracker Mobile",
        shortDescription: "Carbon footprint tracking app with gamified challenges.",
        description: "A cross-platform mobile application that helps users track their daily carbon emissions and complete sustainability challenges.",
        tags: ["React Native", "Firebase", "Redux"],
        image: "bg-gradient-to-br from-green-400 to-lime-600",
        challenge: "Syncing data across devices while offline was critical for user retention in areas with poor connectivity.",
        solution: "Implemented offline-first architecture using RxDB and background sync tasks.",
        outcome: "Reached 10k users in first month.",
        stats: [
            { label: "Users", value: "10k+" },
            { label: "Rating", value: "4.8" },
            { label: "Offline", value: "Yes" }
        ],
        status: 'finished',
        lastEdited: '2023-11-05'
    },
    {
        id: 6,
        slug: "defi-exchange-ui",
        title: "DeFi Exchange UI",
        shortDescription: "Decentralized exchange interface with complex state management.",
        description: "A clean, responsive interface for a new decentralized exchange protocol, focusing on clarity and transaction safety.",
        tags: ["Vue 3", "Ethers.js", "Pinia"],
        image: "bg-gradient-to-br from-indigo-500 to-purple-700",
        challenge: "Handling hundreds of real-time price modifications per second without re-rendering the entire DOM.",
        solution: "Used fine-grained reactivity in Vue 3 to update only changed price cells.",
        outcome: "Ultra-low latency UI updates.",
        stats: [
            { label: "Updates", value: "100/s" },
            { label: "Pairs", value: "200+" },
            { label: "Render", value: "<16ms" }
        ],
        status: 'in-progress',
        lastEdited: '2024-12-03'
    },
    {
        id: 7,
        slug: "neural-network-viz",
        title: "Neural Network Viz",
        shortDescription: "Interactive educational tool for understanding backpropagation.",
        description: "An educational visualization tool that walks students through the math of backpropagation in neural networks.",
        tags: ["Svelte", "D3.js", "MathJax"],
        image: "bg-gradient-to-br from-red-500 to-orange-500",
        challenge: "Visualizing high-dimensional gradient descent in a 2D interface intuitively.",
        solution: "Created interactive 2D slices of the loss landscape that users can manipulate.",
        outcome: "Used by university course for ML intro.",
        stats: [
            { label: "Users", value: "500+" },
            { label: "Complexity", value: "High" },
            { label: "Visuals", value: "Interactive" }
        ],
        status: 'finished',
        lastEdited: '2023-04-15'
    },
    {
        id: 8,
        slug: "smart-home-hub",
        title: "Smart Home Hub",
        shortDescription: "IoT dashboard for managing varying smart home devices.",
        description: "A centralized dashboard to control lights, locks, and thermostats from different manufacturers.",
        tags: ["React", "Node.js", "MQTT"],
        image: "bg-gradient-to-br from-slate-600 to-zinc-800",
        challenge: "Unifying incompatible protocols into a single UI.",
        solution: "Built a Node.js middleware layer that normalizes MQTT and HTTP payloads.",
        outcome: "Seamless control of 5+ brands.",
        stats: [
            { label: "Devices", value: "50+" },
            { label: "Protocols", value: "3" },
            { label: "Latency", value: "Low" }
        ],
        status: 'finished',
        lastEdited: '2024-01-20'
    },
    {
        id: 9,
        slug: "algo-trading-bot",
        title: "Algo Trading Bot",
        shortDescription: "Python-based trading bot with backtesting engine.",
        description: "A backend system for executing trade strategies based on technical indicators.",
        tags: ["Python", "Pandas", "Docker"],
        image: "bg-gradient-to-br from-blue-800 to-cyan-600",
        challenge: " ensuring execution speed and reliability.",
        solution: "Optimized pandas operations and used async execution.",
        outcome: "Profitable backtests.",
        stats: [
            { label: "Sharpe", value: "2.1" },
            { label: "Drawdown", value: "-15%" },
            { label: "Speed", value: "Fast" }
        ],
        status: 'in-progress',
        lastEdited: '2024-12-04'
    },
    {
        id: 10,
        slug: "virtual-event-platform",
        title: "Virtual Event Platform",
        shortDescription: "Video conferencing and virtual stage for online conferences.",
        description: "A WebRTC-based platform for hosting large scale virtual events.",
        tags: ["WebRTC", "Socket.io", "Redis"],
        image: "bg-gradient-to-br from-violet-600 to-fuchsia-600",
        challenge: "Scaling to thousands of concurrent users.",
        solution: "Implemented SFU (Selective Forwarding Unit) architecture.",
        outcome: "Hosted event for 2k attendees.",
        stats: [
            { label: "Users", value: "2k" },
            { label: "Uptime", value: "99.9%" },
            { label: "Video", value: "HD" }
        ],
        status: 'finished',
        lastEdited: '2023-09-10'
    },
    {
        id: 11,
        slug: "inventory-manager",
        title: "Inventory Manager",
        shortDescription: "SaaS for small business inventory tracking.",
        description: "A clean dashboard for tracking stock levels, orders, and suppliers.",
        tags: ["Next.js", "PostgreSQL", "Prisma"],
        image: "bg-gradient-to-br from-cyan-500 to-blue-500",
        challenge: "handling complex multi-warehouse logic.",
        solution: "Normalized database schema and efficient queries.",
        outcome: "Adopted by 3 local businesses.",
        stats: [
            { label: "SKUs", value: "10k" },
            { label: "Trans", value: "Daily" },
            { label: "Warehouses", value: "Multi" }
        ],
        status: 'finished',
        lastEdited: '2024-03-01'
    },
    {
        id: 12,
        slug: "portfolio-v1",
        title: "Portfolio V1",
        shortDescription: "My first portfolio site derived from HTML/CSS.",
        description: "Nostalgic look at my first attempt at a personal website.",
        tags: ["HTML", "CSS", "jQuery"],
        image: "bg-gradient-to-br from-gray-400 to-gray-600",
        challenge: "Learning basics of web dev.",
        solution: "Lots of trial and error.",
        outcome: "It worked!",
        stats: [
            { label: "Year", value: "2018" },
            { label: "Tech", value: "Basic" },
            { label: "Love", value: "High" }
        ],
        status: 'finished',
        lastEdited: '2019-01-01'
    },
    {
        id: 13,
        slug: "weather-widget-pro",
        title: "Weather Widget Pro",
        shortDescription: "Embeddable weather widget for blogs.",
        description: "A lightweight script for adding local weather to any site.",
        tags: ["Vanilla JS", "API", "CSS"],
        image: "bg-gradient-to-br from-sky-300 to-sky-500",
        challenge: "Keeping file size under 10kb.",
        solution: "No libraries, pure logic.",
        outcome: "Used on 50+ blogs.",
        stats: [
            { label: "Size", value: "8kb" },
            { label: "Installs", value: "50+" },
            { label: "Rating", value: "5/5" }
        ],
        status: 'finished',
        lastEdited: '2021-06-15'
    },
    {
        id: 14,
        slug: "task-cli",
        title: "Task CLI",
        shortDescription: "Command line project manager for developers.",
        description: "Rust-based CLI for managing local todo lists.",
        tags: ["Rust", "CLI", "Terminal"],
        image: "bg-gradient-to-br from-neutral-800 to-neutral-900",
        challenge: "Cross-platform terminal coloring.",
        solution: "Crate usage for ANSI codes.",
        outcome: "Fastest way to track tasks.",
        stats: [
            { label: "Speed", value: "Instant" },
            { label: "Space", value: "<5mb" },
            { label: "Input", value: "Keyboard" }
        ],
        status: 'in-progress',
        lastEdited: '2024-12-05'
    }
];
