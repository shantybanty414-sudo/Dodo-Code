// Dodo Code - JavaScript functionality

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const canvas = document.getElementById('canvas');
    const sidebarElements = document.querySelectorAll('.element');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const undoBtn = document.getElementById('undoBtn');
    const redoBtn = document.getElementById('redoBtn');
    const previewBtn = document.getElementById('previewBtn');
    const saveBtn = document.getElementById('saveBtn');
    const exportBtn = document.getElementById('exportBtn');
    const previewPanel = document.getElementById('previewPanel');
    const closePreview = document.getElementById('closePreview');
    const previewContent = document.getElementById('previewContent');
    const pageTitleInput = document.getElementById('titleInput');
    const bgColorInput = document.getElementById('bgColor');
    const fontFamilySelect = document.getElementById('fontFamily');

    // State
    let selectedElement = null;
    let history = [];
    let historyIndex = -1;

    // Initialize
    init();

    function init() {
        // Set up event listeners
        setupDragAndDrop();
        setupTabSwitching();
        setupToolbar();
        setupChat();
        setupSettings();
        setupPreview();

        // Load initial state
        loadState();
    }

    function setupDragAndDrop() {
        // Make sidebar elements draggable
        sidebarElements.forEach(element => {
            element.setAttribute('draggable', 'true');

            element.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', element.dataset.type);
                element.classList.add('dragging');
            });

            element.addEventListener('dragend', () => {
                element.classList.remove('dragging');
            });
        });

        // Make canvas droppable
        canvas.addEventListener('dragover', (e) => {
            e.preventDefault();
            canvas.style.backgroundColor = '#f0f8ff';
        });

        canvas.addEventListener('dragleave', () => {
            canvas.style.backgroundColor = '';
        });

        canvas.addEventListener('drop', (e) => {
            e.preventDefault();
            canvas.style.backgroundColor = '';

            const elementType = e.dataTransfer.getData('text/plain');
            const x = e.clientX - canvas.getBoundingClientRect().left;
            const y = e.clientY - canvas.getBoundingClientRect().top;

            createElement(elementType, { x, y });
        });

        // Enable clicking to add elements
        canvas.addEventListener('click', (e) => {
            if (e.target === canvas) {
                // Clicked on empty space, clear selection
                deselectElement();
            }
        });
    }

    function createElement(type, position = { x: 0, y: 0 }) {
        const element = document.createElement('div');
        element.className = `canvas-element ${type}`;
        element.dataset.type = type;

        // Set position
        element.style.left = `${position.x}px`;
        element.style.top = `${position.y}px`;

        // Set initial size based on type
        setElementSize(element, type);

        // Add content based on type
        element.innerHTML = getElementContent(type);

        // Make selectable
        element.addEventListener('mousedown', (e) => {
            e.stopPropagation();
            selectElement(element);
        });

        // Add controls
        const controls = document.createElement('div');
        controls.className = 'canvas-element-controls';
        controls.innerHTML = '<i class="fas fa-trash"></i>';
        controls.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteElement(element);
        });
        element.appendChild(controls);

        canvas.appendChild(element);
        selectElement(element);
        saveState();
    }

    function setElementSize(element, type) {
        switch(type) {
            case 'section':
                element.style.width = '400px';
                element.style.height = '200px';
                break;
            case 'container':
                element.style.width = '300px';
                element.style.height = '150px';
                break;
            case 'row':
                element.style.width = '300px';
                element.style.height = '100px';
                break;
            case 'column':
                element.style.width = '100px';
                element.style.height = '150px';
                break;
            case 'heading':
                element.style.width = '200px';
                element.style.height = '60px';
                break;
            case 'paragraph':
                element.style.width = '250px';
                element.style.height = '80px';
                break;
            case 'button':
                element.style.width = '120px';
                element.style.height = '40px';
                break;
            case 'image':
            case 'video':
            case 'audio':
                element.style.width = '150px';
                element.style.height = '100px';
                break;
            case 'input':
            case 'textarea':
            case 'select':
                element.style.width = '200px';
                element.style.height = '40px';
                break;
            case 'form':
                element.style.width = '300px';
                element.style.height = '200px';
                break;
            default:
                element.style.width = '150px';
                element.style.height = '100px';
        }
    }

    function getElementContent(type) {
        switch(type) {
            case 'section':
                return '<div style="text-align: center; color: #7f8c8d; font-size: 0.9rem;">Section</div>';
            case 'container':
                return '<div style="text-align: center; color: #7f8c8d; font-size: 0.9rem;">Container</div>';
            case 'row':
                return '<div style="text-align: center; color: #7f8c8d; font-size: 0.9rem;">Row</div>';
            case 'column':
                return '<div style="text-align: center; color: #7f8c8d; font-size: 0.9rem;">Column</div>';
            case 'heading':
                return '<div style="text-align: center; color: #2c3e50; font-weight: bold;">Heading</div>';
            case 'paragraph':
                return '<div style="text-align: center; color: #7f8c8d; line-height: 1.4;">Paragraph text goes here...</div>';
            case 'button':
                return '<div style="text-align: center; line-height: 40px;">Button</div>';
            case 'image':
                return '<div><i class="fas fa-image" style="font-size: 2rem;"></i><div style="text-align: center; margin-top: 5px; font-size: 0.8rem;">Image</div></div>';
            case 'video':
                return '<div><i class="fas fa-video" style="font-size: 2rem;"></i><div style="text-align: center; margin-top: 5px; font-size: 0.8rem;">Video</div></div>';
            case 'audio':
                return '<div><i class="fas fa-music" style="font-size: 2rem;"></i><div style="text-align: center; margin-top: 5px; font-size: 0.8rem;">Audio</div></div>';
            case 'form':
                return '<div style="padding: 10px;"><div style="margin-bottom: 8px;"><input type="text" placeholder="Name" style="width: 100%; padding: 5px; margin-bottom: 5px;"></div><div><button style="width: 100%; padding: 8px;">Submit</button></div></div>';
            case 'input':
                return '<input type="text" placeholder="Enter text..." style="width: 100%; height: 100%; border: none; padding: 8px; background: transparent;">';
            case 'textarea':
                return '<textarea placeholder="Enter text..." style="width: 100%; height: 100%; border: none; padding: 8px; background: transparent; resize: none;"></textarea>';
            case 'select':
                return '<select style="width: 100%; height: 100%; border: none; padding: 8px; background: transparent;"><option>Select option</option><option>Option 1</option><option>Option 2</option></select>';
            case 'checkbox':
                return '<div style="display: flex; align-items: center;"><input type="checkbox" style="margin-right: 8px;"><span>Checkbox</span></div>';
            case 'radio':
                return '<div style="display: flex; align-items: center;"><input type="radio" style="margin-right: 8px;"><span>Radio</span></div>';
            default:
                return '<div style="text-align: center; color: #7f8c8d; font-size: 0.9rem;">Element</div>';
        }
    }

    function selectElement(element) {
        if (selectedElement) {
            selectedElement.classList.remove('selected');
        }
        selectedElement = element;
        selectedElement.classList.add('selected');
    }

    function deselectElement() {
        if (selectedElement) {
            selectedElement.classList.remove('selected');
            selectedElement = null;
        }
    }

    function deleteElement(element) {
        if (selectedElement === element) {
            selectedElement = null;
        }
        element.remove();
        saveState();
    }

    function setupTabSwitching() {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                button.classList.add('active');
                const tabId = button.dataset.tab + '-tab';
                document.getElementById(tabId).classList.add('active');
            });
        });
    }

    function setupToolbar() {
        undoBtn.addEventListener('click', undo);
        redoBtn.addEventListener('click', redo);
        previewBtn.addEventListener('click', togglePreview);
        saveBtn.addEventListener('click', saveProject);
        exportBtn.addEventListener('click', exportProject);
    }

    function setupChat() {
        sendBtn.addEventListener('click', sendMessage);
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });

        // Add some initial AI suggestions
        setTimeout(() => {
            addAIMessage("I notice you're starting a new project. Would you like me to suggest a layout based on what you're trying to create? For example, a business website, portfolio, blog, or e-commerce site?");
        }, 1000);
    }

    function sendMessage() {
        const message = userInput.value.trim();
        if (!message) return;

        addUserMessage(message);
        userInput.value = '';

        // Simulate AI response
        setTimeout(() => {
            generateAIResponse(message);
        }, 500);
    }

    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.textContent = message;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addAIMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai-message';
        messageDiv.innerHTML = message;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function generateAIResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        let response = "";

        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            response = "Hello! I'm your AI assistant for Dodo Code. I can help you build websites faster by suggesting layouts, generating content, and answering questions about web design.";
        } else if (lowerMessage.includes('layout') || lowerMessage.includes('design')) {
            response = "For layout suggestions:<br><strong>Business Site:</strong> Header with navigation, hero section, services, about, contact<br><strong>Portfolio:</strong> Full-screen hero, project gallery, about, contact<br><strong>Blog:</strong> Header, featured posts, recent posts, sidebar, footer<br><strong>E-commerce:</strong> Header, featured products, categories, cart, footer";
        } else if (lowerMessage.includes('color') || lowerMessage.includes('theme')) {
            response = "Popular color combinations:<br>• Blue & White: Professional, trustworthy<br>• Purple & Gold: Creative, luxurious<br>• Green & White: Fresh, eco-friendly<br>• Black & Yellow: Bold, energetic<br>Would you like me to apply one of these to your design?";
        } else if (lowerMessage.includes('business') || lowerMessage.includes('company')) {
            response = "I can help you create a business website! Would you like me to:<br>1. Create a header with navigation<br>2. Add a hero section with call-to-action<br>3. Include sections for services, about us, and contact<br>4. Add a footer with social links?";
        } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('portfolio')) {
            response = "For a portfolio website, I suggest:<br>1. Full-screen hero with your name and tagline<br>2. Project showcase with filterable gallery<br>3. About section with your bio<br>4. Contact form for potential clients<br>Shall I start building this for you?";
        } else {
            response = "I'm here to help! You can ask me about:<br>• Layout suggestions for different website types<br>• Color scheme recommendations<br>• Content ideas for your pages<br>• Best practices for web design<br>What would you like assistance with?";
        }

        addAIMessage(response);
    }

    function setupSettings() {
        pageTitleInput.addEventListener('change', updatePageTitle);
        bgColorInput.addEventListener('change', updateBackgroundColor);
        fontFamilySelect.addEventListener('change', updateFontFamily);
    }

    function updatePageTitle() {
        document.title = pageTitleInput.value || 'My Website';
    }

    function updateBackgroundColor() {
        document.body.style.backgroundColor = bgColorInput.value;
    }

    function updateFontFamily() {
        document.body.style.fontFamily = fontFamilySelect.value;
    }

    function setupPreview() {
        previewPanel.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        closePreview.addEventListener('click', togglePreview);
    }

    function togglePreview() {
        previewPanel.classList.toggle('open');
        if (previewPanel.classList.contains('open')) {
            updatePreview();
        }
    }

    function updatePreview() {
        // Generate HTML preview of the current design
        const html = generatePreviewHTML();
        previewContent.innerHTML = html;
    }

    function generatePreviewHTML() {
        const elements = Array.from(canvas.querySelectorAll('.canvas-element'));
        let html = '<div style="padding: 20px; background: white;">';

        elements.forEach(element => {
            const clone = element.cloneNode(true);
            // Remove controls from preview
            const controls = clone.querySelector('.canvas-element-controls');
            if (controls) controls.remove();
            html += clone.outerHTML;
        });

        html += '</div>';
        return html;
    }

    function saveState() {
        const state = {
            elements: Array.from(canvas.querySelectorAll('.canvas-element')).map(el => ({
                type: el.dataset.type,
                left: el.style.left,
                top: el.style.top,
                width: el.style.width,
                height: el.style.height,
                innerHTML: el.innerHTML
            }))
        };

        // Update history
        history = history.slice(0, historyIndex + 1);
        history.push(state);
        historyIndex++;

        // Limit history size
        if (history.length > 20) {
            history.shift();
            historyIndex--;
        }

        updateButtonStates();
        localStorage.setItem('dodoCodeState', JSON.stringify(state));
    }

    function loadState() {
        const savedState = localStorage.getItem('dodoCodeState');
        if (savedState) {
            const state = JSON.parse(savedState);
            canvas.innerHTML = '';

            state.elements.forEach(elemData => {
                const element = document.createElement('div');
                element.className = `canvas-element ${elemData.type}`;
                element.dataset.type = elemData.type;
                element.style.left = elemData.left;
                element.style.top = elemData.top;
                element.style.width = elemData.width;
                element.style.height = elemData.height;
                element.innerHTML = elemData.innerHTML;

                // Make selectable
                element.addEventListener('mousedown', (e) => {
                    e.stopPropagation();
                    selectElement(element);
                });

                // Add controls
                const controls = document.createElement('div');
                controls.className = 'canvas-element-controls';
                controls.innerHTML = '<i class="fas fa-trash"></i>';
                controls.addEventListener('click', (e) => {
                    e.stopPropagation();
                    deleteElement(element);
                });
                element.appendChild(controls);

                canvas.appendChild(element);
            });

            if (state.elements.length > 0) {
                selectElement(canvas.querySelector('.canvas-element'));
            }
        }

        // Initialize history
        history = [];
        historyIndex = -1;
        saveState(); // Save initial state
    }

    function undo() {
        if (historyIndex > 0) {
            historyIndex--;
            restoreState(history[historyIndex]);
        }
    }

    function redo() {
        if (historyIndex < history.length - 1) {
            historyIndex++;
            restoreState(history[historyIndex]);
        }
    }

    function restoreState(state) {
        canvas.innerHTML = '';

        state.elements.forEach(elemData => {
            const element = document.createElement('div');
            element.className = `canvas-element ${elemData.type}`;
            element.dataset.type = elemData.type;
            element.style.left = elemData.left;
            element.style.top = elemData.top;
            element.style.width = elemData.width;
            element.style.height = elemData.height;
            element.innerHTML = elemData.innerHTML;

            // Make selectable
            element.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                selectElement(element);
            });

            // Add controls
            const controls = document.createElement('div');
            controls.className = 'canvas-element-controls';
            controls.innerHTML = '<i class="fas fa-trash"></i>';
            controls.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteElement(element);
            });
            element.appendChild(controls);

            canvas.appendChild(element);
        });

        if (state.elements.length > 0) {
            selectElement(canvas.querySelector('.canvas-element'));
        } else {
            selectedElement = null;
        }

        updateButtonStates();
    }

    function updateButtonStates() {
        undoBtn.disabled = historyIndex <= 0;
        redoBtn.disabled = historyIndex >= history.length - 1;
    }

    function saveProject() {
        const state = {
            elements: Array.from(canvas.querySelectorAll('.canvas-element')).map(el => ({
                type: el.dataset.type,
                left: el.style.left,
                top: el.style.top,
                width: el.style.width,
                height: el.style.height,
                innerHTML: el.innerHTML
            })),
            settings: {
                pageTitle: pageTitleInput.value,
                backgroundColor: bgColorInput.value,
                fontFamily: fontFamilySelect.value
            }
        };

        const blob = new Blob([JSON.stringify(state, null, 2)], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dodo-code-project.json';
        a.click();
        URL.revokeObjectURL(url);

        showNotification('Project saved successfully!');
    }

    function exportProject() {
        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${pageTitleInput.value || 'My Website'}</title>
    <style>
        body {
            margin: 0;
            padding: 20px;
            background-color: ${bgColorInput.value};
            font-family: ${fontFamilySelect.value};
        }
        .canvas-element {
            position: absolute;
            background-color: white;
            border: 1px solid #ddd;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        ${Array.from(canvas.querySelectorAll('.canvas-element')).map((el, index) => {
            return `#element-${index} {
                left: ${el.style.left};
                top: ${el.style.top};
                width: ${el.style.width};
                height: ${el.style.height};
            }`;
        }).join('\n')}
    </style>
</head>
<body>
    ${Array.from(canvas.querySelectorAll('.canvas-element')).map((el, index) => {
        return `<div id="element-${index}" class="canvas-element ${el.dataset.type}">${el.innerHTML}</div>`;
    }).join('\n')}
</body>
</html>
        `;

        const blob = new Blob([html], {type: 'text/html'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dodo-code-export.html';
        a.click();
        URL.revokeObjectURL(url);

        showNotification('Project exported as HTML!');
    }

    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        // Show it
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Hide and remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
});

// Add notification styles
const style = document.createElement('style');
style.textContent = `
.notification {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: #27ae60;
    color: white;
    padding: 12px 24px;
    border-radius: 4px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
    z-index: 1000;
}

.notification.show {
    opacity: 1;
    transform: translateY(0);
}
`;
document.head.appendChild(style);