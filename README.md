# 🎨 Vibe Scratch

A visual building block system for understanding AI-powered development workflows. Vibe Scratch helps people learn the abstractions of "vibe coding" - the new paradigm of software development with AI assistants.

## 🧠 The Concept

> "The history of computing is the history of abstraction away from what the computer is actually doing to achieve its tasks. Assembler to C to Perl/Python to REACT. Now we have LLMs."

Computing is built on abstraction layers. Vibe coding is the newest layer, and like every abstraction:
- It has its own idioms and patterns to learn
- It occasionally "leaks" - you need to understand the layers below
- But it requires an order of magnitude less knowledge than working at lower levels

## 🎯 What is Vibe Scratch?

Vibe Scratch visualizes modern development workflows as Scratch-like building blocks, showing how different abstraction layers connect:

### Abstraction Layers (High to Low)
1. **Level 7 - Prompts**: Direct instructions ("Build a landing page", "Fix this bug")
2. **Level 6 - AI Tools**: Claude Code, Cursor, Google AI Studio
3. **Level 5 - Models & Agent Frameworks**: Claude Opus, GPT-5, Gemini, agents.md
4. **Level 4 - Frameworks**: React, Next.js, Vue
5. **Level 3 - CLI Tools**: gh, wrangler, vercel
6. **Level 2 - Platforms**: Cloudflare Pages, Vercel, Netlify

## 🚀 Features

- **Drag-and-Drop Interface**: Build workflows by dragging blocks onto the canvas
- **Example Workflows**: Pre-built examples showing common development patterns
- **Educational Tooltips**: Learn what each block represents and how abstractions connect
- **Visual Connections**: See how prompts flow through AI tools, models, frameworks, and platforms
- **Interactive Canvas**: Pan, zoom, and arrange blocks to understand workflows

## 🛠️ Tech Stack

Built using the very abstractions it teaches:
- **React** + **Vite** - Modern React development
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **React Flow** - Visual workflow editor
- **Cloudflare Pages** - Edge deployment

## 📦 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Build

```bash
npm run build
```

## 🌐 Deployment to Cloudflare Pages

### Option 1: Wrangler CLI

```bash
# Install wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
npm run build
wrangler pages deploy dist
```

### Option 2: Cloudflare Dashboard

1. Build the project: `npm run build`
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
3. Navigate to Pages > Create a project
4. Connect your Git repository OR upload the `dist` folder directly
5. Configure build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `20`

### Option 3: GitHub Actions (Continuous Deployment)

Connect your GitHub repository to Cloudflare Pages:
1. Push this code to GitHub
2. In Cloudflare Pages, select "Connect to Git"
3. Choose your repository
4. Cloudflare will automatically detect Vite settings
5. Every push to main will trigger a deployment

## 🎓 Learn More

- [edutools.fyi](https://edutools.fyi) - Explore AI coding tools
- [@techczech on X](https://x.com/techczech) - Follow the journey of vibe coding
- [React Flow Documentation](https://reactflow.dev) - The library powering the visual interface

## 🤝 Contributing

This is an educational tool to help people understand modern development abstractions. Contributions are welcome!

Ideas for enhancements:
- More example workflows
- Additional block types (databases, APIs, testing tools)
- Workflow execution simulation
- Export workflows as documentation
- Community-contributed workflows
- Interactive tutorials

## 📄 License

MIT

---

Built with 🎨 by the vibe coding community
