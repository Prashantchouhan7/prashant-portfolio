export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  aboutStory: string[];
  location: string;
  phone: string;
  email: string;
  birthDate: string;
  linkedin: string;
  github: string;
  availability: string;
  resumePdfUrl: string;
  resumeGoogleDriveUrl: string;
  resumeGoogleDriveDownloadUrl: string;
}

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category?: string;
  categories: string[];
  description: string;
  highlight: string;
  technologies: string[];
  features?: string[];
  architectureSteps?: {
    step: string;
    description: string;
  }[];
  githubUrl?: string;
  isOpenSource?: boolean;
  openSourceType?: string;
  pypiUrl?: string;
  openSourceLinks?: {
    label: string;
    url: string;
    badge?: string;
  }[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; iconKey?: string }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  specialization: string;
  duration: string;
  cgpa: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  achievement?: string;
  description?: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  type: string;
}

export interface HackathonItem {
  id: string;
  title: string;
  organization: string;
  description: string;
  role: string;
}

const LATEST_RESUME_PDF_URL = "/assets/aistudio/Prashant_Chouhan_Resume_latest_20eae178.pdf";

export const portfolioData: {
  personal: PersonalInfo;
  aboutHighlights: AboutHighlight[];
  experience: ExperienceItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  trainings: TrainingItem[];
  hackathon: HackathonItem;
} = {
  personal: {
    name: "Prashant Chouhan",
    title: "Junior Software Engineer",
    tagline: "Python Backends & Generative AI | FastAPI, Flask, AWS & LangGraph",
    summary:
      "Junior Software Engineer focused on Python backends and Generative AI. Built a multi-agent RAG chatbot with LangGraph, LangChain and FastAPI on AWS Lambda, serverless document-processing pipelines on AWS, and MCP servers.",
    aboutStory: [
      "I'm Prashant Chouhan, a Junior Software Engineer at Xccelerance Technologies based in Indore, Madhya Pradesh. I focus on Python backends and Generative AI, building multi-agent RAG systems, serverless document pipelines, distributed async crawlers, and MCP servers.",
      "My hands-on work spans FastAPI and Flask APIs, LangGraph and LangChain multi-agent orchestration, AWS serverless workflows (Lambda, SQS, S3, ECR, EC2), Patchright/Playwright distributed crawling with PostgreSQL work queues, and open-source PyPI packages."
    ],
    location: "Indore, Madhya Pradesh, India",
    phone: "+91 6263955541",
    email: "prashantchouhan771@gmail.com",
    birthDate: "13/07/2001",
    linkedin: "https://linkedin.com/in/prashant-chouhan-o04",
    github: "https://github.com/Prashantchouhan09",
    availability: "Open to Software Engineering & Backend Development Opportunities",
    resumePdfUrl: LATEST_RESUME_PDF_URL,
    resumeGoogleDriveUrl: LATEST_RESUME_PDF_URL,
    resumeGoogleDriveDownloadUrl: LATEST_RESUME_PDF_URL
  },

  aboutHighlights: [
    {
      id: "ai-rag",
      title: "Generative AI & Multi-Agent",
      description: "LangGraph, LangChain, RAG, Multi-Agent Systems, LLM Evaluation & Langfuse.",
      icon: "Cpu",
      skills: ["LangGraph", "LangChain", "RAG", "AI Agents", "OpenRouter", "Langfuse"]
    },
    {
      id: "backend",
      title: "Backend & Async Systems",
      description: "FastAPI, Flask, Python REST APIs, asyncio & Distributed Crawlers.",
      icon: "Server",
      skills: ["FastAPI", "Flask", "Python", "asyncio", "Playwright", "REST API"]
    },
    {
      id: "cloud-aws",
      title: "Cloud & Serverless",
      description: "AWS Lambda, SQS, S3, EC2, ECR, CLI, Docker & Azure Pipelines.",
      icon: "Cloud",
      skills: ["AWS Lambda", "Amazon SQS", "Amazon S3", "ECR", "EC2", "Docker"]
    },
    {
      id: "databases",
      title: "Databases & Protocols",
      description: "PostgreSQL schemas & queues, MySQL, Model Context Protocol (MCP) & PyPI.",
      icon: "Database",
      skills: ["PostgreSQL", "MySQL", "MCP Protocol", "LiveKit", "PyPI"]
    }
  ],

  experience: [
    {
      id: "xccelerance",
      role: "Junior Software Engineer",
      company: "Xccelerance Technologies",
      duration: "Aug 2025 – Present",
      location: "Indore, Madhya Pradesh",
      description:
        "Engineered scalable Python backend services, multi-agent Generative AI systems, serverless AWS pipelines, distributed async crawlers, and standardized MCP servers.",
      responsibilities: [
        "Backend development with Flask and FastAPI, open-source LLMs, AI agents, MCP (Model Context Protocol) and prompt tuning.",
        "REST APIs, MySQL, PostgreSQL, Docker, GitHub, Postman and AWS (CLI, Lambda, SQS, S3, ECR, EC2).",
        "Azure Pipelines, LiveKit, OpenRouter and Python package publishing to PyPI."
      ],
      technologies: [
        "FastAPI",
        "Flask",
        "Python",
        "LangGraph",
        "LangChain",
        "Open-Source LLMs",
        "AI Agents",
        "MCP",
        "Prompt Tuning",
        "REST API",
        "PostgreSQL",
        "MySQL",
        "AWS Lambda",
        "Amazon SQS",
        "Amazon S3",
        "Amazon ECR",
        "Amazon EC2",
        "Docker",
        "AWS CLI",
        "Azure Pipelines",
        "LiveKit",
        "OpenRouter",
        "Langfuse",
        "PyPI",
        "Playwright",
        "Postman",
        "GitHub"
      ]
    }
  ],

  skills: [
    {
      title: "Languages & Frameworks",
      skills: [
        { name: "Python" },
        { name: "FastAPI" },
        { name: "Flask" },
        { name: "HTML" },
        { name: "CSS" }
      ]
    },
    {
      title: "AI / LLM",
      skills: [
        { name: "LangGraph" },
        { name: "LangChain" },
        { name: "RAG" },
        { name: "AI Agents" },
        { name: "Multi-Agent Systems" },
        { name: "MCP (Model Context Protocol)" },
        { name: "Prompt Engineering" },
        { name: "LLM Evaluation" },
        { name: "OpenRouter" },
        { name: "Langfuse" },
        { name: "Machine Learning" },
        { name: "Deep Learning" }
      ]
    },
    {
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS Lambda" },
        { name: "Amazon SQS" },
        { name: "Amazon S3" },
        { name: "Amazon EC2" },
        { name: "Amazon ECR" },
        { name: "AWS CLI" },
        { name: "Docker" },
        { name: "Azure Pipelines" },
        { name: "GitHub" }
      ]
    },
    {
      title: "Databases & Tools",
      skills: [
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "REST API" },
        { name: "Postman" },
        { name: "LiveKit" },
        { name: "PyPI" },
        { name: "Playwright" }
      ]
    }
  ],

  projects: [
    {
      id: "docuprox",
      title: "DocuProx – Document Processing Platform",
      subtitle: "Asynchronous serverless document extraction engine on AWS",
      category: "Cloud",
      categories: ["Cloud", "Backend", "AI/LLM"],
      description:
        "Developed backend services for DocuProx, which extracts structured JSON data from documents using template-based workflows.",
      highlight:
        "Asynchronous SQS & Lambda pipeline delivering schema-driven extraction of invoices, IDs and scanned files (PDF, image, ZIP) into JSON/CSV.",
      technologies: [
        "Python",
        "Flask",
        "AWS Lambda",
        "Amazon SQS",
        "Amazon S3",
        "MCP",
        "PyPI"
      ],
      githubUrl: "https://github.com/docuprox/docuprox-python-lib",
      isOpenSource: true,
      openSourceType: "Open Source on GitHub (docuprox-python-lib & docuprox-mcp)",
      openSourceLinks: [
        {
          label: "DocuProx Python Package (GitHub)",
          url: "https://github.com/docuprox/docuprox-python-lib",
          badge: "Python SDK"
        },
        {
          label: "DocuProx MCP Server (GitHub)",
          url: "https://github.com/docuprox/docuprox-mcp",
          badge: "MCP Server"
        }
      ],
      features: [
        "Developed backend services for DocuProx, which extracts structured JSON data from documents using template-based workflows.",
        "Designed REST API endpoints that accept document requests and asynchronously push metadata to Amazon SQS and files (images/PDFs) to Amazon S3.",
        "Built an asynchronous worker system on AWS Lambda that consumes SQS messages, processes documents and images, and generates structured JSON outputs.",
        "Deployed and monitored Lambda-based services for reliability and cost efficiency.",
        "Enabled schema-driven extraction of invoices, IDs and scanned files (PDF, image, ZIP) into JSON/CSV, with batch jobs and status tracking.",
        "Python Package (GitHub): Designed a Python package for the DocuProx API that processes documents through reusable template configurations.",
        "MCP Server (GitHub): Built a DocuProx MCP server that connects the platform to any local MCP client, letting AI agents run automated document extraction."
      ],
      architectureSteps: [
        { step: "Client Request", description: "REST API accepts document upload & processing configuration" },
        { step: "Storage & Enqueue", description: "Saves raw file to Amazon S3 & dispatches metadata payload to Amazon SQS" },
        { step: "Serverless Worker", description: "AWS Lambda worker consumes message & parses document against template" },
        { step: "Structured Output & MCP", description: "Generates clean JSON/CSV data and exposes automated extraction to MCP clients" }
      ]
    },
    {
      id: "bitmed",
      title: "BitMed AI Assistant – Multi-Agent RAG Chatbot",
      subtitle: "Customer-facing pharmacy billing AI assistant on FastAPI & AWS Lambda",
      category: "AI/LLM",
      categories: ["AI/LLM", "Backend", "Cloud"],
      description:
        "AI assistant for pharmacy billing software serving website, WhatsApp and mobile from one FastAPI backend.",
      highlight:
        "LangGraph pipeline: a planner LLM routes intents and picks docs; a multimodal LLM writes grounded answers with vectorless PageIndex RAG (60/64 pass, 3.4 s median latency).",
      technologies: [
        "Python",
        "LangGraph",
        "LangChain",
        "FastAPI",
        "AWS Lambda",
        "PostgreSQL",
        "OpenRouter"
      ],
      features: [
        "AI assistant for pharmacy billing software serving website, WhatsApp and mobile from one FastAPI backend.",
        "LangGraph pipeline: a planner LLM routes intents and picks docs; a multimodal LLM writes grounded answers.",
        "Vectorless RAG with PageIndex over ~90 guides, with per-channel access control and hot reload.",
        "Postgres chat memory, Langfuse tracing and an eval suite (60/64 pass, 3.4 s median latency)."
      ],
      architectureSteps: [
        {
          step: "Omnichannel Ingestion",
          description: "FastAPI receives incoming queries via Website, WhatsApp & Mobile from one unified backend"
        },
        {
          step: "LangGraph Planner LLM",
          description: "Planner LLM routes user intents and picks the exact target guides for grounded answering"
        },
        {
          step: "Vectorless PageIndex RAG",
          description: "PageIndex lookup over ~90 guides with per-channel access control, hot reload & multimodal grounding"
        },
        {
          step: "Postgres Memory & Eval Suite",
          description: "PostgreSQL chat memory, Langfuse tracing & eval suite achieving 60/64 pass at 3.4 s median latency"
        }
      ]
    },
    {
      id: "pharma-crawler",
      title: "Distributed Pharmaceutical Data Crawler",
      subtitle: "Async multi-node web extraction pipeline with PostgreSQL work queue",
      category: "Backend",
      categories: ["Backend"],
      description:
        "Built an async, distributed crawler that extracts medicine, salt, interaction and pricing data from 1mg.com.",
      highlight:
        "PostgreSQL work queue (FOR UPDATE SKIP LOCKED) lets multiple nodes crawl in parallel with no duplicate fetches, persisting to a normalized 17-table UUID schema.",
      technologies: [
        "Python",
        "Patchright (Playwright)",
        "PostgreSQL",
        "asyncio"
      ],
      features: [
        "Built an async, distributed crawler that extracts medicine, salt, interaction and pricing data from 1mg.com.",
        "PostgreSQL work queue (FOR UPDATE SKIP LOCKED) lets multiple nodes crawl in parallel with no duplicate fetches.",
        "Patchright headless Chrome with proxies and bounded async tabs; retries and status tracking for fault tolerance.",
        "Normalized 17-table PostgreSQL schema with UUID keys and upserts for medicine, salt and substitute links."
      ],
      architectureSteps: [
        {
          step: "PostgreSQL Work Queue",
          description: "Multiple worker nodes claim pending crawl URLs atomically via SELECT ... FOR UPDATE SKIP LOCKED with zero duplicates"
        },
        {
          step: "Patchright Headless Chrome Pool",
          description: "Stealth Patchright (Playwright) browser instances run with rotating proxies and bounded asyncio tabs"
        },
        {
          step: "Fault Tolerance & Retries",
          description: "Automated retry backoff and job status tracking recover cleanly from network timeouts or proxy errors"
        },
        {
          step: "17-Table Normalized Schema",
          description: "Idempotent PostgreSQL upserts with UUID keys store medicine, salt, interactions, pricing, and substitute links"
        }
      ]
    },
    {
      id: "postgres-mcp",
      title: "PostgreSQL MCP Server",
      subtitle: "Model Context Protocol service for AI-assisted database operations",
      category: "AI/LLM",
      categories: ["AI/LLM", "Backend"],
      description:
        "Developed an MCP server that exposes PostgreSQL database schemas and queries for AI-assisted data access.",
      highlight:
        "Standardized JSON-RPC protocol exposing read-safe schemas and queries with guardrails for AI agents.",
      technologies: ["Python", "PostgreSQL", "MCP", "AI Agents", "OpenRouter"],
      features: [
        "Developed an MCP server that exposes PostgreSQL database schemas and queries for AI-assisted data access.",
        "Exposes dynamic database introspection tools to LLMs conforming to the Model Context Protocol.",
        "Provides read-safe execution endpoints with validation guardrails preventing destructive queries.",
        "Allows autonomous AI agents to query records, examine table relationships, and explain schemas."
      ],
      architectureSteps: [
        { step: "LLM Tool Call", description: "AI Agent formulates context inspection request conforming to MCP JSON-RPC spec" },
        { step: "Guardrails & Sanitize", description: "Validates read-only permissions and enforces AST query sanitization" },
        { step: "PostgreSQL Query", description: "Executes optimized metadata or relational queries against PostgreSQL database" },
        { step: "Context Grounding", description: "Packages structured table schema & records into agent prompt context without hallucinations" }
      ]
    }
  ],

  education: [
    {
      id: "cdgi-btech",
      institution: "Chameli Devi Group of Institutions",
      location: "Indore, Madhya Pradesh",
      degree: "Bachelor of Technology",
      specialization: "Artificial Intelligence and Data Science",
      duration: "Sep 2021 – Jun 2025",
      cgpa: "7.12"
    }
  ],

  certifications: [
    {
      id: "nptel-python",
      issuer: "NPTEL",
      title: "Python for Data Science",
      achievement: "Elite + Silver",
      description:
        "Demonstrated comprehensive mastery in Python programming, scientific computing libraries, data structures, and statistical evaluation."
    },
    {
      id: "aws-academy",
      issuer: "AWS Academy",
      title: "Cloud Foundations",
      achievement: "Certified Graduate",
      description:
        "Foundational expertise covering AWS core compute, storage, security, architecture principles, cloud economics, serverless Lambda, and managed services."
    }
  ],

  trainings: [
    {
      id: "dsa-training",
      title: "DSA Training",
      organization: "Chameli Devi Group of Institutions",
      type: "Data Structures & Algorithms"
    },
    {
      id: "ncis-conference",
      title: "National Conference on Intelligent Systems",
      organization: "Chameli Devi Group of Institutions",
      type: "Technical Conference & Research"
    }
  ],

  hackathon: {
    id: "hackwave-36",
    title: "Hackwave 36-hour National Hackathon",
    organization: "Chameli Devi Group of Institutions",
    role: "Participant",
    description:
      "Built prototype systems during an intensive 36-hour sprint, collaborating on backend architecture, real-time data handling, and rapid engineering under tight constraints."
  }
};

/**
 * Returns the effective resume URL pointing directly to the latest authentic resume PDF.
 */
export const getEffectiveResumeUrl = (type: 'drive' | 'pdf' = 'drive'): string => {
  const driveUrl = portfolioData.personal.resumeGoogleDriveUrl;
  const isPlaceholder = !driveUrl || driveUrl.includes('1_prashant_chouhan_resume');
  if (type === 'drive' && !isPlaceholder) {
    return driveUrl;
  }
  return portfolioData.personal.resumePdfUrl || LATEST_RESUME_PDF_URL;
};
