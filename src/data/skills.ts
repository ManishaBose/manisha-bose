import {
  Activity, Atom, Binary, Blocks, Bot, Boxes, Braces, Cloud, Code, Cog,
  Component, Container, Database, FileCode, FlaskConical, GitBranch,
  KeyRound, Layers, Link2, MousePointerClick, Network, Plug, RefreshCw,
  Repeat, Route, ScanSearch, Search, Server, Settings, Shapes,
  ShieldCheck, Sparkles, Terminal, Users, Waypoints, Webhook, Wind,
  Workflow, Zap, BrainCircuit, Brackets, Coffee, Cpu, Plane, Leaf, Table,
  type LucideIcon,
} from "lucide-react";

export type Skill = { name: string; icon: LucideIcon };
export type SkillGroup = { title: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
  title: "Languages",
  items: [
    { name: "Python", icon: Code },
    { name: "Java", icon: Coffee },
    { name: "C++", icon: Cpu },
    { name: "TypeScript", icon: FileCode },
    { name: "JavaScript", icon: Braces },
    { name: "SQL", icon: Database },
   ],
 },
  {
  title: "Frameworks & Libraries",
  items: [
    { name: "React", icon: Atom },
    { name: "Next.js", icon: Layers },
    { name: "Node.js", icon: Server },
    { name: "Express.js", icon: Route },
    { name: "Tailwind CSS", icon: Wind },
  ],
},
{
  title: "AI / ML",
  items: [
    { name: "RAG", icon: ScanSearch },
    { name: "Model Context Protocol", icon: Plug },
    { name: "FastMCP", icon: Zap },
    { name: "LLM Agents", icon: Bot },
    { name: "LangChain", icon: Link2 },
    { name: "LangGraph", icon: Waypoints },
    { name: "sentence-transformers", icon: Sparkles },
    { name: "Vector Search", icon: Search },
  ],
},
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", icon: Database },
      { name: "MySQL", icon: Table },
      { name: "MongoDB", icon: Leaf },
      { name: "ChromaDB", icon: Shapes },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: Cloud },
      { name: "Docker", icon: Container },
      { name: "Jenkins", icon: Cog },
      { name: "CI/CD", icon: RefreshCw },
      { name: "Nginx", icon: Network },
      { name: "PM2", icon: Activity },
      { name: "Linux", icon: Terminal },
      { name: "systemd", icon: Settings },
    ],
  },
  {
    title: "Tools & Practices",
    items: [
      { name: "Git", icon: GitBranch },
      { name: "REST APIs", icon: Webhook },
      { name: "OAuth", icon: ShieldCheck },
      { name: "JWT", icon: KeyRound },
      { name: "Prisma ORM", icon: Blocks },
      { name: "Selenium", icon: MousePointerClick },
      { name: "Agile", icon: Repeat },
      { name: "Scrum", icon: Users },
      { name: "Unit Testing", icon: FlaskConical },
      { name: "System Design", icon: Workflow },
      { name: "Data Structures & Algorithms", icon: Binary },
      { name: "OOP", icon: Component },
      { name: "Microservices", icon: Boxes },
    ],
  },
  {
  title: "AI Tools",
  items: [
    { name: "Claude Code", icon: BrainCircuit },
    { name: "GitHub Copilot", icon: Plane },
    { name: "Codex", icon: Brackets },
  ],
},
];