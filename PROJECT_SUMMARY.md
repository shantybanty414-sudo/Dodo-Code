# Dodo Code - AI Website Builder
## Project Summary

Dodo Code is a web-based website builder that combines AI assistance with manual editing capabilities. This project provides a foundation for a visual website builder where users can drag and drop elements to create websites, while an AI assistant offers design suggestions, content ideas, and layout recommendations.

## What I've Built

### Core Features Implemented

1. **Visual Editor Interface**
   - Drag-and-drop functionality for adding elements to a canvas
   - Sidebar with categorized elements (Layout, Content, Forms)
   - Toolbar with undo/redo, preview, save, and export functions
   - Real-time preview panel
   - Element selection and manipulation

2. **Element Library**
   - Layout elements: Section, Container, Row, Column
   - Content elements: Heading, Paragraph, Image, Video, Audio
   - Form elements: Form, Input, Textarea, Select, Checkbox, Radio
   - Each element type has appropriate default styling and dimensions

3. **AI Assistant**
   - Chat-based interface for interacting with AI
   - Context-aware responses based on user queries
   - Suggestions for different website types (business, portfolio, blog, e-commerce)
   - Color scheme recommendations
   - Content ideas and web design best practices

4. **State Management**
   - Local storage persistence for saving work-in-progress
   - Undo/redo functionality with history tracking
   - Project saving as JSON files
   - Export functionality for downloading HTML files

5. **User Settings**
   - Customizable page title
   - Background color picker
   - Font family selection

### File Structure

```
DodoCode/
├── public/
│   ├── index.html      # Main HTML structure
│   ├── styles.css      # Styling and visual design
│   ├── script.js       # Core functionality and interactivity
│   └── README.md       # Usage documentation
├── README.md           # Project overview
├── ai-integration-example.js   # Example of integrating real AI services
├ ├── custom-theme-example.css  # Example themes for customization
├ ├── test-example.js           # Example test cases
├ ├── backend-example.js        # Example backend server implementation
├ └── package.json              # Backend dependencies
└── PROJECT_SUMMARY.md          # This file
```

## Technical Implementation

### Frontend Technologies
- HTML5 for structure
- CSS3 for styling (with modern features like Flexbox and CSS variables)
- JavaScript ES6+ for interactivity
- Font Awesome for icons
- Local Storage for persistence

### Key Implementation Details

#### Drag and Drop Implementation
- Used HTML5 Drag and Drop API
- Elements from sidebar are made draggable
- Canvas acts as drop zone
- Elements are positioned absolutely based on drop coordinates

#### State Management
- History array tracks changes for undo/redo
- Each state captures all elements with their properties
- Local storage automatically saves current state
- History limited to 20 entries to prevent excessive memory usage

#### Element Creation
- Factory pattern for creating different element types
- Each element type has predefined dimensions and content
- Elements are made selectable via click events
- Delete functionality via trash can icon

#### AI Assistant (Simulated)
- Rule-based responses based on keyword matching
- Context-aware suggestions for different website types
- Simulates typing delay for realistic interaction
- Easy to replace with actual API integration

## How to Use

### Running the Application
1. Navigate to the `public` directory
2. Open `index.html` in a web browser
   - Or serve the directory with a web server:
     ```bash
     cd public
     python3 -m http.server 8080
     ```
   - Then visit `http://localhost:8080`

### Building a Website
1. Select an element type from the sidebar (Elements tab)
2. Drag the element onto the canvas
3. Position the element where desired
4. Click on elements to select them (shown with blue outline)
5. Use the toolbar buttons:
   - Undo/Redo: Navigate through history
   - Preview: View your design in a separate panel
   - Save: Download your project as a JSON file
   - Export: Download your design as an HTML file
6. Use the AI Assistant tab to chat with the AI for suggestions
7. Adjust page settings in the Settings tab

### Saving and Loading Projects
- Click the Save button to download your current project as a JSON file
- To resume work, you would need to implement a load function
  (currently saves to localStorage automatically)
- The Export button generates an HTML file you can host anywhere

## Extending the Project

### Adding New Element Types
1. Add the element to the appropriate category in `index.html`
2. Add CSS rules for the new element type in `styles.css`
3. Update the `getElementSize()` and `getElementContent()` functions in `script.js`
4. The element will automatically be available for dragging

### Customizing Appearance
- Modify `styles.css` for global style changes
- See `custom-theme-example.css` for theme examples
- To apply a theme, add a class to the body element:
  ```javascript
  document.body.classList.add('dark-theme');
  ```

### Integrating Real AI Services
- Replace the simulated responses in `generateAIResponse()` function
- See `ai-integration-example.js` for examples with:
  - OpenAI's GPT API
  - Anthropic's Claude API
  - Secure backend proxy pattern
- Remember to never expose API keys in client-side code for production

### Adding Backend Functionality
- See `backend-example.js` for a Node.js/Express implementation
- Features include:
  - Project storage and retrieval
  - User management (could be added)
  - AI service proxy (to keep API keys secure)
  - File-based persistence option
- Install dependencies with `npm install`
- Run with `npm start`

## Future Enhancements

### Short-term Improvements
- Add property panels for editing selected elements
- Implement copy/paste functionality
- Add keyboard shortcuts (delete, duplicate, etc.)
- Improve element resizing capabilities
- Add grid and alignment guides
- Implement undo/redo for all actions (including style changes)

### Medium-term Features
- Template library for common website layouts
- Responsive design controls (preview at different breakpoints)
- CSS styling panel for selected elements
- Asset manager for images and media
- Custom code embedding (HTML, CSS, JavaScript)
- Integration with font libraries (Google Fonts, etc.)

### Long-term Vision
- User accounts and project collaboration
- Version history for projects
- One-click publishing to hosting services
- E-commerce functionality integration
- Blog/CMS capabilities
- API for programmatic website generation
- Marketplace for templates and components

## Limitations and Considerations

### Current Limitations
- AI responses are simulated (rule-based)
- No backend persistence (uses localStorage only)
- Limited element styling options (no inline style editor)
- No advanced layout controls (flexbox/grid properties)
- No image upload functionality
- No responsive design controls in editor

### Browser Compatibility
- Works in modern browsers (Chrome, Firefox, Safari, Edge)
- Relies on HTML5 Drag and Drop API
- Uses localStorage for persistence
- CSS3 features for styling and animations

### Performance Considerations
- Efficient DOM updates (only modify what's necessary)
- Limited history size to prevent memory issues
- Efficient rendering (no unnecessary reflows)
- Debounced resize events where applicable

## Conclusion

Dodo Code provides a solid foundation for a website builder that combines the intuitiveness of visual editing with the power of AI assistance. The modular design makes it easy to extend with new features, integrate with real AI services, or add backend functionality for persistence and collaboration.

The project demonstrates core concepts of:
- Drag and drop interfaces
- State management with undo/redo
- Component-based UI design
- Event-driven programming
- Local storage persistence
- Modular, extensible architecture

Whether used as a learning tool, a starting point for a more advanced website builder, or a foundation for experimentation with AI-assisted design, Dodo Code provides a practical implementation of modern web development techniques.