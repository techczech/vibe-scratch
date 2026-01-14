import { useState } from 'react'
import VibeScratchCanvas from './components/VibeScratchCanvas'
import BlockPalette from './components/BlockPalette'
import ExampleWorkflows from './components/ExampleWorkflows'
import Header from './components/Header'

function App() {
  const [selectedExample, setSelectedExample] = useState<string | null>(null)

  return (
    <div className="flex flex-col h-screen bg-gray-900">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Block Palette */}
        <div className="w-80 bg-gray-800 border-r border-gray-700 overflow-y-auto">
          <BlockPalette />
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 relative">
          <VibeScratchCanvas selectedExample={selectedExample} />
        </div>

        {/* Right Sidebar - Examples and Info */}
        <div className="w-80 bg-gray-800 border-l border-gray-700 overflow-y-auto">
          <ExampleWorkflows onSelectExample={setSelectedExample} />
        </div>
      </div>
    </div>
  )
}

export default App
