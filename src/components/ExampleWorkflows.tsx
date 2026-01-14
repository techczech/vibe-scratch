import { exampleWorkflows } from '../data/exampleWorkflows'

interface ExampleWorkflowsProps {
  onSelectExample: (id: string) => void
}

function ExampleWorkflows({ onSelectExample }: ExampleWorkflowsProps) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold text-white mb-4">Example Workflows</h2>
      <div className="text-xs text-gray-400 mb-6">
        Click to load an example and see how different abstraction layers connect
      </div>

      <div className="space-y-4">
        {exampleWorkflows.map((workflow) => (
          <button
            key={workflow.id}
            onClick={() => onSelectExample(workflow.id)}
            className="w-full text-left bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors border border-gray-600 hover:border-blue-500"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{workflow.icon}</span>
              <span className="font-semibold text-white">{workflow.name}</span>
            </div>
            <div className="text-sm text-gray-400 ml-12">{workflow.description}</div>
          </button>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-900/30 border border-blue-700 rounded-lg">
        <div className="text-sm font-semibold text-blue-300 mb-2">💡 Understanding Abstraction</div>
        <div className="text-xs text-gray-300 space-y-2">
          <p>
            Every abstraction level "leaks" occasionally - you'll need to understand what's happening
            below.
          </p>
          <p>
            Each level also has its own idioms and patterns to learn. Vibe coding is no different!
          </p>
          <p className="text-blue-400 italic">
            "The history of computing is the history of abstraction away from what the computer is
            actually doing."
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-700 rounded-lg">
        <div className="text-sm font-semibold text-white mb-2">🎓 Learn More</div>
        <div className="space-y-2 text-xs">
          <a
            href="https://edutools.fyi"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-blue-400 hover:text-blue-300"
          >
            edutools.fyi - Explore AI coding tools →
          </a>
          <a
            href="https://x.com/techczech"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-blue-400 hover:text-blue-300"
          >
            @techczech on X - Follow the journey →
          </a>
        </div>
      </div>
    </div>
  )
}

export default ExampleWorkflows
