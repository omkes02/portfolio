/**
 * Portfolio data for Om Kesarwani.
 * Edit links or text here without modifying markup or styles.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Om Kesarwani",
    role: "IT Undergrad at IIIT Allahabad · Product Intern at Adobe",
    bio: "I build backend services, multi-agent developer tooling, and low-level networked systems in C++, TypeScript, and Node.js.",
    email: "ayushkesharwani4567@gmail.com",
    phone: "+91-7380841247",
    githubUsername: "omkes02",
    githubUrl: "https://github.com/omkes02",
    // Paste your LinkedIn URL here when ready:
    linkedinUrl: "",
  },

  experience: [
    {
      period: "May – Jul 2026",
      company: "Adobe",
      role: "Product Intern · Adobe Express",
      location: "Noida",
      bullets: [
        "Built an autonomous multi-agent system for Adobe Express using Claude Agent SDK, LangGraph, and TypeScript to handle production error triage, root-cause analysis, fix generation, validation, and PR creation.",
        "Connected New Relic, Splunk, sandboxed execution, Bazel, and GitHub into an end-to-end error resolution pipeline, cutting MTTR and removing manual steps before final review.",
        "Created a Revise Agent that reads PR review comments, applies follow-up fixes, and re-validates changes so reviewers only step in for the final merge.",
        "Evaluated the pipeline across 10 real production errors end-to-end, from detection through post-merge verification.",
      ],
      stack: "Claude Agent SDK · LangGraph · TypeScript · New Relic · Splunk · Bazel",
    },
  ],

  projects: [
    {
      name: "Hotel Booking System",
      subtitle: "Microservices Backend",
      repoUrl: "https://github.com/omkes02?tab=repositories",
      description:
        "Event-driven hotel booking platform split into independent services for users, hotels, bookings, payments, and notifications behind a single API Gateway.",
      details: [
        "Backed transactional booking operations with PostgreSQL and cached hot hotel/room queries in Redis.",
        "Decoupled booking, payment, and notification workflows using asynchronous Apache Kafka topics.",
      ],
      stack: "Node.js · Express.js · PostgreSQL · Redis · Apache Kafka · Docker · JWT",
    },
    {
      name: "BitTorrent File Sharing System",
      subtitle: "Peer-to-Peer Group Client & Tracker",
      repoUrl: "https://github.com/omkes02?tab=repositories",
      description:
        "Group-based P2P file sharing system written in C++ using POSIX sockets and multi-threading, with a central tracker coordinating active peers.",
      details: [
        "Implemented parallel piece-wise downloads with a piece-selection algorithm and piece-level plus full-file SHA256 verification.",
        "Supported concurrent upload/download sessions, group access control, admin join approvals, auto-resume on re-login, and 15+ client commands.",
      ],
      stack: "C++ · Socket Programming · Multi-threading · SHA256 · OpenSSL",
    },
  ],

  skills: [
    { label: "Languages", value: "C++, JavaScript, TypeScript, Java, Python, SQL" },
    { label: "Backend", value: "Node.js, Express.js, PostgreSQL, Redis, Apache Kafka" },
    { label: "Systems", value: "Socket Programming, Multi-threading, Microservices" },
    { label: "AI & Agents", value: "LangGraph, Claude Agent SDK, LangSmith" },
    { label: "Tools", value: "Docker, Git, GitHub, Jira, Postman, New Relic, Splunk" },
    { label: "Coursework", value: "DSA, Operating Systems, OOP, DBMS, Computer Networks" },
  ],

  education: [
    {
      period: "2023 – Present",
      institution: "IIIT Allahabad",
      detail: "B.Tech in Information Technology · CGPA 8.08",
    },
    {
      period: "2020 – 2022",
      institution: "Green Fields Academy, CBSE",
      detail: "Class XII · 93.2%",
    },
    {
      period: "2018 – 2020",
      institution: "Green Fields Academy, CBSE",
      detail: "Class X · 89%",
    },
  ],

  codingProfiles: [
    { name: "GitHub", handle: "omkes02", url: "https://github.com/omkes02" },
    { name: "LeetCode", handle: "ayush_ak_02", url: "https://leetcode.com/u/ayush_ak_02/" },
    { name: "CodeChef", handle: "omkes02", url: "https://www.codechef.com/users/omkes02" },
    { name: "Codeforces", handle: "dominator_02", url: "https://codeforces.com/profile/dominator_02" },
  ],

  notes: [
    "Solved 1000+ algorithmic problems across LeetCode, CodeChef, and Codeforces.",
    "AIR 7347 in JEE Mains 2023 (1.5M+ candidates); qualified JEE Advanced in 2022 and 2023.",
    "Executive, Branding Team — Effervescence (IIIT Allahabad Annual Cultural Fest, 2024).",
  ],
};
