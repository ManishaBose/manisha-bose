
export type Impact = { value: string; title: string; description: string };

export type Experience = {
  id: string;
  company: string;
  role: string;
  type: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship";
  location: string;
  period: string;
  start: string; // "YYYY-MM"
  end?: string; // "YYYY-MM"; omit while ongoing
  current?: boolean;
  summary: string;
  highlights: string[];
  impact?: Impact[];
  contributions?: string[];
  stack: string[];
  url?: string;
};

export const experience: Experience[] = [
  {
    id: "cognizant-software-engineer",
    company: "Cognizant Technology Solutions",
    role: "Software Engineer",
    type: "Full-time",
    location: "Bengaluru, India",
    period: "Aug 2025 – Present",
    start: "2025-08",
    current: true,
    summary:
      "Building production AI-powered engineering tools, including multi-agent testing systems, MCP servers, and LLM-based debugging solutions. Working across Python, React, Next.js, and Node.js.",
    impact: [
      {
        value: "60%",
        title: "Reduction in end-to-end testing time",
        description:
          "Built agent workflows using Python, LangChain, LangGraph, and RAG for a multi-agent UI testing platform.",
      },
      {
        value: "50%",
        title: "Reduction in manual code review effort",
        description:
          "Developed a Python MCP server for automated code reviews against internal quality standards, used across 15+ projects.",
      },
      {
        value: "30%",
        title: "Improvement in debugging productivity",
        description:
          "Contributed to an LLM-based debugging tool that analyzes Jenkins CI/CD and local execution artifacts.",
      },
    ],
    contributions: [
      "Built most of the platform's React, Next.js, and TypeScript frontend.",
      "Contributed to the Node.js backend for MCP integrations for test generation, XPath identification, and Selenium script creation.",
    ],
    highlights: [
      "Built agent workflows using Python, LangChain, LangGraph, and RAG for a multi-agent UI testing platform, reducing end-to-end testing time by 60%.",
      "Built most of the platform's React, Next.js, and TypeScript frontend and contributed to its Node.js backend, integrating MCP servers to generate test cases, identify XPaths, and create Selenium scripts.",
      "Developed a Python MCP server for automated code reviews against internal quality standards, adopted across 15+ projects and reducing manual review effort by approximately 50%.",
      "Contributed to an LLM-based debugging tool that analyzes Jenkins CI/CD and local execution artifacts, improving debugging productivity by 30%."
    ],
    stack: [
      "Python",
      "LangChain",
      "LangGraph",
      "RAG",
      "MCP",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Selenium"
    ],
    url: "https://www.cognizant.com"
  },
  {
    id: "cognizant-programmer-analyst-intern",
    company: "Cognizant Technology Solutions",
    role: "Programmer Analyst Trainee Intern",
    type: "Internship",
    location: "Coimbatore, India",
    period: "Mar 2025 – Jul 2025",
    start: "2025-03",
    end: "2025-07",
    summary:
      "Developed and deployed a full-stack meal-planning and nutrition platform, building REST APIs, customer-facing workflows, authentication, and payment integrations.",
    highlights: [
      "Built 6 REST API endpoints using TypeScript, Node.js, Express.js, Prisma ORM, and PostgreSQL.",
      "Developed the customer-facing application using React, Next.js, and TypeScript, implementing Google OAuth, JWT authentication, meal-plan selection, checkout, and paid subscriptions.",
      "Integrated Razorpay payments with server-side price validation and webhook handling.",
      "Deployed the application to AWS EC2 using Linux, Nginx, PM2, systemd, and HTTPS, and maintained it in production after launch."
    ],
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "AWS EC2",
      "Razorpay",
      "JWT",
      "Google OAuth",
      "Nginx"
    ],
    url: "https://www.cognizant.com"
  }
];

export const recentExperience = experience.slice(0, 3);
