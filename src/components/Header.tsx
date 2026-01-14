function Header() {
  return (
    <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            🎨 Vibe Scratch
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Visual building blocks for understanding AI-powered development
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://x.com/techczech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 text-sm"
          >
            @techczech
          </a>
          <div className="text-xs text-gray-500">
            Computing is built on abstractions. Learn the new layer.
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
