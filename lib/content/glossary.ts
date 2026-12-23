import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { Glossary } from './schemas';

const FILE = path.resolve(process.cwd(), 'content/glossary.json');

export async function loadGlossary() {
  const raw = JSON.parse(await readFile(FILE, 'utf-8'));
  return Glossary.parse(raw);
}

/** Glossary terms that also have a full guide: term_en → guide slug. */
export const GLOSSARY_GUIDES: Record<string, string> = {
  LLM: 'llm',
  token: 'token',
  prompt: 'prompt',
  agent: 'ai-agent',
  API: 'api',
  MCP: 'mcp',
  RAG: 'rag',
  skill: 'claude-skill',
  hallucination: 'hallucination',
};
