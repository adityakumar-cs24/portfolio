export const projects = [
  {
    id: 1,
    name: "SeatSync",
    category: "Ticket Booking Backend",
    description: "A backend system for ticket booking that focuses on reliable booking workflows, concurrent seat allocation, payment idempotency, and scalable background processing.",
    longDescription: "A backend system for ticket booking that focuses on reliable booking workflows, concurrent seat allocation, payment idempotency, and scalable background processing.",
    github: "https://github.com/adityakumar-cs24/SeatSync",
    liveUrl: null,
    status: "Implemented and tested",
    technologies: ["Node.js", "Express.js", "PostgreSQL", "Redis", "BullMQ", "Socket.IO", "Docker"],
    highlights: [
      "Atomic seat allocation",
      "PostgreSQL transactions",
      "Booking lifecycle management",
      "Payment idempotency",
      "Redis-based rate limiting",
      "JWT access and refresh token handling",
      "Refresh token rotation",
      "Background job processing using BullMQ",
      "Real-time communication using Socket.IO",
      "Docker-based development environment"
    ],
    testing: [
      "Automated test suites",
      "Database connection pool testing",
      "Concurrent seat-lock testing",
      "Payment retry/idempotency testing",
      "Health endpoint verification"
    ]
  },
  {
    id: 2,
    name: "Collab Editor",
    category: "Collaborative Editing System",
    description: "A real-time collaborative editing application focused on synchronization, conflict handling, and distributed state management.",
    longDescription: "A real-time collaborative editing application focused on synchronization, conflict handling, and distributed state management.",
    github: "https://github.com/adityakumar-cs24/collab-editor",
    liveUrl: null,
    status: "Implemented and tested",
    technologies: ["Node.js", "TypeScript", "CRDT"],
    highlights: [
      "CRDT-based architecture",
      "Replicated growable array (RGA)",
      "Lamport clocks",
      "Vector clocks",
      "Operation synchronization",
      "Client-server communication",
      "Persistence",
      "Document synchronization",
      "Heartbeat mechanisms",
      "Protocol design"
    ],
    testing: [
      "Workspace-based architecture",
      "Automated test suites",
      "CRDT synchronization tests",
      "Protocol tests",
      "Server persistence and synchronization tests",
      "Type checking"
    ]
  },
  {
    id: 3,
    name: "TypeRace",
    category: "Real-time Multiplayer Typing Arena",
    description: "A real-time multiplayer typing competition platform where players race in shared rooms with live typing progress, server-side score calculation, account and guest authentication, and persisted race results, statistics, and leaderboards.",
    longDescription: "A real-time multiplayer typing competition platform where players race in shared rooms with live typing progress, server-side score calculation, account and guest authentication, and persisted race results, statistics, and leaderboards.",
    github: "https://github.com/codeWithAdarsh14/B-tech_ICP_IA_03",
    liveUrl: "https://b-tech-icp-ia-03.vercel.app/",
    thumbnail: "/projects/typeracer.png",
    team: true,
    role: "Full Stack Development",
    contributions: [
      "Leaderboard service (daily & all-time leaderboards)",
      "Profile statistics & typing heatmap APIs",
      "Admin dashboard and anti-cheat flag review UI/API",
      "Database seeding scripts",
      "Load testing scenario (Artillery race.yml)",
      "Integration testing and documentation"
    ],
    status: "Implemented and tested",
    technologies: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose", "Socket.IO", "JWT", "bcryptjs", "Zod", "Helmet"],
    highlights: [
      "Real-time multiplayer typing races over Socket.IO",
      "Public and private room flows (create and join)",
      "Ready state and synchronized race start",
      "Live typing progress broadcast",
      "Reconnection support in room/race flow",
      "Server-side score calculation (Net WPM, raw WPM, accuracy, placement)",
      "JWT authentication with refresh-token handling",
      "Guest sessions and guest-to-registered upgrade flow",
      "Role-based authorization and protected admin APIs",
      "Anti-cheat (typing-speed and keystroke timing anomaly checks, paste detection, admin review)",
      "Daily and all-time leaderboards from saved race results",
      "User profile race statistics and race history",
      "Race-activity heatmap and statistics",
      "Admin dashboard with user/room/race/flag views and role management",
      "Audit-log access for administrative activity",
      "CSRF token and health endpoints"
    ],
    testing: [
      "Node.js test runner (node:test) backend suites",
      "Supertest integration tests",
      "MongoMemoryServer isolated test mode",
      "Client auth-error tests",
      "Artillery load-testing scenario config",
      "Vite production build"
    ]
  },
  {
    id: 4,
    name: "OptiFreight AI",
    category: "Intelligent Freight Optimization",
    description: "A full-stack freight optimization platform that matches compatible backhaul cargo to trucks already committed to a fixed onward route using deterministic, fail-closed eligibility rules, transparent baseline ranking, and auditable matching runs.",
    longDescription: "A full-stack freight optimization platform that matches compatible backhaul cargo to trucks already committed to a fixed onward route using deterministic, fail-closed eligibility rules, transparent baseline ranking, and auditable matching runs.",
    github: "https://github.com/aaryan-rawal/Optifrieght_AI",
    liveUrl: "https://frontend-omega-liart-13.vercel.app/",
    thumbnail: "/projects/optifrieght.png",
    team: true,
    role: "Company Portal Backend",
    contributions: [
      "Company portal backend (FastAPI routers for billing, shipments, cargo, fleet)",
      "Delivery proof upload/download with tenant-scoped review & resubmission",
      "Driver safety enforcement (strikes, challenges, blacklists, bans)",
      "Company team & role management endpoints",
      "Workflow orchestration for shipment lifecycle",
      "Documents & compliance metadata management"
    ],
    status: "Implemented and tested",
    technologies: ["React", "TypeScript", "Vite", "FastAPI", "Python", "PostgreSQL", "PostGIS", "SQLAlchemy", "Alembic", "LightGBM", "OSRM", "Docker"],
    highlights: [
      "Deterministic fail-closed matching engine",
      "Fixed original route, never modified",
      "Per-candidate hard checks (capacity, body, route proximity, detour, time windows, job caps)",
      "Compatible cargo bundling (2-3 listings with aggregate payload and route-order checks)",
      "Driver-specific matching against route-version-pinned shipments",
      "Shipment lifecycle with row-locked race-safe acceptance",
      "Delivery proofs with tenant-scoped review and resubmission",
      "Role-based portals (Platform Owner, Company, Client, Driver)",
      "Phone-verified registration via SMS OTP with rate limiting",
      "Opt-in server-backed TOTP MFA with recovery codes",
      "Fleet management, compliance metadata, and driver rest-event tracking",
      "Driver safety enforcement (strikes, challenges, blacklists, bans)",
      "Demo billing with persisted monthly plan-price catalog",
      "Background driver-rest compliance monitor",
      "Transparent baseline scoring with ML gating (LightGBM when artifacts present)",
      "Auditable matching runs persisted to PostgreSQL"
    ],
    testing: [
      "pytest + pytest-asyncio backend suite (34 test files)",
      "Vitest + Testing Library frontend unit tests (22 files)",
      "Playwright end-to-end tests",
      "Deterministic domain rule tests",
      "Geo and bundling tests",
      "CI via GitHub Actions"
    ]
  }
];
