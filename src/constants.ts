import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    project_id: "app_vibe_01",
    category: "Android App",
    project_name: "QuantumLeap Taskmaster",
    client_name: "NexaCore Dynamics",
    client_logo_url: "/assets/logos/fake/nexacore_logo.png",
    tech_stack: ["Jetpack Compose", "Vibe Coding", "Kotlin", "Firebase"],
    workflow_description: [
      {
        phase: "Execution",
        description: "Built a futuristic task management prototype in 3 days utilizing AI orchestration for Jetpack Compose layout generation.",
      }
    ],
    promptSnippet: "SYSTEM CONTEXT: Build an Android task fragment. CONSTRAINT: Strictly deploy Jetpack Compose. Implement clean unidirectional data flow with ViewModels. Exclude XML layouts. Optimize recomposition heavily over heavily animated task lists.",
    efficiency_stats: "Logic Accuracy: 99% / Dev Time Reduction: 60%",
    client_review: {
      name: "Aris Setiawan",
      position: "Head of Product",
      comment: "The development efficiency was extraordinary. Sidiq's AI-assisted workflow cut our development time by 60%. The final output is remarkably precise.",
      rating: 5
    },
    media_links: [
      { type: "image", url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80", label: "QuantumLeap App Thumbnail" },
    ]
  },
  {
    project_id: "motion_logo_01",
    category: "Motion Design",
    project_name: "Aetheris Identity Motion",
    client_name: "Aetheris Labs",
    client_logo_url: "/assets/logos/fake/aetheris_logo.png",
    tech_stack: ["After Effects", "Illustrator", "Kinetic Typography"],
    workflow_description: [
      {
        phase: "Animation",
        description: "Transformed a static biotech logo into a kinetic type animation representing innovation and fluid data flow.",
      }
    ],
    promptSnippet: "ACT AS: Lead Motion Designer. TASK: Transmit specific expression expressions to hook shape paths to null object positional data. ENSURE: Elastic timing constraints (cubic-bezier matching stiffness 400). Maintain sub-pixel raster accuracy.",
    efficiency_stats: "Render Sync: Flawless / Workflow Speed: 3x Native",
    client_review: {
      name: "Sarah Wijaya",
      position: "Marketing Director",
      comment: "Sidiq breathed life into our brand. The kinetic motion is incredibly smooth and narrative-driven. Highly recommended for premium motion branding!",
      rating: 5
    },
    media_links: [
      { type: "image", url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80", label: "Aetheris Logo Thumbnail" },
    ]
  },
  {
    project_id: "creative-001",
    category: "Creative Code",
    project_name: "Generative AI Dashboard",
    tech_stack: ["React", "TypeScript", "WebGL", "Gemini API"],
    workflow_description: [
      {
        phase: "Concept",
        description: "Designing a fluid, real-time data visualization dashboard that reacts to AI-generated insights.",
      },
      {
        phase: "Execution",
        description: "Leveraging WebGL for high-performance particle rendering and React for a robust UI layout.",
      }
    ],
    promptSnippet: "SYSTEM TASK: Generate a React dashboard leveraging raw WebGL Context. Omit standard charts. REQUIREMENTS: Pipe live JSON streams directly into particle attributes via shaders. Enforce 60FPS memory allocation.",
    efficiency_stats: "Frame Drops: 0 / Memory Pool: Highly Optimized",
    media_links: [
      { type: "image", url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80", label: "Dashboard UI" },
    ]
  },
  {
    project_id: "motion-002",
    category: "Motion Design",
    project_name: "Neon Cyberpunk Rebrand",
    tech_stack: ["After Effects", "Cinema 4D", "Figma"],
    workflow_description: [
      {
        phase: "Direction",
        description: "Creating a futuristic brand identity using deep blacks and electric blue kinetic typography.",
      }
    ],
    promptSnippet: "CORE MISSION: Execute high-end neon rebranding. ANIMATION: Implement glow flickering via randomized expressions. FONT: Set tracking to -2% for aggressive tech vibe. SYNC: Map bass frequencies to chromatic aberration pulse.",
    efficiency_stats: "Aesthetic Score: 10/10 // Render Logic: Optimized",
    media_links: [
      { type: "image", url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80", label: "Cyberpunk Frame" }
    ]
  },
  {
    project_id: "software-003",
    category: "Architecture",
    project_name: "Neuro-Sync Platform",
    tech_stack: ["Next.js", "Node.js", "WebSockets"],
    workflow_description: [
      {
        phase: "Architecture",
        description: "Built a low-latency state synchronization engine for collaborative creative tools.",
      }
    ],
    promptSnippet: "SYSTEM ARCHITECT: Build a WebSocket-driven sync layer. REQUIREMENT: Maintain latency < 20ms. LOGIC: Implement optimistic UI updates with conflict resolution algorithms. ORCHESTRATION: Scale Node.js instances via AI-auto-scaling.",
    efficiency_stats: "Sync Latency: <15ms // Uptime: 99.99%",
    media_links: [
      { type: "image", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", label: "Architecture Node" }
    ]
  },
  {
    project_id: "exp-004",
    category: "UX Experience",
    project_name: "Haptic VR Interface",
    tech_stack: ["Unity", "C#", "XR Toolkit"],
    workflow_description: [
      {
        phase: "Interaction",
        description: "Prototyped tactile UI elements that respond to spatial hand gestures in virtual reality.",
      }
    ],
    promptSnippet: "TASK: Map XR controller haptics to spatial UI collision. LOGIC: Interpolate vibrational intensity based on hand distance. INTERFACE: Build a floating volumetric menu using Unity's Shader Graph for glass effects.",
    efficiency_stats: "Immersion Depth: High // Interaction Lag: Zero",
    media_links: [
      { type: "image", url: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=800&q=80", label: "VR Interface" }
    ]
  }
];