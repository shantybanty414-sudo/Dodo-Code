// Example backend service for Dodo Code
// This shows how you could extend Dodo Code with a backend for more advanced features

/*
To create a backend for Dodo Code, you could use Node.js with Express, Python with Flask/Django,
or any other backend technology. This example uses Node.js/Express.
*/

const express = require('express');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// In-memory storage for projects (in a real app, you'd use a database)
const projects = new Map();

// API Routes

// Get all projects
app.get('/api/projects', (req, res) => {
    const projectList = Array.from(projects.entries()).map(([id, project]) => ({
        id,
        ...project.metadata
    }));
    res.json(projectList);
});

// Get a specific project
app.get('/api/projects/:id', (req, res) => {
    const projectId = req.params.id;
    const project = projects.get(projectId);

    if (!project) {
        return res.status(404).json({ error: 'Project not found' });
    }

    res.json(project);
});

// Create a new project
app.post('/api/projects', (req, res) => {
    const projectData = req.body;
    const projectId = uuidv4();

    const project = {
        id: projectId,
        data: projectData,
        metadata: {
            title: projectData.title || 'Untitled Project',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    };

    projects.set(projectId, project);
    res.status(201).json({ id: projectId, ...project.metadata });
});

// Update a project
app.put('/api/projects/:id', (req, res) => {
    const projectId = req.params.id;
    const projectData = req.body;

    if (!projects.has(projectId)) {
        return res.status(404).json({ error: 'Project not found' });
    }

    const project = projects.get(projectId);
    project.data = projectData;
    project.metadata.updatedAt = new Date().toISOString();

    projects.set(projectId, project);
    res.json({ ...project.metadata });
});

// Delete a project
app.delete('/api/projects/:id', (req, res) => {
    const projectId = req.params.id;

    if (!projects.has(projectId)) {
        return res.status(404).json({ error: 'Project not found' });
    }

    projects.delete(projectId);
    res.status(204).send();
});

// Save project to file system (alternative to in-memory storage)
app.post('/api/projects/:id/save', (req, res) => {
    const projectId = req.params.id;
    const projectData = req.body;

    const projectDir = path.join(__dirname, 'projects');
    if (!fs.existsSync(projectDir)) {
        fs.mkdirSync(projectDir);
    }

    const filePath = path.join(projectDir, `${projectId}.json`);
    const projectToSave = {
        id: projectId,
        data: projectData,
        savedAt: new Date().toISOString()
    };

    fs.writeFileSync(filePath, JSON.stringify(projectToSave, null, 2));
    res.json({ message: 'Project saved successfully' });
});

// Load project from file system
app.get('/api/projects/:id/load', (req, res) => {
    const projectId = req.params.id;
    const filePath = path.join(__dirname, 'projects', `${projectId}.json`);

    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: 'Project not found' });
    }

    const projectData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    res.json(projectData);
});

// Example AI service proxy (to avoid exposing API keys in client)
app.post('/api/ai-assistant', async (req, res) => {
    try {
        const { message } = req.body;

        // In a real implementation, you would call your AI service here
        // For example, OpenAI, Anthropic, or a custom model

        // Simulate AI response for demonstration
        const response = await simulateAIResponse(message);

        res.json({ response });
    } catch (error) {
        console.error('AI service error:', error);
        res.status(500).json({ error: 'Failed to get AI response' });
    }
});

// Helper function to simulate AI response (replace with actual AI service call)
async function simulateAIResponse(message) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return "Hello! I'm your AI assistant for Dodo Code. I can help you build websites faster by suggesting layouts, generating content, and answering questions about web design.";
    } else if (lowerMessage.includes('layout') || lowerMessage.includes('design')) {
        return "For layout suggestions:<br><strong>Business Site:</strong> Header with navigation, hero section, services, about, contact<br><strong>Portfolio:</strong> Full-screen hero, project gallery, about, contact<br><strong>Blog:</strong> Header, featured posts, recent posts, sidebar, footer<br><strong>E-commerce:</strong> Header, featured products, categories, cart, footer";
    } else if (lowerMessage.includes('color') || lowerMessage.includes('theme')) {
        return "Popular color combinations:<br>• Blue & White: Professional, trustworthy<br>• Purple & Gold: Creative, luxurious<br>• Green & White: Fresh, eco-friendly<br>• Black & Yellow: Bold, energetic<br>Would you like me to apply one of these to your design?";
    } else if (lowerMessage.includes('business') || lowerMessage.includes('company')) {
        return "I can help you create a business website! Would you like me to:<br>1. Create a header with navigation<br>2. Add a hero section with call-to-action<br>3. Include sections for services, about us, and contact<br>4. Add a footer with social links?";
    } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('portfolio')) {
        return "For a portfolio website, I suggest:<br>1. Full-screen hero with your name and tagline<br>2. Project showcase with filterable gallery<br>3. About section with your bio<br>4. Contact form for potential clients<br>Shall I start building this for you?";
    } else {
        return "I'm here to help! You can ask me about:<br>• Layout suggestions for different website types<br>• Color scheme recommendations<br>• Content ideas for your pages<br>• Best practices for web design<br>What would you like assistance with?";
    }
}

// Serve frontend for any other route (for SPA-like behavior)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Dodo Code backend server running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to use the application`);
});

module.exports = app;