# Dodo Code - AI Website Builder Platform

A modern, scalable AI-powered website builder platform that combines manual drag-and-drop editing with AI-powered website generation and editing.

## Overview

Dodo Code is a premium website builder platform that combines the best features of tools like Webflow, Framer, and Wix with powerful AI capabilities. Users can build websites manually through an intuitive drag-and-drop interface or leverage AI to generate websites from natural language prompts.

## Features

### Dual-Mode Editing
- **AI Mode**: Generate websites from prompts like "Create a modern gym landing page"
- **Manual Mode**: Full drag-and-drop editing with precise controls

### Premium UI/UX
- Clean, modern interface inspired by Apple and Linear
- Dark mode default with smooth animations
- Responsive design that works on all screen sizes

### Powerful Editing Capabilities
- Drag-and-drop component library
- Inline text editing
- Visual style controls (typography, spacing, effects)
- Responsive breakpoint controls
- Layers panel and z-index management
- Undo/redo history
- Copy/paste/duplicate functionality

### AI-Powered Features
- Full website generation from natural language
- Section generation and improvement
- Text rewriting and optimization
- Color palette generation
- Layout suggestions
- SEO optimization
- Brand identity generation

### Developer-Friendly Architecture
- Built with modern React/Next.js
- TypeScript for type safety
- Modular, scalable component architecture
- Zustand for state management
- Tailwind CSS for styling
- Framer Motion for animations
- dnd-kit for drag and drop
- Ready for AI API integration (Claude, OpenAI)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/dodo-code.git
cd dodo-code

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Building for Production
```bash
npm run build
npm start
```

## Project Structure

```
DodoCode/
├── app/                  # Next.js app directory
├── components/           # Reusable UI components
│   ├── ai/               # AI-related components
│   ├── canvas/           # Canvas and editing components
│   ├── layout/           # Layout providers
│   ├── sidebar/          # Sidebar components
│   ├── top-bar/          # Top toolbar
│   └── ui/               # Reusable UI primitives
├── lib/                  # State management and utilities
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
├── public/               # Static assets
└── docs/                 # Documentation
```

## Architecture

### State Management
Dodo Code uses Zustand for state management, with separate stores for:
- Editor state (elements, selection, history)
- UI state (panel visibility, sidebar width)
- Responsive controls (active device, zoom level)
- AI integration state

### Component Architecture
All UI elements follow a structured JSON schema:
```typescript
{
  id: "unique-id",
  type: "heading",
  x: 100,
  y: 200,
  width: 300,
  height: 50,
  styles: {
    backgroundColor: "#ffffff",
    fontSize: "24px",
    // ... other style properties
  },
  children: [] // Nested elements
}
```

### AI Integration
The platform is designed to integrate with AI APIs like:
- Anthropic's Claude API
- OpenAI's GPT API
- Custom AI models

AI features include:
- Natural language to website generation
- Context-aware editing suggestions
- Real-time visual feedback on AI actions

## Extensibility

### Adding New Components
1. Add the component to the sidebar categories
2. Create a renderer function for the component type
3. Add default styles and properties
4. The component will be immediately available in the builder

### Custom Themes
1. Create a new theme object following the Theme interface
2. Add it to the theme selector
3. Users can switch between themes in real-time

### Template System
1. Create a new template following the Template interface
2. Add it to the template library
3. Users can start new projects from templates

## Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Roadmap

- [ ] AI-powered responsive optimization
- [ ] E-commerce functionality
- [ ] Blog/CMS capabilities
- [ ] Multi-page website support
- [ ] Version history and branching
- [ ] Real-time collaboration
- [ ] Template marketplace
- [ ] Custom code export (React, HTML/CSS)
- [ ] Hosting and deployment integrations
- [ ] Plugin/extension system

## Support

For support, please open an issue on our GitHub repository or contact our team at support@dodocode.com.

---

Built with ❤️ by the Dodo Code Team