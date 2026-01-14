import { useCallback, useRef, useMemo, useEffect, useState } from 'react'
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  BackgroundVariant,
  ReactFlowProvider,
} from 'reactflow'
import 'reactflow/dist/style.css'
import CustomNode from './CustomNode'
import { BlockDefinition } from '../types/blocks'
import { exampleWorkflows } from '../data/exampleWorkflows'

interface VibeScratchCanvasProps {
  selectedExample: string | null
}

function VibeScratchCanvasInner({ selectedExample }: VibeScratchCanvasProps) {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null)

  const nodeTypes = useMemo(() => ({ custom: CustomNode }), [])

  // Load example workflow
  useEffect(() => {
    if (selectedExample) {
      const example = exampleWorkflows.find((w) => w.id === selectedExample)
      if (example) {
        setNodes(example.nodes)
        setEdges(example.edges)
      }
    }
  }, [selectedExample, setNodes, setEdges])

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()

      const blockData = event.dataTransfer.getData('application/reactflow')
      if (!blockData) return

      const block: BlockDefinition = JSON.parse(blockData)
      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect()

      if (!reactFlowBounds || !reactFlowInstance) return

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      })

      const newNode = {
        id: `${block.id}-${Date.now()}`,
        type: 'custom',
        position,
        data: {
          label: block.name,
          blockDef: block,
        },
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [reactFlowInstance, setNodes]
  )

  return (
    <div ref={reactFlowWrapper} className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />

        {nodes.length === 0 && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <div className="text-6xl mb-4">🎨</div>
            <div className="text-xl text-gray-400 mb-2">Start Building</div>
            <div className="text-sm text-gray-500">
              Drag blocks from the left panel or select an example from the right
            </div>
          </div>
        )}
      </ReactFlow>
    </div>
  )
}

function VibeScratchCanvas(props: VibeScratchCanvasProps) {
  return (
    <ReactFlowProvider>
      <VibeScratchCanvasInner {...props} />
    </ReactFlowProvider>
  )
}

export default VibeScratchCanvas
