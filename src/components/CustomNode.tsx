import { Handle, Position } from 'reactflow'
import { BlockDefinition } from '../types/blocks'

interface CustomNodeProps {
  data: {
    label: string
    blockDef: BlockDefinition
  }
}

function CustomNode({ data }: CustomNodeProps) {
  const { blockDef } = data

  return (
    <div
      className="px-4 py-3 shadow-lg rounded-lg bg-gray-800 border-2 min-w-[180px]"
      style={{ borderColor: blockDef.color }}
    >
      <Handle type="target" position={Position.Top} className="w-3 h-3" />

      <div className="flex items-center gap-2 mb-1">
        <span className="text-2xl">{blockDef.icon}</span>
        <div className="font-bold text-white text-sm">{blockDef.name}</div>
      </div>

      <div className="text-xs text-gray-400 mb-2">{blockDef.description}</div>

      <div className="flex items-center justify-between">
        <span
          className="text-xs px-2 py-1 rounded"
          style={{ backgroundColor: blockDef.color + '20', color: blockDef.color }}
        >
          {blockDef.category}
        </span>
        <span className="text-xs text-gray-500">L{blockDef.abstractionLevel}</span>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  )
}

export default CustomNode
