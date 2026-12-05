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
  }
];
