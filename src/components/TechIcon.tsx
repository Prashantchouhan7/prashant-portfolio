import React from 'react';

interface TechIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'w-4 h-4', size = 16 }) => {
  const normalized = name.toLowerCase().trim();

  // Python: Official Blue & Yellow interlocking snakes
  if (normalized.includes('python')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Python"
      >
        <path
          d="M63.58 4C35.08 4 36.85 16.36 36.85 16.36L36.89 29.17H64.44V33.09H25.82C25.82 33.09 4 30.64 4 59.88C4 89.12 23.08 87.89 23.08 87.89H34.46V71.95C34.46 71.95 33.84 52.87 53.23 52.87H80.52C80.52 52.87 97.43 53.49 97.43 36.89C97.43 20.29 97.43 16.36 97.43 16.36C97.43 16.36 99.88 4 63.58 4ZM51.7 13.06C55.23 13.06 58.07 15.9 58.07 19.43C58.07 22.96 55.23 25.8 51.7 25.8C48.17 25.8 45.33 22.96 45.33 19.43C45.33 15.9 48.17 13.06 51.7 13.06Z"
          fill="#387EB8"
        />
        <path
          d="M64.42 124C92.92 124 91.15 111.64 91.15 111.64L91.11 98.83H63.56V94.91H102.18C102.18 94.91 124 97.36 124 68.12C124 38.88 104.92 40.11 104.92 40.11H93.54V56.05C93.54 56.05 94.16 75.13 74.77 75.13H47.48C47.48 75.13 30.57 74.51 30.57 91.11C30.57 107.71 30.57 111.64 30.57 111.64C30.57 111.64 28.12 124 64.42 124ZM76.3 114.94C72.77 114.94 69.93 112.1 69.93 108.57C69.93 105.04 72.77 102.2 76.3 102.2C79.83 102.2 82.67 105.04 82.67 108.57C82.67 112.1 79.83 114.94 76.3 114.94Z"
          fill="#FFE052"
        />
      </svg>
    );
  }

  // Flask: The official Flask beaker
  if (normalized.includes('flask')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Flask"
      >
        <path
          d="M9 3H15M10 3V8.5L5.5 17.5C4.8 18.9 5.8 20.5 7.4 20.5H16.6C18.2 20.5 19.2 18.9 18.5 17.5L14 8.5V3"
          stroke="#000000"
          className="dark:stroke-white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 16H17"
          stroke="#10B981"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="10" cy="18" r="0.75" fill="#10B981" />
        <circle cx="14" cy="18" r="0.75" fill="#10B981" />
        <circle cx="12" cy="14" r="0.75" fill="#10B981" />
      </svg>
    );
  }

  // FastAPI: Official Teal Circle with White Lightning Bolt
  if (normalized.includes('fastapi')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="FastAPI"
      >
        <circle cx="64" cy="64" r="60" fill="#009688" />
        <path
          d="M68 20L32 74H64L60 108L96 54H64L68 20Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // LangGraph: Multi-Agent State Graph Nodes
  if (normalized.includes('langgraph')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="LangGraph"
      >
        <rect width="128" height="128" rx="28" fill="#1E293B" />
        {/* Nodes */}
        <circle cx="36" cy="64" r="14" fill="#10B981" />
        <circle cx="64" cy="34" r="14" fill="#6366F1" />
        <circle cx="64" cy="94" r="14" fill="#F43F5E" />
        <circle cx="96" cy="64" r="14" fill="#06B6D4" />
        {/* Directed Arrows */}
        <path d="M46 54L54 44" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 74L54 84" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M74 44L86 54" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M74 84L86 74" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M64 48V80" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="4 4" />
      </svg>
    );
  }

  // LangChain: Official Green Parrot / Linked Chains
  if (normalized.includes('langchain')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="LangChain"
      >
        <rect width="128" height="128" rx="28" fill="#103632" />
        {/* Chain Links */}
        <rect x="30" y="44" width="46" height="26" rx="13" stroke="#22C55E" strokeWidth="8" />
        <rect x="52" y="58" width="46" height="26" rx="13" stroke="#86EFAC" strokeWidth="8" />
      </svg>
    );
  }

  // Langfuse: Observability Telemetry Radar
  if (normalized.includes('langfuse')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Langfuse"
      >
        <rect width="128" height="128" rx="28" fill="#0F172A" />
        <circle cx="64" cy="64" r="44" stroke="#38BDF8" strokeWidth="4" strokeOpacity="0.4" />
        <circle cx="64" cy="64" r="28" stroke="#38BDF8" strokeWidth="4" strokeOpacity="0.7" />
        <path d="M30 64H50L58 42L70 86L78 64H98" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="64" cy="64" r="6" fill="#F59E0B" />
      </svg>
    );
  }

  // RAG: Retrieval Augmented Generation
  if (normalized.includes('rag')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="RAG"
      >
        <rect width="128" height="128" rx="28" fill="#042F2E" />
        {/* Document stack */}
        <rect x="28" y="24" width="44" height="56" rx="6" fill="#0D9488" />
        <rect x="36" y="32" width="44" height="56" rx="6" fill="#14B8A6" />
        <path d="M44 48H70M44 58H66M44 68H58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        {/* Magnifying glass Vector Search */}
        <circle cx="82" cy="78" r="22" stroke="#FDE047" strokeWidth="8" fill="#115E59" />
        <path d="M98 94L112 108" stroke="#FDE047" strokeWidth="10" strokeLinecap="round" />
      </svg>
    );
  }

  // Amazon ECR: Elastic Container Registry
  if (normalized.includes('ecr')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Amazon ECR"
      >
        <rect width="128" height="128" rx="28" fill="#232F3E" />
        <rect x="32" y="36" width="64" height="56" rx="8" stroke="#FF9900" strokeWidth="8" />
        <path d="M48 54H80M48 68H80M48 82H80" stroke="#FF9900" strokeWidth="5" strokeLinecap="round" />
        <circle cx="64" cy="24" r="8" fill="#FF9900" />
      </svg>
    );
  }

  // HTML / HTML5: Official Orange 5 Shield
  if (normalized.includes('html')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="HTML5"
      >
        <path d="M19.1 114.4L8.1 0H119.9L108.9 114.4L64 128L19.1 114.4Z" fill="#E44D26" />
        <path d="M64 117.8L99.7 107.9L108.8 9.9H64V117.8Z" fill="#F16529" />
        <path d="M64 54.1H46.4L45.2 40.5H64V27.3H30.8L34.4 67.3H64V54.1ZM64 91.5L49.7 87.6L48.8 77.2H35.5L37.3 97.4L64 104.7V91.5Z" fill="#EBEBEB" />
        <path d="M63.9 54.1H81.5L79.8 73.1L63.9 77.4V90.6L88 84L91.3 47.3L92.2 37.1L93.1 27.3H63.9V40.5H82.7L63.9 40.5V54.1Z" fill="#FFFFFF" />
      </svg>
    );
  }

  // CSS / CSS3: Official Blue 3 Shield
  if (normalized.includes('css')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="CSS3"
      >
        <path d="M19.1 114.4L8.1 0H119.9L108.9 114.4L64 128L19.1 114.4Z" fill="#1572B6" />
        <path d="M64 117.8L99.7 107.9L108.8 9.9H64V117.8Z" fill="#33A9DC" />
        <path d="M64 54.1H46.4L45.2 40.5H64V27.3H30.8L34.4 67.3H64V54.1ZM64 91.5L49.7 87.6L48.8 77.2H35.5L37.3 97.4L64 104.7V91.5Z" fill="#EBEBEB" />
        <path d="M63.9 54.1H81.5L79.8 73.1L63.9 77.4V90.6L88 84L91.3 47.3H63.9V54.1ZM63.9 27.3V40.5H92.2L93.1 27.3H63.9Z" fill="#FFFFFF" />
      </svg>
    );
  }

  // PostgreSQL: Official Slonik elephant head
  if (normalized.includes('postgres') || normalized.includes('postgresql')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="PostgreSQL"
      >
        <path
          d="M64.7 12C37 12 25.1 26.6 25.1 48.7C25.1 63.8 30.6 77.6 39.7 85.9C36.6 92.4 32.1 98.7 26.2 104.5C25.2 105.5 25.6 107.2 27 107.6C37.3 110.4 48.3 107.5 56.4 100.8C59 101.4 61.8 101.8 64.7 101.8C92.4 101.8 104.3 87.2 104.3 65.1C104.3 43 92.4 12 64.7 12Z"
          fill="#336791"
        />
        <path
          d="M62.8 28.5C53.7 28.5 46.5 35.7 46.5 44.8C46.5 53.9 53.7 61.1 62.8 61.1C71.9 61.1 79.1 53.9 79.1 44.8C79.1 35.7 71.9 28.5 62.8 28.5Z"
          fill="#FFFFFF"
        />
        <circle cx="58" cy="43" r="4" fill="#336791" />
        <path
          d="M74 65C68 76 56 82 48 83C45 83.4 43 85.8 43 88.8C43 92.2 46.2 94.8 49.5 94.2C61 92.2 74 84 81 72C83 68.5 80.5 64 76.5 64C75.6 64 74.7 64.4 74 65Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // MySQL: Official Dolphin & Wave
  if (normalized.includes('mysql')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="MySQL"
      >
        <path
          d="M24 85C42 85 54 62 68 46C75 38 85 32 96 34C108 36 114 48 108 59C102 70 88 78 78 76C72 75 67 71 63 67C55 59 47 62 40 70C34 77 28 83 24 85Z"
          fill="#00758F"
        />
        <path
          d="M98 33C104 26 114 26 119 32C122 36 120 42 116 46C108 54 94 56 88 50C84 46 88 38 98 33Z"
          fill="#F29111"
        />
        <circle cx="103" cy="38" r="2.5" fill="#FFFFFF" />
      </svg>
    );
  }

  // SQL / Schema / Database
  if (
    normalized.includes('sql') ||
    normalized.includes('database') ||
    normalized.includes('schema') ||
    normalized.includes('query')
  ) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`shrink-0 text-sky-500 dark:text-sky-400 ${className}`}
        aria-label="Database"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    );
  }

  // Docker: Official Cyan/Blue Whale with Containers
  if (normalized.includes('docker')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Docker"
      >
        {/* Containers on top */}
        <rect x="36" y="44" width="12" height="12" rx="1.5" fill="#2496ED" />
        <rect x="52" y="44" width="12" height="12" rx="1.5" fill="#2496ED" />
        <rect x="68" y="44" width="12" height="12" rx="1.5" fill="#2496ED" />
        <rect x="52" y="28" width="12" height="12" rx="1.5" fill="#2496ED" />
        <rect x="68" y="28" width="12" height="12" rx="1.5" fill="#2496ED" />
        <rect x="84" y="44" width="12" height="12" rx="1.5" fill="#2496ED" />
        <rect x="20" y="44" width="12" height="12" rx="1.5" fill="#2496ED" />
        <rect x="36" y="28" width="12" height="12" rx="1.5" fill="#2496ED" />
        <rect x="68" y="12" width="12" height="12" rx="1.5" fill="#2496ED" />
        {/* Whale Body */}
        <path
          d="M123.4 56.8C119.5 55.4 114.2 55.8 110.2 58.1C108.6 54.7 105.2 52.4 101.4 52.4H98V62H14C9.5 62 5.5 64.5 3.3 68.3C0.8 72.8 1 78.4 3.9 83.3C13.2 99.4 34 109 56.4 109C91.6 109 118 90.6 122.2 68.7C125.8 68.2 127.8 63.6 127.8 63.6C127.8 63.6 125.8 61.4 123.4 56.8Z"
          fill="#2496ED"
        />
        <circle cx="28" cy="74" r="2.5" fill="#FFFFFF" />
      </svg>
    );
  }

  // AWS Lambda: Official Orange Lambda λ
  if (normalized.includes('lambda')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="AWS Lambda"
      >
        <rect width="128" height="128" rx="24" fill="#FF9900" fillOpacity="0.15" />
        <path
          d="M40 98L60 30H72L52 98H40Z"
          fill="#FF9900"
        />
        <path
          d="M54 75L76 98H90L66 70L54 75Z"
          fill="#FF9900"
        />
        <circle cx="64" cy="24" r="5" fill="#FF9900" />
      </svg>
    );
  }

  // Amazon SQS: AWS Message Queue
  if (normalized.includes('sqs')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Amazon SQS"
      >
        <rect width="128" height="128" rx="24" fill="#FF4F8B" fillOpacity="0.12" />
        <rect x="24" y="38" width="80" height="20" rx="4" fill="#E7157B" />
        <rect x="24" y="66" width="80" height="20" rx="4" fill="#E7157B" fillOpacity="0.75" />
        <path d="M40 96L52 108L64 96" stroke="#E7157B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M88 30L76 18L64 30" stroke="#E7157B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Amazon S3: AWS Simple Storage Service (Bucket)
  if (normalized.includes('s3')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Amazon S3"
      >
        <rect width="128" height="128" rx="24" fill="#3F8624" fillOpacity="0.12" />
        <path
          d="M32 38L64 24L96 38V48L64 62L32 48V38Z"
          fill="#56A036"
        />
        <path
          d="M32 54L64 68L96 54V64L64 78L32 64V54Z"
          fill="#3F8624"
        />
        <path
          d="M32 70L64 84L96 70V80L64 94L32 80V70Z"
          fill="#2A5C1B"
        />
      </svg>
    );
  }

  // Amazon EC2: AWS Compute Cloud
  if (normalized.includes('ec2')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Amazon EC2"
      >
        <rect width="128" height="128" rx="24" fill="#FF9900" fillOpacity="0.12" />
        <rect x="30" y="30" width="68" height="68" rx="8" stroke="#FF9900" strokeWidth="7" />
        <path d="M48 64H80M64 48V80" stroke="#FF9900" strokeWidth="7" strokeLinecap="round" />
        <circle cx="64" cy="64" r="5" fill="#FF9900" />
      </svg>
    );
  }

  // Amazon ECR: Elastic Container Registry
  if (normalized.includes('ecr')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Amazon ECR"
      >
        <rect width="128" height="128" rx="24" fill="#FF9900" fillOpacity="0.12" />
        <rect x="32" y="32" width="64" height="64" rx="8" fill="#FF9900" fillOpacity="0.8" />
        <rect x="44" y="44" width="16" height="16" rx="2" fill="#FFFFFF" />
        <rect x="68" y="44" width="16" height="16" rx="2" fill="#FFFFFF" />
        <rect x="44" y="68" width="16" height="16" rx="2" fill="#FFFFFF" />
        <rect x="68" y="68" width="16" height="16" rx="2" fill="#FFFFFF" />
      </svg>
    );
  }

  // AWS CLI / AWS: Official AWS Orange Smile / Terminal
  if (normalized.includes('aws')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="AWS CLI"
      >
        <rect width="128" height="128" rx="24" fill="#232F3E" />
        {/* Terminal prompt symbol */}
        <path d="M28 42L44 54L28 66" stroke="#FF9900" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 66H74" stroke="#FF9900" strokeWidth="7" strokeLinecap="round" />
        {/* AWS smile curved arrow */}
        <path
          d="M32 86C52 100 84 100 96 86"
          stroke="#FF9900"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M96 82L102 88L93 92" fill="#FF9900" />
      </svg>
    );
  }

  // Azure / Azure Pipelines: Microsoft Azure Blue Diamond/Rocket
  if (normalized.includes('azure')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Azure Pipelines"
      >
        <path
          d="M20 92L52 24L80 72L108 24L86 104H44L20 92Z"
          fill="#0089D6"
        />
        <path
          d="M52 24L74 68L44 104H20L52 24Z"
          fill="#0072C6"
        />
        <path
          d="M80 72L108 24L86 104H64L80 72Z"
          fill="#1E90FF"
        />
      </svg>
    );
  }

  // Postman: Official Orange Astronaut / Space Flight Logo
  if (normalized.includes('postman')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Postman"
      >
        <circle cx="64" cy="64" r="60" fill="#FF6C37" />
        <path
          d="M36 78C36 78 48 44 76 36C104 28 92 68 84 76C76 84 56 82 56 82L44 94L42 82L36 78Z"
          fill="#FFFFFF"
        />
        <circle cx="68" cy="54" r="6" fill="#FF6C37" />
        <path d="M68 54L92 38" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  // GitHub: Official Octocat mark
  if (normalized.includes('github')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 text-slate-800 dark:text-slate-100 ${className}`}
        aria-label="GitHub"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M64 5.333C28.653 5.333 0 34 0 69.333c0 28.267 18.347 52.267 43.84 60.8 3.2 0.533 4.48-1.333 4.48-3.093 0-1.6-.053-6.827-.107-12.373-17.813 3.84-21.547-7.68-21.547-7.68-2.933-7.467-7.147-9.493-7.147-9.493-5.813-3.947 0.427-3.84 0.427-3.84 6.4 0.427 9.813 6.613 9.813 6.613 5.653 9.813 14.933 6.933 18.56 5.333 0.587-4.16 2.24-6.933 4.053-8.533-14.187-1.6-29.12-7.147-29.12-31.68 0-7.04 2.507-12.8 6.613-17.28-0.693-1.6-2.88-8.213 0.64-17.067 0 0 5.44-1.707 17.707 6.613 5.12-1.44 10.667-2.133 16.107-2.133 5.44 0 10.987 0.693 16.107 2.133 12.267-8.32 17.707-6.613 17.707-6.613 3.52 8.853 1.333 15.467 0.64 17.067 4.107 4.48 6.613 10.24 6.613 17.28 0 24.64-14.933 30.08-29.227 31.68 2.347 2.027 4.373 5.867 4.373 11.84 0 8.533-.053 15.467-.053 17.547 0 1.707 1.173 3.68 4.48 3.04C109.653 121.6 128 97.6 128 69.333 128 34 99.307 5.333 64 5.333z"
        />
      </svg>
    );
  }

  // PyPI: Python Package Index official 3D Cube
  if (normalized.includes('pypi')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="PyPI"
      >
        <path d="M64 16L104 39V87L64 110L24 87V39L64 16Z" fill="#3775A9" />
        <path d="M64 16L104 39L64 62L24 39L64 16Z" fill="#4B8BBE" />
        <path d="M64 62L104 39V87L64 110V62Z" fill="#306998" />
        <path d="M52 46H76V70H52V46Z" fill="#FFD43B" />
      </svg>
    );
  }

  // LiveKit: WebRTC Real-Time Media
  if (normalized.includes('livekit')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="LiveKit"
      >
        <rect width="128" height="128" rx="28" fill="#5546FF" />
        <path
          d="M34 64C34 50 48 36 64 36C80 36 94 50 94 64C94 78 80 92 64 92"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="64" cy="64" r="10" fill="#00FFC2" />
      </svg>
    );
  }

  // OpenRouter: AI Model Routing Gateway
  if (normalized.includes('openrouter')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="OpenRouter"
      >
        <rect width="128" height="128" rx="24" fill="#6366F1" />
        <circle cx="64" cy="38" r="14" fill="#FFFFFF" />
        <circle cx="38" cy="86" r="14" fill="#FFFFFF" />
        <circle cx="90" cy="86" r="14" fill="#FFFFFF" />
        <path d="M64 38L38 86M64 38L90 86M38 86H90" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <circle cx="64" cy="64" r="6" fill="#A5B4FC" />
      </svg>
    );
  }

  // MCP: Model Context Protocol
  if (normalized.includes('mcp') || normalized.includes('model context protocol')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Model Context Protocol"
      >
        <rect width="128" height="128" rx="24" fill="#10B981" fillOpacity="0.15" />
        <rect x="28" y="28" width="72" height="72" rx="16" stroke="#10B981" strokeWidth="8" />
        <circle cx="48" cy="48" r="8" fill="#10B981" />
        <circle cx="80" cy="48" r="8" fill="#10B981" />
        <circle cx="64" cy="80" r="10" fill="#10B981" />
        <path d="M48 48L64 80L80 48" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }

  // AI Agents: Autonomous Agent Core
  if (normalized.includes('ai agent') || normalized.includes('agents')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="AI Agents"
      >
        <rect width="128" height="128" rx="24" fill="#8B5CF6" fillOpacity="0.15" />
        <circle cx="64" cy="64" r="32" stroke="#8B5CF6" strokeWidth="8" strokeDasharray="6 6" />
        <circle cx="64" cy="64" r="18" fill="#8B5CF6" />
        <circle cx="64" cy="20" r="8" fill="#A78BFA" />
        <circle cx="108" cy="64" r="8" fill="#A78BFA" />
        <circle cx="64" cy="108" r="8" fill="#A78BFA" />
        <circle cx="20" cy="64" r="8" fill="#A78BFA" />
        <path d="M64 28V46M100 64H82M64 100V82M28 64H46" stroke="#8B5CF6" strokeWidth="6" />
      </svg>
    );
  }

  // Open Source LLMs: Large Language Model Weights
  if (normalized.includes('llm') || normalized.includes('open source llm')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Open Source LLMs"
      >
        <rect width="128" height="128" rx="24" fill="#EC4899" fillOpacity="0.15" />
        <path
          d="M36 40C36 32 44 26 54 28L88 36C96 38 102 46 102 56V88C102 96 94 102 84 100L50 92C42 90 36 82 36 72V40Z"
          stroke="#EC4899"
          strokeWidth="8"
        />
        <circle cx="58" cy="54" r="6" fill="#F472B6" />
        <circle cx="80" cy="60" r="6" fill="#F472B6" />
        <circle cx="68" cy="78" r="6" fill="#F472B6" />
        <path d="M58 54L80 60L68 78L58 54Z" stroke="#EC4899" strokeWidth="4" />
      </svg>
    );
  }

  // Prompt Tuning: Precision Prompt Parameter Sliders
  if (normalized.includes('prompt')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Prompt Tuning"
      >
        <rect width="128" height="128" rx="24" fill="#06B6D4" fillOpacity="0.15" />
        {/* Sliders */}
        <path d="M32 40H96M32 64H96M32 88H96" stroke="#06B6D4" strokeWidth="8" strokeLinecap="round" />
        <circle cx="52" cy="40" r="10" fill="#0891B2" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="76" cy="64" r="10" fill="#0891B2" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="44" cy="88" r="10" fill="#0891B2" stroke="#FFFFFF" strokeWidth="4" />
      </svg>
    );
  }

  // Machine Learning / Deep Learning: Neural Tensor Network
  if (normalized.includes('learning') || normalized.includes('machine') || normalized.includes('deep')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Machine Learning"
      >
        <rect width="128" height="128" rx="24" fill="#3B82F6" fillOpacity="0.15" />
        {/* Layer 1 */}
        <circle cx="34" cy="44" r="8" fill="#3B82F6" />
        <circle cx="34" cy="84" r="8" fill="#3B82F6" />
        {/* Layer 2 */}
        <circle cx="64" cy="32" r="8" fill="#60A5FA" />
        <circle cx="64" cy="64" r="8" fill="#60A5FA" />
        <circle cx="64" cy="96" r="8" fill="#60A5FA" />
        {/* Layer 3 */}
        <circle cx="94" cy="48" r="8" fill="#2563EB" />
        <circle cx="94" cy="80" r="8" fill="#2563EB" />
        {/* Connections */}
        <path d="M34 44L64 32M34 44L64 64M34 84L64 64M34 84L64 96" stroke="#93C5FD" strokeWidth="3" />
        <path d="M64 32L94 48M64 64L94 48M64 64L94 80M64 96L94 80" stroke="#93C5FD" strokeWidth="3" />
      </svg>
    );
  }

  // REST API: HTTP Client-Server Transfer
  if (normalized.includes('api') || normalized.includes('rest')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="REST API"
      >
        <rect width="128" height="128" rx="24" fill="#10B981" fillOpacity="0.15" />
        <path d="M36 44L20 64L36 84" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M92 44L108 64L92 84" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 88L78 40" stroke="#059669" strokeWidth="10" strokeLinecap="round" />
      </svg>
    );
  }

  // Playwright / Patchright: Theater Masks Browser Automation Icon
  if (normalized.includes('playwright') || normalized.includes('patchright')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Playwright"
      >
        <rect width="128" height="128" rx="26" fill="#2EAD33" fillOpacity="0.16" />
        {/* Left green mask */}
        <path
          d="M22 44C22 38 30 34 42 36C54 38 62 44 62 50C62 72 48 92 34 90C20 88 22 66 22 44Z"
          fill="#2EAD33"
        />
        <circle cx="35" cy="54" r="4" fill="#FFFFFF" />
        <circle cx="50" cy="56" r="4" fill="#FFFFFF" />
        <path d="M34 68C38 74 46 74 50 69" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        {/* Right crimson mask */}
        <path
          d="M54 36C54 28 70 24 88 26C106 28 110 38 110 48C110 78 94 102 76 100C58 98 54 66 54 36Z"
          fill="#E2574C"
        />
        <circle cx="72" cy="52" r="5" fill="#FFFFFF" />
        <circle cx="94" cy="54" r="5" fill="#FFFFFF" />
        <path d="M70 72C76 80 88 80 94 73" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  // asyncio: Concurrent Async Event Loop Icon
  if (normalized.includes('asyncio') || normalized.includes('async')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="asyncio"
      >
        <rect width="128" height="128" rx="26" fill="#0EA5E9" fillOpacity="0.15" />
        <path
          d="M36 46C44 30 66 24 84 34C96 41 102 54 100 68"
          stroke="#0EA5E9"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M90 60L100 72L110 58" stroke="#0EA5E9" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M92 82C84 98 62 104 44 94C32 87 26 74 28 60"
          stroke="#10B981"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M38 68L28 56L18 70" stroke="#10B981" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="64" cy="64" r="10" fill="#38BDF8" />
      </svg>
    );
  }

  // Generic fallback code icon
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 text-emerald-500 ${className}`}
      aria-label={name}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
};
