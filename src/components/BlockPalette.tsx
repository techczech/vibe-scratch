import { blockDefinitions } from '../data/blockDefinitions'
import { BlockCategory } from '../types/blocks'

function BlockPalette() {
  // Group blocks by category
  const blocksByCategory = blockDefinitions.reduce((acc, block) => {
    if (!acc[block.category]) {
      acc[block.category] = []
    }
    acc[block.category].push(block)
    return acc
  }, {} as Record<BlockCategory, typeof blockDefinitions>)

  const onDragStart = (event: React.DragEvent, block: typeof blockDefinitions[0]) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(block))
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold text-white mb-4">Building Blocks</h2>
      <div className="text-xs text-gray-400 mb-6">
        Drag blocks to the canvas to build your workflow
      </div>

      {Object.entries(blocksByCategory).map(([category, blocks]) => (
        <div key={category} className="mb-6">
          <h3 className="text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wide">
            {category}
          </h3>
          <div className="space-y-2">
            {blocks.map((block) => (
              <div
                key={block.id}
                draggable
                onDragStart={(e) => onDragStart(e, block)}
                className="bg-gray-700 rounded-lg p-3 cursor-grab hover:bg-gray-600 transition-colors border border-gray-600 hover:border-gray-500"
                style={{ borderLeftColor: block.color, borderLeftWidth: '3px' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{block.icon}</span>
                  <span className="font-medium text-white text-sm">{block.name}</span>
                </div>
                <div className="text-xs text-gray-400 ml-7">{block.description}</div>
                <div className="flex items-center gap-2 mt-2 ml-7">
                  <span className="text-xs text-gray-500">
                    Level {block.abstractionLevel}
                  </span>
                  {block.learnMore && (
                    <a
                      href={block.learnMore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Learn more →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-8 p-4 bg-gray-700 rounded-lg text-xs text-gray-300">
        <div className="font-semibold mb-2">Abstraction Levels</div>
        <div className="space-y-1">
          <div>7: Prompts (highest)</div>
          <div>6: AI Tools</div>
          <div>5: Models & Agent Frameworks</div>
          <div>4: Frameworks</div>
          <div>3: CLI Tools</div>
          <div>2: Platforms (lowest)</div>
        </div>
      </div>
    </div>
  )
}

export default BlockPalette
