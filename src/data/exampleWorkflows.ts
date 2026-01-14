import { blockDefinitions } from './blockDefinitions'

// Helper to get block definition
const getBlock = (id: string) => blockDefinitions.find((b) => b.id === id)!

export interface ExampleWorkflow {
  id: string
  name: string
  description: string
  icon: string
  nodes: any[]
  edges: any[]
}

export const exampleWorkflows: ExampleWorkflow[] = [
  {
    id: 'landing-page',
    name: 'Build a Landing Page',
    description: 'Create a modern landing page using AI tools and deploy to Cloudflare Pages',
    icon: '🚀',
    nodes: [
      {
        id: '1',
        type: 'custom',
        position: { x: 250, y: 50 },
        data: {
          label: 'Build Feature',
          blockDef: getBlock('prompt-build-feature'),
        },
      },
      {
        id: '2',
        type: 'custom',
        position: { x: 250, y: 180 },
        data: {
          label: 'Claude Code',
          blockDef: getBlock('tool-claude-code'),
        },
      },
      {
        id: '3',
        type: 'custom',
        position: { x: 250, y: 310 },
        data: {
          label: 'Claude Opus 4.5',
          blockDef: getBlock('model-claude-opus'),
        },
      },
      {
        id: '4',
        type: 'custom',
        position: { x: 100, y: 440 },
        data: {
          label: 'React',
          blockDef: getBlock('framework-react'),
        },
      },
      {
        id: '5',
        type: 'custom',
        position: { x: 400, y: 440 },
        data: {
          label: 'Wrangler',
          blockDef: getBlock('cli-wrangler'),
        },
      },
      {
        id: '6',
        type: 'custom',
        position: { x: 250, y: 570 },
        data: {
          label: 'Cloudflare Pages',
          blockDef: getBlock('platform-cloudflare-pages'),
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true },
      { id: 'e2-3', source: '2', target: '3', animated: true },
      { id: 'e3-4', source: '3', target: '4' },
      { id: 'e3-5', source: '3', target: '5' },
      { id: 'e4-6', source: '4', target: '6' },
      { id: 'e5-6', source: '5', target: '6' },
    ],
  },
  {
    id: 'chat-app',
    name: 'Create a Chat App',
    description: 'Build a real-time chat application with Next.js and deploy',
    icon: '💬',
    nodes: [
      {
        id: '1',
        type: 'custom',
        position: { x: 250, y: 50 },
        data: {
          label: 'Create PRD',
          blockDef: getBlock('prompt-create-prd'),
        },
      },
      {
        id: '2',
        type: 'custom',
        position: { x: 250, y: 180 },
        data: {
          label: 'Cursor',
          blockDef: getBlock('tool-cursor'),
        },
      },
      {
        id: '3',
        type: 'custom',
        position: { x: 100, y: 310 },
        data: {
          label: 'Claude Opus 4.5',
          blockDef: getBlock('model-claude-opus'),
        },
      },
      {
        id: '4',
        type: 'custom',
        position: { x: 400, y: 310 },
        data: {
          label: 'GPT-5.2 Thinking',
          blockDef: getBlock('model-gpt-5'),
        },
      },
      {
        id: '5',
        type: 'custom',
        position: { x: 250, y: 440 },
        data: {
          label: 'Next.js',
          blockDef: getBlock('framework-nextjs'),
        },
      },
      {
        id: '6',
        type: 'custom',
        position: { x: 250, y: 570 },
        data: {
          label: 'Vercel CLI',
          blockDef: getBlock('cli-vercel'),
        },
      },
      {
        id: '7',
        type: 'custom',
        position: { x: 250, y: 700 },
        data: {
          label: 'Vercel',
          blockDef: getBlock('platform-vercel'),
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true },
      { id: 'e2-3', source: '2', target: '3', animated: true },
      { id: 'e2-4', source: '2', target: '4', animated: true },
      { id: 'e3-5', source: '3', target: '5' },
      { id: 'e4-5', source: '4', target: '5' },
      { id: 'e5-6', source: '5', target: '6' },
      { id: 'e6-7', source: '6', target: '7' },
    ],
  },
  {
    id: 'bug-fix-workflow',
    name: 'Debug and Fix',
    description: 'Identify and fix bugs using AI assistance',
    icon: '🐛',
    nodes: [
      {
        id: '1',
        type: 'custom',
        position: { x: 250, y: 50 },
        data: {
          label: 'Fix Bug',
          blockDef: getBlock('prompt-fix-bug'),
        },
      },
      {
        id: '2',
        type: 'custom',
        position: { x: 250, y: 180 },
        data: {
          label: 'Claude Code',
          blockDef: getBlock('tool-claude-code'),
        },
      },
      {
        id: '3',
        type: 'custom',
        position: { x: 250, y: 310 },
        data: {
          label: 'Claude Opus 4.5',
          blockDef: getBlock('model-claude-opus'),
        },
      },
      {
        id: '4',
        type: 'custom',
        position: { x: 250, y: 440 },
        data: {
          label: 'GitHub CLI',
          blockDef: getBlock('cli-gh'),
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true },
      { id: 'e2-3', source: '2', target: '3', animated: true },
      { id: 'e3-4', source: '3', target: '4' },
    ],
  },
]
