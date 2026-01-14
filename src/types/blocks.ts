// Abstraction Layers in Vibe Coding
export enum AbstractionLayer {
  PROMPT = 'prompt',
  AI_TOOL = 'ai_tool',
  MODEL = 'model',
  FRAMEWORK = 'framework',
  CLI_TOOL = 'cli_tool',
  PLATFORM = 'platform',
  AGENT_FRAMEWORK = 'agent_framework',
}

export enum BlockCategory {
  PROMPTS = 'Prompts',
  AI_TOOLS = 'AI Tools',
  MODELS = 'Models',
  FRAMEWORKS = 'Frameworks',
  CLI_TOOLS = 'CLI Tools',
  PLATFORMS = 'Platforms',
  AGENT_FRAMEWORKS = 'Agent Frameworks',
}

export interface BlockDefinition {
  id: string
  type: AbstractionLayer
  category: BlockCategory
  name: string
  description: string
  color: string
  icon: string
  learnMore?: string
  abstractionLevel: number // Higher number = higher abstraction
  dependencies?: string[] // IDs of blocks this depends on
  examples?: string[]
}

// Block instances in the workflow
export interface BlockNode {
  id: string
  type: string
  position: { x: number; y: number }
  data: {
    label: string
    blockDef: BlockDefinition
  }
}

export interface BlockEdge {
  id: string
  source: string
  target: string
  animated?: boolean
}
