import React from "react";
import { LuGraduationCap, LuBrainCircuit, LuCode, LuRocket, LuTerminal, LuShieldAlert, LuGlobe, LuDatabase, LuNetwork } from "react-icons/lu";

// Assuming you've moved the generated images to public/
// If not, Next.js will show alt text until they are copied.
export const links = [
    {
        name: "Home",
        hash: "#home",
    },
    {
        name: "About",
        hash: "#about",
    },
    {
        name: "Projects",
        hash: "#projects",
    },
    {
        name: "Skills",
        hash: "#skills",
    },
    {
        name: "Experience",
        hash: "#experience",
    },
    {
        name: "Contact",
        hash: "#contact",
    },
] as const;

export const experiencesData = [
    {
        title: "Ezwiiz Frontier Systems — Full Stack Developer",
        location: "Hyderabad, India",
        description: [
            "Developed and maintained EzoHR, a production HRMS platform serving approximately 150 businesses.",
            "Implemented full-stack features and optimized REST APIs and PostgreSQL queries, improving HR workflow efficiency.",
            "Added multilingual support, social wall, and task/asset management to broaden HR platform capabilities."
        ],
        icon: React.createElement(LuCode),
        date: "Dec 2025 – Present",
    },
    {
        title: "QuadB Technologies — Blockchain Development Intern",
        location: "Remote",
        description: [
            "Restructured and deployed 5+ smart contracts, reducing transaction gas fees by 30%.",
            "Led a team of 4 developers in 10+ smart-contract audits, improving security compliance by 40%."
        ],
        icon: React.createElement(LuTerminal),
        date: "Feb 2025 – Jun 2025",
    },
    {
        title: "SURE Trust — Cyber Security Intern",
        location: "Remote",
        description: [
            "Completed rigorous hands-on training in Linux administration, networking protocols, and advanced cryptography.",
            "Executed 10+ simulated penetration tests against secure lab environments.",
            "Achieved a 9/10 CGPA, demonstrating mastery of core cybersecurity offensive and defensive concepts.",
            "Delivered project excellence in real-time network monitoring and threat detection."
        ],
        icon: React.createElement(LuShieldAlert),
        date: "May 2024 – Sep 2024",
    },
    {
        title: "B.Tech Computer Science & Engineering",
        location: "Punjab Technical University, Punjab, India",
        description: [
            "Maintained a strong academic record with an 8.12/10 CGPA.",
            "Mastered core fundamentals: Data Structures, Algorithms, DBMS, OOP, and Operating Systems.",
            "Actively participated in competitive coding events and inter-college campus hackathons.",
            "Applied theoretical knowledge to build scalable full-stack applications and intelligent AI models."
        ],
        icon: React.createElement(LuGraduationCap),
        date: "Sep 2021 – Jul 2025",
    },
] as const;

export const projectsData = [
    {
        title: "AgentOS",
        category: "Enterprise Agentic RAG",
        description:
            "An enterprise Agentic RAG platform built with LangGraph, NeMo Guardrails, and Portkey LLM Gateway. Combines Qdrant Cloud vector search, local FlashRank reranking, Gemini embeddings, Logfire observability, and a RAGAS evaluation suite.",
        tags: ["Python", "LangGraph", "FastAPI", "Qdrant", "NeMo Guardrails", "FlashRank", "RAGAS"],
        imageUrl: "/AgentOS.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/Agent_OS",
        projectUrl: null,
    },
    {
        title: "Nexora AI MCP",
        category: "Autonomous AI & MCP",
        description:
            "A production-grade Model Context Protocol (MCP) autonomous task workspace featuring a Three.js 3D universe, 3-tier AI failover (Groq → Gemini → Ollama), hybrid Redis caching, live sandboxed web builds, and PostgreSQL chat persistence.",
        tags: ["TypeScript", "FastMCP", "LangChain", "Three.js", "PostgreSQL", "Redis", "Drizzle ORM"],
        imageUrl: "/Nexora.jpg",
        githubUrl: "https://github.com/prashant-sagar-shakya/Nexora_MCP",
        projectUrl: null,
    },
    {
        title: "CodeSageAI",
        category: "AI Code Intelligence",
        description:
            "A full-stack code intelligence platform built with Next.js, FastAPI, PostgreSQL, and LangGraph for repository analysis and PR reviews. Uses multi-agent workflows for bug detection, security scanning, refactoring, docs, and test creation.",
        tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "LangGraph", "Tailwind CSS"],
        imageUrl: "/CodeSageAI.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/CodeSageAI",
        projectUrl: "https://code-sage-ai-lake.vercel.app/",
    },
    {
        title: "Plura",
        category: "SaaS Website Builder",
        description:
            "A multi-tenant SaaS agency platform built with Next.js, TypeScript, Prisma, MySQL, and Stripe Connect. Features a drag-and-drop funnel & website builder with custom subdomains, Kanban CRM pipelines, Clerk RBAC, and subscription billing.",
        tags: ["Next.js", "TypeScript", "Prisma", "MySQL", "Stripe Connect", "Clerk", "Tailwind CSS"],
        imageUrl: "/Plura.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/Plura",
        projectUrl: null,
    },
    {
        title: "EcomEdge",
        category: "MERN E-Commerce",
        description:
            "A full-featured MERN e-commerce platform built with React, Redux Toolkit, Node.js, Express, and MongoDB. Includes JWT authentication, product reviews, shopping cart, PayPal checkout, and an admin analytics dashboard with ApexCharts.",
        tags: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "PayPal", "Tailwind CSS"],
        imageUrl: "/EcomEdge.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/EcomEdge",
        projectUrl: null,
    },
    {
        title: "Krypt",
        category: "Web3 & Blockchain",
        description:
            "A Web3.0 Ethereum DApp built with React, Vite, Solidity, Hardhat, and Ethers.js. Connects MetaMask wallets to execute on-chain ETH transfers via smart contracts while pairing each immutable transaction with custom messages and Giphy GIFs.",
        tags: ["React", "Solidity", "Ethers.js", "Hardhat", "Web3", "Tailwind CSS"],
        imageUrl: "/Krypt.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/Krypt",
        projectUrl: "https://krypt-tan.vercel.app/",
    },
    {
        title: "TutorialHub",
        category: "AI SaaS",
        description:
            "An AI-powered course creation platform built with React, Node.js, Clerk, and Gemini AI to generate educational courses, quizzes, and YouTube-integrated video lessons with Razorpay payments and 50+ generated test courses.",
        tags: ["React", "Next.js", "Node.js", "TypeScript", "Gemini AI", "Razorpay", "Clerk"],
        imageUrl: "/tutorialhub.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/Tutorial-Hub",
        projectUrl: "https://tutorial-hub.vercel.app/",
    },
    {
        title: "Brainwave",
        category: "AI Chat & Debugger",
        description:
            "A powerful AI-powered chat and debugging application with Clerk authentication and AWS Lambda serverless backend integration, delivering real-time responses and a customizable UI.",
        tags: ["React.js", "Vite", "Tailwind CSS", "Clerk", "AWS Lambda", "Gemini API"],
        imageUrl: "/brainwave.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/Brainwave-AI-Debugger",
        projectUrl: "https://brainwave-ai-debugger.vercel.app/",
    },
    {
        title: "Writique",
        category: "Full Stack Blog",
        description:
            "A modern full-stack MERN blog platform with user authentication via Clerk, role-based access control, rich markdown support, and optimized image uploads using Cloudinary.",
        tags: ["React.js", "TypeScript", "Node.js", "Express", "MongoDB", "Clerk", "Cloudinary"],
        imageUrl: "/writique.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/writique",
        projectUrl: "https://writique-eight.vercel.app/",
    },
    {
        title: "Imaginify",
        category: "AI Image SaaS",
        description:
            "An AI-powered SaaS for image restoration, background removal, object recoloring, and generative filling. Features subscription plans using Razorpay and secure MongoDB data storage.",
        tags: ["Next.js", "TypeScript", "Cloudinary", "MongoDB", "Razorpay", "Clerk"],
        imageUrl: "/Imaginify.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/Imaginify",
        projectUrl: "https://imaginify-chi-two.vercel.app/",
    },
    {
        title: "Code-Alpha",
        category: "Online Code Editor",
        description:
            "An online code editor supporting Python, C, C++, and Java environments. Implements real-time editing, syntax highlighting via CodeMirror, and Gemini-powered AI code completion and bug fixing.",
        tags: ["HTML5", "Bootstrap", "JavaScript", "CodeMirror", "Node.js", "Gemini AI"],
        imageUrl: "/codealpha.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/Code-Editor",
        projectUrl: "https://code-editor-bk6c.onrender.com/",
    },
    {
        title: "CF Buddy",
        category: "Competitive Programming",
        description:
            "A modern Codeforces progress analyzer and comparison tool for competitive programmers. Provides 3D Three.js visualizations, rating history graphs, and Gemini AI-curated Daily Practice Problems.",
        tags: ["React", "TypeScript", "Three.js", "Tailwind CSS", "Clerk", "MongoDB", "Gemini AI"],
        imageUrl: "/cf-buddy.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/CF-Buddy",
        projectUrl: "https://cf-buddy.netlify.app/",
    },
    {
        title: "DeauthX",
        category: "Cyber Security",
        description:
            "A command-line Wi-Fi penetration testing utility written in Python. Automates scanning networks and executing targeted deauthentication attacks against clients using the aircrack-ng suite on Linux.",
        tags: ["Python", "Linux", "Aircrack-ng", "Penetration Testing", "Security"],
        imageUrl: "/deauthX.png",
        githubUrl: "https://github.com/prashant-sagar-shakya/DeauthX",
        projectUrl: null,
    },
] as const;

export const skillCategories = [
    {
        title: "AI & LLM Engineering",
        icon: LuBrainCircuit,
        color: "from-pink-500 to-rose-500",
        skills: [
            "LangChain",
            "LangGraph",
            "Agentic AI",
            "Multi-Agent Workflows",
            "RAG",
            "Semantic Search",
            "Vector Databases",
            "Embeddings",
            "Prompt Engineering",
            "LLM Evaluation",
            "Guardrails",
            "OpenAI API",
            "Gemini API",
            "Groq API",
            "MCP"
        ]
    },
    {
        title: "Frontend & Backend",
        icon: LuGlobe,
        color: "from-emerald-500 to-teal-500",
        skills: [
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "FastAPI",
            "REST APIs",
            "Tailwind CSS",
            "Three.js"
        ]
    },
    {
        title: "Programming Languages",
        icon: LuCode,
        color: "from-purple-500 to-violet-500",
        skills: [
            "Python",
            "JavaScript",
            "TypeScript",
            "SQL",
            "C++"
        ]
    },
    {
        title: "Databases & Data Libraries",
        icon: LuDatabase,
        color: "from-indigo-500 to-blue-500",
        skills: [
            "PostgreSQL",
            "MongoDB",
            "MySQL",
            "Redis",
            "Database Design",
            "Query Optimization",
            "NumPy",
            "Pandas",
            "Matplotlib"
        ]
    },
    {
        title: "Tools & Platforms",
        icon: LuTerminal,
        color: "from-blue-500 to-cyan-500",
        skills: [
            "Docker",
            "Kubernetes",
            "Linux",
            "Git",
            "GitHub Actions",
            "Qdrant",
            "Drizzle ORM"
        ]
    },
    {
        title: "Software Engineering",
        icon: LuNetwork,
        color: "from-orange-500 to-amber-500",
        skills: [
            "Object-Oriented Programming",
            "Data Structures & Algorithms",
            "System Design",
            "Software Architecture",
            "SDLC",
            "Debugging",
            "Automation"
        ]
    }
];

export const competitiveProgrammingLinks = [
    { name: "LinkedIn", url: "https://linkedin.com/in/prashant-sagar-shakya01" },
    { name: "GitHub", url: "https://github.com/prashant-sagar-shakya" },
];

export const engineeringApproachData = [
    {
        step: 1,
        title: "Architecture & Data",
        description: "Designing scalable system architectures and robust data pipelines to ensure the foundation is absolutely flawless.",
        icon: React.createElement(LuDatabase),
        color: "from-blue-500 to-cyan-500"
    },
    {
        step: 2,
        title: "Model Intelligence",
        description: "Training and fine-tuning AI models, focusing on precision, speed, and real-world applicability.",
        icon: React.createElement(LuBrainCircuit),
        color: "from-purple-500 to-violet-500"
    },
    {
        step: 3,
        title: "Agentic Integration",
        description: "Giving AI autonomy. Building intelligent agent systems that can reason, plan, and execute complex workflows.",
        icon: React.createElement(LuNetwork),
        color: "from-pink-500 to-rose-500"
    },
    {
        step: 4,
        title: "Full-Stack Deployment",
        description: "Wrapping the intelligence in a beautiful, high-performance web application and deploying it to the edge.",
        icon: React.createElement(LuRocket),
        color: "from-emerald-500 to-teal-500"
    }
] as const;
