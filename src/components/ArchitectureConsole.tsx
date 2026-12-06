import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Play,
  RotateCw,
  Copy,
  Check,
  CheckCircle2,
  Server,
  Cpu,
  Layers,
  Sparkles,
  Bot,
  Github,
  Globe
} from 'lucide-react';

interface ArchitectureConsoleProps {
  onOpenChat?: () => void;
}

type TabType = 'rag' | 'serverless' | 'crawler' | 'mcp';

interface TabConfig {
  id: TabType;
  title: string;
  badge: string;
  icon: React.ReactNode;
  filename: string;
  code: string;
  language: string;
  simulationSteps: string[];
  metrics: {
    latency: string;
    throughput: string;
    runtime: string;
  };
}

const TABS: TabConfig[] = [
  {
    id: 'rag',
    title: 'Multi-Agent RAG',
    badge: 'LangGraph + FastAPI',
    icon: <Cpu className="w-3.5 h-3.5 text-emerald-500" />,
    filename: 'langgraph_rag_pipeline.py',
    language: 'python',
    code: `from langgraph.graph import StateGraph, END
from fastapi.responses import StreamingResponse

# Multi-Agent RAG with LangGraph & Supervisor Routing
async def supervisor_agent(state: AgentState) -> dict:
    intent = await classify_intent(state["query"])
    return {"next_node": intent.route, "trace_id": "lf_9182"}

builder = StateGraph(AgentState)
builder.add_node("supervisor", supervisor_agent)
builder.add_node("retriever", pgvector_search_node)
builder.add_node("generator", streaming_generator_node)
builder.add_edge("supervisor", "retriever")
builder.add_edge("retriever", "generator")
app_graph = builder.compile()`,
    simulationSteps: [
      'Query received: "Analyze quarterly earnings document"',
      'LangGraph Supervisor classified intent -> RetrievalNode',
      'PGVector search executed across 15,000 embeddings (8ms)',
      'Context assembled · OpenRouter LangChain streaming started',
      'FastAPI SSE Stream active · Tokens delivered with zero cold-start'
    ],
    metrics: {
      latency: '42ms',
      throughput: '1.2k req/s',
      runtime: 'FastAPI + SSE'
    }
  },
  {
    id: 'serverless',
    title: 'AWS Serverless',
    badge: 'Lambda + SQS',
    icon: <Server className="w-3.5 h-3.5 text-teal-500" />,
    filename: 'aws_lambda_sqs_pipeline.py',
    language: 'python',
    code: `import boto3, json, asyncio
from s3_stream import parse_document_chunks

# Event-driven asynchronous document processing worker
def lambda_handler(event, context):
    for record in event["Records"]:
        payload = json.loads(record["body"])
        doc_key = payload["s3_object_key"]
        
        # Stream chunks from S3 and write metadata to PostgreSQL
        chunks = parse_document_chunks("doc-vault", doc_key)
        persist_embeddings(payload["doc_id"], chunks)
        
    return {"status": "SUCCESS", "processed": len(event["Records"])}`,
    simulationSteps: [
      'S3 Bucket event: Document uploaded ("financial_report.pdf")',
      'Amazon SQS queue enqueued event with deduplication ID',
      'AWS Lambda concurrency scaled worker instance (Zero cold-start)',
      'Streaming parser extracted 48 chunks · Embedded via model',
      'PostgreSQL batch insert committed · SQS message deleted'
    ],
    metrics: {
      latency: '88ms',
      throughput: '50k docs/hr',
      runtime: 'AWS Serverless'
    }
  },
  {
    id: 'crawler',
    title: 'Async Crawler',
    badge: 'Patchright + asyncio',
    icon: <Globe className="w-3.5 h-3.5 text-sky-500" />,
    filename: 'distributed_pharma_crawler.py',
    language: 'python',
    code: `import asyncio, asyncpg
from patchright.async_api import async_playwright

# Distributed work queue using PostgreSQL SKIP LOCKED
CLAIM_SQL = """
  SELECT id, url FROM crawl_queue WHERE status = 'pending'
  ORDER BY priority DESC FOR UPDATE SKIP LOCKED LIMIT $1
"""

async def worker_node(pool, sem: asyncio.Semaphore):
    async with sem, pool.acquire() as conn:
        jobs = await conn.fetch(CLAIM_SQL, 8)
        for job in jobs:
            data = await extract_1mg_medicine(job["url"])
            await upsert_normalized_17_tables(conn, data)`,
    simulationSteps: [
      'PostgreSQL claimed 8 jobs via FOR UPDATE SKIP LOCKED (Zero duplicate fetches)',
      'Patchright headless Chrome launched bounded async tabs over rotating proxies',
      'Extracted medicine, salt composition, drug interactions & MRP pricing',
      'Retry handler validated payload integrity and updated job status',
      'Upserted UUID records across normalized 17-table PostgreSQL schema'
    ],
    metrics: {
      latency: 'Zero Dups',
      throughput: '17 Tables',
      runtime: 'asyncio + PG'
    }
  },
  {
    id: 'mcp',
    title: 'MCP Protocol',
    badge: 'Model Context Protocol',
    icon: <Layers className="w-3.5 h-3.5 text-cyan-500" />,
    filename: 'mcp_protocol_server.py',
    language: 'python',
    code: `from mcp.server.fastmcp import FastMCP
import asyncpg

mcp = FastMCP("Prashant-PostgreSQL-MCP")

@mcp.tool()
async def query_knowledge_vault(sql_filter: str) -> list[dict]:
    """Exposes PostgreSQL schemas to AI Agents via MCP JSON-RPC."""
    async with db_pool.acquire() as conn:
        records = await conn.fetch(
            "SELECT id, title, metadata FROM knowledge_vault WHERE tag = $1",
            sql_filter
        )
        return [dict(r) for r in records]`,
    simulationSteps: [
      'MCP Client initialized connection over stdio JSON-RPC',
      'Client discovered tool: query_knowledge_vault',
      'Agent invoked tool call with param: "tag=system_architecture"',
      'PostgreSQL query executed in async connection pool (3ms)',
      'JSON-RPC response serialized and returned to LLM Host'
    ],
    metrics: {
      latency: '14ms',
      throughput: 'Realtime RPC',
      runtime: 'FastMCP Python'
    }
  }
];

export const ArchitectureConsole: React.FC<ArchitectureConsoleProps> = ({ onOpenChat }) => {
  const [activeTab, setActiveTab] = useState<TabType>('rag');
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [copied, setCopied] = useState(false);

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  const handleRunSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStep(0);

    currentTab.simulationSteps.forEach((_, idx) => {
      setTimeout(() => {
        setActiveStep(idx);
        if (idx === currentTab.simulationSteps.length - 1) {
          setTimeout(() => setIsSimulating(false), 900);
        }
      }, (idx + 1) * 450);
    });
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="w-full max-w-2xl lg:max-w-xl mx-auto">
      <div className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-950/5 dark:shadow-black/50 overflow-hidden transition-all duration-300 hover:border-emerald-500/40 hover:shadow-2xl hover:shadow-emerald-500/10">
          {/* Subtle top brand glow edge */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500" />

          {/* Console Window Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200/80 dark:border-slate-800/80">
            {/* macOS-style Window Buttons */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400/90 dark:bg-red-500/80 inline-block shadow-2xs" />
              <span className="w-3 h-3 rounded-full bg-amber-400/90 dark:bg-amber-500/80 inline-block shadow-2xs" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/90 dark:bg-emerald-500/80 inline-block shadow-2xs" />
              <span className="ml-2 text-xs font-mono font-medium text-slate-500 dark:text-slate-400 hidden sm:inline flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-emerald-500" />
                <span>{currentTab.filename}</span>
              </span>
            </div>

            {/* Live Status indicator & Open Source GitHub link */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-medium bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="hidden xs:inline">Live Architecture</span>
              </span>

              <a
                href="https://github.com/Prashantchouhan09"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors active:scale-95 touch-manipulation"
                title="View Open Source Projects on GitHub"
              >
                <Github className="w-3 h-3" />
                <span>Open Source</span>
              </a>

              {/* Copy snippet button with 44px touch area */}
              <button
                type="button"
                onClick={handleCopyCode}
                className="p-2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer active:scale-95 touch-manipulation"
                title="Copy snippet"
                aria-label="Copy code snippet"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Architecture Tabs Navigation */}
          <div className="flex items-center gap-1.5 p-2 bg-slate-100/60 dark:bg-slate-950/40 border-b border-slate-200/60 dark:border-slate-800/60 overflow-x-auto no-scrollbar touch-pan-x">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsSimulating(false);
                    setActiveStep(-1);
                  }}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-xl text-xs font-mono font-medium transition-colors whitespace-nowrap cursor-pointer shrink-0 active:scale-95 touch-manipulation ${
                    isActive
                      ? 'text-slate-900 dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="consoleActiveTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white dark:bg-slate-800 shadow-xs border border-slate-200 dark:border-slate-700"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.icon}
                    <span>{tab.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Code Viewer & Syntax Presentation */}
          <div className="relative p-4 font-mono text-[11px] sm:text-xs leading-relaxed bg-slate-950 text-slate-200 overflow-x-auto min-h-[175px]">
            <AnimatePresence mode="wait">
              <motion.pre
                key={currentTab.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="selection:bg-emerald-500/30"
              >
                <code>
                  {currentTab.code.split('\n').map((line, i) => {
                    const isComment = line.trim().startsWith('#');
                    const isDef = line.includes('def ') || line.includes('async def ');
                    const isDecorator = line.trim().startsWith('@');
                    const isImport = line.trim().startsWith('from ') || line.trim().startsWith('import ');

                    return (
                      <div key={i} className="table-row">
                        <span className="table-cell pr-3 select-none text-slate-600 text-[10px] text-right">
                          {i + 1}
                        </span>
                        <span
                          className={`table-cell whitespace-pre ${
                            isComment
                              ? 'text-slate-500 italic'
                              : isDecorator
                              ? 'text-amber-400 font-medium'
                              : isDef
                              ? 'text-cyan-400 font-semibold'
                              : isImport
                              ? 'text-teal-400'
                              : 'text-slate-200'
                          }`}
                        >
                          {line}
                        </span>
                      </div>
                    );
                  })}
                </code>
              </motion.pre>
            </AnimatePresence>

            {/* Subtle background glow */}
            <div className="absolute top-2 right-2 w-28 h-28 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Interactive Simulation Console Section */}
          <div className="p-3.5 bg-slate-50/80 dark:bg-slate-900/80 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                <span>Execution Trace &amp; Flow</span>
              </span>

              {/* Simulation Trigger Button */}
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={isSimulating}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-sm transition-all active:scale-95 disabled:opacity-75 cursor-pointer"
              >
                {isSimulating ? (
                  <>
                    <RotateCw className="w-3 h-3 animate-spin" />
                    <span>Running Trace...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Simulate Flow ⚡</span>
                  </>
                )}
              </button>
            </div>

            {/* Step Trace Logs */}
            <div className="space-y-1.5 min-h-[82px] text-[11px] font-mono bg-white dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200/70 dark:border-slate-800/70">
              <AnimatePresence mode="wait">
                {activeStep === -1 ? (
                  <p className="text-slate-500 dark:text-slate-500 flex items-center gap-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Click "Simulate Flow ⚡" to inspect live packet processing.</span>
                  </p>
                ) : (
                  <div className="space-y-1">
                    {currentTab.simulationSteps.slice(0, activeStep + 1).map((step, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-start gap-2 text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{step}</span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Performance Metric Counters */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-800/60 text-center">
              <div className="p-1.5 rounded-lg bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Response</p>
                <p className="text-xs font-bold font-mono text-emerald-700 dark:text-emerald-300">
                  {currentTab.metrics.latency}
                </p>
              </div>

              <div className="p-1.5 rounded-lg bg-teal-500/5 dark:bg-teal-500/10 border border-teal-500/20">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Capacity</p>
                <p className="text-xs font-bold font-mono text-teal-700 dark:text-teal-300">
                  {currentTab.metrics.throughput}
                </p>
              </div>

              <div className="p-1.5 rounded-lg bg-cyan-500/5 dark:bg-cyan-500/10 border border-cyan-500/20">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Runtime</p>
                <p className="text-xs font-bold font-mono text-cyan-700 dark:text-cyan-300">
                  {currentTab.metrics.runtime}
                </p>
              </div>
            </div>

            {/* Direct action to AI Chatbot */}
            {onOpenChat && (
              <div className="mt-3 pt-2 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                  Trained on Prashant's real architecture
                </span>
                <button
                  type="button"
                  onClick={onOpenChat}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 transition-colors cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Ask AI Assistant ✨</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
};
