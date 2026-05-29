# Dodo Code Quick Start Guide

Get started with Dodo Code in just a few minutes!

## Installation

No installation required! Dodo Code is a client-side web application that runs directly in your browser.

## Running the Application

### Option 1: Direct File Access (Simplest)
1. Navigate to the `DodoCode/public` directory
2. Open `index.html` in your preferred web browser
3. Start building!

### Option 2: Local Server (Recommended)
For the best experience (especially if you plan to extend the application), use a local web server:

```bash
# Navigate to the public directory
cd DodoCode/public

# Start a simple Python server (Python 3)
python3 -m http.server 8080

# Or if you have Python 2:
python -m SimpleHTTPServer 8080

# Or using Node.js if you have it installed:
npx serve

# Then open your browser to:
http://localhost:8080
```

## First Steps

### Creating Your First Website

1. **Explore the Interface**
   - Left sidebar: Contains elements organized by category
   - Top toolbar: Action buttons (Undo, Redo, Preview, Save, Export)
   - Main canvas: Where you'll build your website
   - Right panel: Preview (opens when you click Preview)
   - Bottom tabs: Switch between Elements, AI Assistant, and Settings

2. **Add Your First Element**
   - Click on the "Elements" tab (if not already selected)
   - Find the "Heading" element under the "Content" category
   - Click and drag the Heading element onto the canvas
   - Position it near the top of the canvas

3. **Add More Elements**
   - Drag a "Paragraph" element below your heading
   - Add a "Button" element below the paragraph
   - Try dragging different element types to see how they look

4. **Select and Modify Elements**
   - Click on any element to select it (you'll see a blue outline)
   - Selected elements show controls in the top-right corner
   - Click the trash can icon to delete an element
   - Drag selected elements to reposition them

5. **Use the AI Assistant**
   - Click on the "AI Assistant" tab in the sidebar
   - Type a question like "How do I create a business website?"
   - Get suggestions and ideas for your project
   - Try asking about color schemes, layouts, or content ideas

6. **Customize Your Page**
   - Click on the "Settings" tab
   - Change the page title
   - Experiment with different background colors
   - Try different font families

7. **See Your Work in Action**
   - Click the "Preview" button in the toolbar
   - A panel will open on the right showing your design
   - Interact with your elements (click buttons, etc.)
   - Close the preview when done

8. **Save Your Work**
   - Click the "Save" button to download your project as a JSON file
   - This saves your current state so you can continue later
   - Note: Your work is also saved automatically in your browser's local storage

9. **Export as HTML**
   - Click the "Export" button to download your design as an HTML file
   - This file can be hosted anywhere or opened directly in a browser
   - Note: Exported HTML includes basic styling but may need refinement for production

## Tips and Tricks

### Keyboard Shortcuts
- **Delete**: Select an element and press Delete or Backspace
- **Undo**: Ctrl+Z (Cmd+Z on Mac)
- **Redo**: Ctrl+Y or Ctrl+Shift+Z (Cmd+Y or Cmd+Shift+Z on Mac)
- **Select Multiple**: Hold Shift while clicking to select multiple elements (future feature)

### Working Efficiently
- Start with layout sections to structure your page
- Add content elements inside containers
- Use the AI Assistant early in your process for inspiration
- Preview frequently to see how your design looks
- Save your work regularly, especially before making big changes

### Common Workflows

#### Creating a Business Website
1. Add a Section for the header (full width)
2. Add a Container inside for navigation
3. Add another Section for the hero area (with background color)
4. Add Sections for services, about, and contact
5. Finish with a footer Section
6. Use the AI Assistant for content suggestions

#### Creating a Portfolio
1. Full-width header with your name and title
2. Large hero section with a background image (use Image element)
3. Gallery section with multiple Image elements in a grid
4. About section with text and photo
5. Contact section with form elements
6. Ask the AI for portfolio-specific advice

#### Creating a Blog
1. Header with blog title and navigation
2. Featured post section (larger Article element)
3. Recent posts section (multiple smaller Article elements)
4. Sidebar with categories, archives, etc.
5. Footer with social links
6. Get blog-specific tips from the AI Assistant

## Troubleshooting

### Nothing Happens When I Drag Elements
- Make sure you're dragging from the Elements tab
- Ensure you're dragging onto the canvas area (not the sidebar)
- Try refreshing the page if the issue persists

### My Work Isn't Saving
- Check that you're not in private/incognito mode (localStorage may be limited)
- Try clicking the Save button to manually download a backup
- Clear your browser cache if you suspect corruption

### The Application Feels Slow
- Close other browser tabs to free up memory
- Limit the number of elements on your canvas (try to keep it under 50)
- Refresh the page to reset the application state
- Consider using a more powerful device for complex designs

### I Can't See the Preview Panel
- Make sure you clicked the Preview button in the toolbar
- Check that your browser isn't blocking pop-ups (though this isn't a pop-up)
- Try resizing your browser window - the panel should appear on the right
- If you're on a very small screen, the panel may appear below instead

## Next Steps

Once you're comfortable with the basics, try these challenges:

1. **Recreate a Website You Like**: Pick a simple website and try to rebuild it using Dodo Code
2. **Theme Experimentation**: Create different color schemes using the Settings tab
3. **AI Collaboration**: Spend 5 minutes chatting with the AI Assistant to get ideas for a project you've been thinking about
4. **Export and Host**: Export your design as HTML and host it on a free service like GitHub Pages or Netlify
5. **Extend the Code**: If you're comfortable with coding, try adding a new element type or modifying the styling

## Getting Help

If you encounter issues or have questions:

1. Check the README.md file for detailed documentation
2. Look at the PROJECT_SUMMARY.md for technical details
3. Review the code comments in script.js and styles.css
4. Experiment - the best way to learn is by doing!

Remember: Dodo Code is designed to be intuitive and forgiving. You can always undo changes, start over, or experiment without fear of breaking anything permanent.

Happy building!