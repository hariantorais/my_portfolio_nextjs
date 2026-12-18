import { IconType } from "react-icons";
import {
  FaLaravel,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiPrisma,
  SiN8N,
} from "react-icons/si";

export interface StackItem {
  name: string;
  url: string;
  icon: IconType;
  color: string;
}

export const stacksData: StackItem[] = [
  // Frontend & Language
  {
    name: "TypeScript",
    url: "https://www.typescriptlang.org",
    icon: SiTypescript,
    color: "#3178c6",
  },
  {
    name: "React.js",
    url: "https://react.dev",
    icon: FaReact,
    color: "#61dafb",
  },
  {
    name: "Next.js",
    url: "https://nextjs.org",
    icon: SiNextdotjs,
    color: "#ffffff",
  },
  {
    name: "Tailwind CSS",
    url: "https://tailwindcss.com",
    icon: SiTailwindcss,
    color: "#06b6d4",
  },

  // Backend & Runtime
  {
    name: "Laravel",
    url: "https://laravel.com",
    icon: FaLaravel,
    color: "#ff2d20",
  },
  {
    name: "Node.js",
    url: "https://nodejs.org",
    icon: FaNodeJs,
    color: "#339933",
  },

  // Database & ORM
  {
    name: "PostgreSQL",
    url: "https://www.postgresql.org",
    icon: SiPostgresql,
    color: "#4169e1",
  },
  {
    name: "MySQL",
    url: "https://www.mysql.com",
    icon: SiMysql,
    color: "#4479a1",
  },
  {
    name: "Prisma",
    url: "https://www.prisma.io",
    icon: SiPrisma,
    color: "#2d3748",
  },

  // Automation & DevOps
  {
    name: "n8n",
    url: "https://n8n.io",
    icon: SiN8N,
    color: "#ea4b71",
  },
  {
    name: "Docker",
    url: "https://www.docker.com",
    icon: FaDocker,
    color: "#2496ed",
  },
  {
    name: "Git",
    url: "https://git-scm.com",
    icon: FaGitAlt,
    color: "#f05032",
  },
];
