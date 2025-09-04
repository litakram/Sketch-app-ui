// JavaScript pour l'application de dessin Sketra

// Variables globales
let canvas, ctx;
let isDrawing = false;
let currentTool = 'brush';
let currentBrush = 'round';
let brushSize = 10;
let brushThickness = 2;
let currentColor = '#00f5ff';
let blendMode = 'source-over';
let canvasHistory = [];
let historyStep = -1;
let currentLayer = 1;
let layers = [];
let zoom = 1;
let panX = 0, panY = 0;
let startX = 0, startY = 0;
let isShapeMode = false;
let currentShape = null;
let recentColors = ['#00f5ff', '#ff0080', '#8b5cf6'];

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', function() {
    initializeCanvas();
    setupEventListeners();
    initializeLayers();
    updateUI();
    showWelcomeAnimation();
});

// Initialisation du canvas
function initializeCanvas() {
    canvas = document.getElementById('drawingCanvas');
    ctx = canvas.getContext('2d');
    
    // Configuration du canvas
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.imageSmoothingEnabled = true;
    
    // Fond blanc par défaut
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Sauvegarder l'état initial
    saveState();
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Événements de dessin sur canvas
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Support tactile
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
    
    // Outils de pinceau
    document.querySelectorAll('.brush-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            selectBrush(this.dataset.brush);
            setActiveButton(btn, '.brush-btn');
        });
    });
    
    // Taille du pinceau
    const brushSizeSlider = document.getElementById('brushSize');
    brushSizeSlider.addEventListener('input', function() {
        brushSize = parseInt(this.value);
        updateSizeDisplay();
    });
    
    document.querySelectorAll('.size-preset').forEach(btn => {
        btn.addEventListener('click', function() {
            brushSize = parseInt(this.dataset.size);
            brushSizeSlider.value = brushSize;
            updateSizeDisplay();
        });
    });
    
    // Épaisseur du trait
    const thicknessSlider = document.getElementById('brushThickness');
    thicknessSlider.addEventListener('input', function() {
        brushThickness = parseInt(this.value);
        document.getElementById('thicknessDisplay').textContent = this.value + 'px';
    });
    
    // Couleur
    const colorPicker = document.getElementById('colorPicker');
    colorPicker.addEventListener('change', function() {
        changeColor(this.value);
    });
    
    document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.addEventListener('click', function() {
            changeColor(this.dataset.color);
        });
    });
    
    // Mode de fusion
    const blendSelect = document.getElementById('blendMode');
    blendSelect.addEventListener('change', function() {
        blendMode = this.value;
    });
    
    // Outils de remplissage
    document.getElementById('fillTool').addEventListener('click', function() {
        currentTool = 'fill';
        setActiveButton(this, '.tool-btn');
    });
    
    document.getElementById('gradientTool').addEventListener('click', function() {
        currentTool = 'gradient';
        setActiveButton(this, '.tool-btn');
    });
    
    // Formes
    document.querySelectorAll('.shape-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            selectShape(this.dataset.shape);
            setActiveButton(btn, '.shape-btn');
        });
    });
    
    // Style de forme
    document.querySelectorAll('[data-style]').forEach(btn => {
        btn.addEventListener('click', function() {
            currentShapeStyle = this.dataset.style;
            setActiveButton(btn, '[data-style]');
        });
    });
    
    // Outil texte
    document.getElementById('textTool').addEventListener('click', function() {
        toggleTextTool();
    });
    
    // Propriétés du texte
    const fontSizeSlider = document.getElementById('fontSize');
    if (fontSizeSlider) {
        fontSizeSlider.addEventListener('input', function() {
            document.getElementById('fontSizeDisplay').textContent = this.value + 'px';
        });
    }
    
    // Arrière-plan
    document.querySelectorAll('.bg-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            selectBackground(this.dataset.bg);
            setActiveButton(btn, '.bg-btn');
        });
    });
    
    const bgColorPicker = document.getElementById('bgColor');
    bgColorPicker.addEventListener('change', function() {
        changeBackground(this.value);
    });
    
    // Taille du canvas
    document.getElementById('canvasSize').addEventListener('change', changeCanvasSize);
}

// Initialisation des calques
function initializeLayers() {
    layers = [
        { id: 0, name: 'Arrière-plan', visible: true, locked: false, data: null },
        { id: 1, name: 'Calque 1', visible: true, locked: false, data: null }
    ];
}

// Démarrer le dessin
function startDrawing(e) {
    isDrawing = true;
    const pos = getMousePos(e);
    startX = pos.x;
    startY = pos.y;
    
    if (currentTool === 'brush') {
        ctx.globalCompositeOperation = blendMode;
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = brushSize;
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    } else if (currentTool === 'fill') {
        floodFill(pos.x, pos.y, currentColor);
        saveState();
    } else if (isShapeMode) {
        // Mode forme - on dessine une forme
    }
}

// Dessiner
function draw(e) {
    if (!isDrawing || currentTool !== 'brush') return;
    
    const pos = getMousePos(e);
    
    // Appliquer l'effet de pinceau
    applyBrushEffect(pos.x, pos.y);
}

// Arrêter le dessin
function stopDrawing() {
    if (isDrawing) {
        isDrawing = false;
        
        if (currentTool === 'brush') {
            ctx.closePath();
            saveState();
        }
    }
}

// Obtenir la position de la souris
function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
}

// Gestion du touch
function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 
                                     e.type === 'touchmove' ? 'mousemove' : 'mouseup', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

// Appliquer l'effet de pinceau
function applyBrushEffect(x, y) {
    ctx.globalCompositeOperation = blendMode;
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = brushSize;
    
    switch (currentBrush) {
        case 'round':
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, y);
            break;
            
        case 'square':
            ctx.fillStyle = currentColor;
            ctx.fillRect(x - brushSize/2, y - brushSize/2, brushSize, brushSize);
            break;
            
        case 'spray':
            applySprayBrush(x, y);
            break;
            
        case 'texture':
            applyTextureBrush(x, y);
            break;
    }
}

// Pinceau spray
function applySprayBrush(x, y) {
    const density = 20;
    for (let i = 0; i < density; i++) {
        const offsetX = (Math.random() - 0.5) * brushSize;
        const offsetY = (Math.random() - 0.5) * brushSize;
        
        ctx.fillStyle = currentColor;
        ctx.globalAlpha = 0.1;
        ctx.fillRect(x + offsetX, y + offsetY, 1, 1);
    }
    ctx.globalAlpha = 1;
}

// Pinceau texture
function applyTextureBrush(x, y) {
    const pattern = ctx.createPattern(createTextureCanvas(), 'repeat');
    ctx.fillStyle = pattern;
    ctx.fillRect(x - brushSize/2, y - brushSize/2, brushSize, brushSize);
}

// Créer un canvas de texture
function createTextureCanvas() {
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 10;
    textureCanvas.height = 10;
    const textureCtx = textureCanvas.getContext('2d');
    
    // Créer une texture simple
    textureCtx.fillStyle = currentColor;
    for (let i = 0; i < 10; i += 2) {
        textureCtx.fillRect(i, i, 1, 1);
    }
    
    return textureCanvas;
}

// Sélectionner un pinceau
function selectBrush(brushType) {
    currentBrush = brushType;
    currentTool = 'brush';
    
    // Mettre à jour le curseur
    updateCursor();
}

// Sélectionner une forme
function selectShape(shape) {
    currentShape = shape;
    currentTool = 'shape';
    isShapeMode = true;
    
    // Afficher les propriétés de forme
    const shapeProperties = document.getElementById('shapeProperties');
    if (shapeProperties) {
        shapeProperties.style.display = 'block';
    }
}

// Dessiner une forme
function drawShape(startX, startY, endX, endY, shape) {
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = brushThickness;
    
    switch (shape) {
        case 'rectangle':
            ctx.strokeRect(startX, startY, endX - startX, endY - startY);
            break;
        case 'circle':
            const radius = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
            ctx.beginPath();
            ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
            ctx.stroke();
            break;
        case 'line':
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
            break;
        case 'triangle':
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.lineTo(startX - (endX - startX), endY);
            ctx.closePath();
            ctx.stroke();
            break;
    }
}

// Remplissage par flood fill
function floodFill(x, y, fillColor) {
    // Implémentation simplifiée du flood fill
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const targetColor = getPixelColor(imageData, x, y);
    const fillColorRGB = hexToRgb(fillColor);
    
    if (colorsMatch(targetColor, fillColorRGB)) return;
    
    const pixelStack = [[x, y]];
    
    while (pixelStack.length) {
        const [currentX, currentY] = pixelStack.pop();
        
        if (currentX < 0 || currentX >= canvas.width || 
            currentY < 0 || currentY >= canvas.height) continue;
        
        const currentColor = getPixelColor(imageData, currentX, currentY);
        
        if (!colorsMatch(currentColor, targetColor)) continue;
        
        setPixelColor(imageData, currentX, currentY, fillColorRGB);
        
        pixelStack.push([currentX + 1, currentY]);
        pixelStack.push([currentX - 1, currentY]);
        pixelStack.push([currentX, currentY + 1]);
        pixelStack.push([currentX, currentY - 1]);
    }
    
    ctx.putImageData(imageData, 0, 0);
}

// Utilitaires de couleur
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
        a: 255
    } : null;
}

function getPixelColor(imageData, x, y) {
    const index = (y * imageData.width + x) * 4;
    return {
        r: imageData.data[index],
        g: imageData.data[index + 1],
        b: imageData.data[index + 2],
        a: imageData.data[index + 3]
    };
}

function setPixelColor(imageData, x, y, color) {
    const index = (y * imageData.width + x) * 4;
    imageData.data[index] = color.r;
    imageData.data[index + 1] = color.g;
    imageData.data[index + 2] = color.b;
    imageData.data[index + 3] = color.a;
}

function colorsMatch(color1, color2) {
    return color1.r === color2.r && color1.g === color2.g && 
           color1.b === color2.b && color1.a === color2.a;
}

// Changer la couleur
function changeColor(color) {
    currentColor = color;
    document.getElementById('colorPicker').value = color;
    
    // Ajouter aux couleurs récentes
    if (!recentColors.includes(color)) {
        recentColors.unshift(color);
        recentColors = recentColors.slice(0, 8);
        updateRecentColors();
    }
}

// Mettre à jour les couleurs récentes
function updateRecentColors() {
    const container = document.getElementById('recentColors');
    container.innerHTML = '';
    
    recentColors.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch recent';
        swatch.style.background = color;
        swatch.addEventListener('click', () => changeColor(color));
        container.appendChild(swatch);
    });
}

// Outil texte
function toggleTextTool() {
    const textProperties = document.getElementById('textProperties');
    const isTextMode = currentTool === 'text';
    
    if (isTextMode) {
        currentTool = 'brush';
        textProperties.style.display = 'none';
    } else {
        currentTool = 'text';
        textProperties.style.display = 'block';
        canvas.style.cursor = 'text';
    }
}

// Ajouter du texte
function addText(x, y, text) {
    const fontSize = document.getElementById('fontSize').value || 24;
    const fontFamily = document.getElementById('fontFamily').value || 'Arial';
    
    ctx.font = `${fontSize}px ${fontFamily}`;
    ctx.fillStyle = currentColor;
    ctx.fillText(text, x, y);
    
    saveState();
}

// Gérer le clic pour le texte
canvas.addEventListener('click', function(e) {
    if (currentTool === 'text') {
        const pos = getMousePos(e);
        const text = prompt('Entrez votre texte:');
        if (text) {
            addText(pos.x, pos.y, text);
        }
    }
});

// Arrière-plan
function selectBackground(bgType) {
    // Logique pour différents types d'arrière-plan
    console.log('Type d\'arrière-plan sélectionné:', bgType);
}

function changeBackground(color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveState();
}

// Effacer le canvas
function clearCanvas() {
    if (confirm('Êtes-vous sûr de vouloir effacer tout le dessin ?')) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        saveState();
        
        showNotification('Canvas effacé !', 'success');
    }
}

// Historique (Undo/Redo)
function saveState() {
    historyStep++;
    if (historyStep < canvasHistory.length) {
        canvasHistory.length = historyStep;
    }
    canvasHistory.push(canvas.toDataURL());
}

function undoAction() {
    if (historyStep > 0) {
        historyStep--;
        restoreState();
        showNotification('Action annulée', 'info');
    }
}

function redoAction() {
    if (historyStep < canvasHistory.length - 1) {
        historyStep++;
        restoreState();
        showNotification('Action refaite', 'info');
    }
}

function restoreState() {
    const img = new Image();
    img.onload = function() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
    };
    img.src = canvasHistory[historyStep];
}

// Gestion du zoom
function zoomIn() {
    zoom = Math.min(zoom * 1.2, 5);
    updateZoom();
}

function zoomOut() {
    zoom = Math.max(zoom / 1.2, 0.1);
    updateZoom();
}

function resetZoom() {
    zoom = 1;
    panX = 0;
    panY = 0;
    updateZoom();
}

function updateZoom() {
    const workspace = document.getElementById('canvasWorkspace');
    canvas.style.transform = `scale(${zoom}) translate(${panX}px, ${panY}px)`;
    document.getElementById('zoomLevel').textContent = Math.round(zoom * 100) + '%';
}

// Taille du canvas
function changeCanvasSize() {
    const sizeSelect = document.getElementById('canvasSize');
    const customSize = document.getElementById('customSize');
    
    if (sizeSelect.value === 'custom') {
        customSize.style.display = 'flex';
    } else {
        customSize.style.display = 'none';
        const [width, height] = sizeSelect.value.split('x').map(Number);
        resizeCanvas(width, height);
    }
}

function applyCustomSize() {
    const width = parseInt(document.getElementById('customWidth').value);
    const height = parseInt(document.getElementById('customHeight').value);
    
    if (width && height && width > 0 && height > 0) {
        resizeCanvas(width, height);
        document.getElementById('customSize').style.display = 'none';
    }
}

function resizeCanvas(width, height) {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    canvas.width = width;
    canvas.height = height;
    
    // Fond blanc
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    // Restaurer le contenu
    ctx.putImageData(imageData, 0, 0);
    saveState();
}

// Exporter le canvas
function exportCanvas() {
    const link = document.createElement('a');
    link.download = 'sketra-creation.png';
    link.href = canvas.toDataURL();
    link.click();
    
    showNotification('Image exportée !', 'success');
}

// Sauvegarder le projet
function saveProject() {
    const projectData = {
        canvasData: canvas.toDataURL(),
        settings: {
            width: canvas.width,
            height: canvas.height,
            brushSize,
            currentColor,
            blendMode
        },
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('sketra-project', JSON.stringify(projectData));
    showNotification('Projet sauvegardé !', 'success');
}

// Navigation
function goHome() {
    if (confirm('Êtes-vous sûr de vouloir quitter ? Les modifications non sauvegardées seront perdues.')) {
        window.location.href = 'index.html';
    }
}

// Calques
function addLayer() {
    const newLayer = {
        id: layers.length,
        name: `Calque ${layers.length}`,
        visible: true,
        locked: false,
        data: null
    };
    
    layers.push(newLayer);
    updateLayersUI();
    showNotification('Nouveau calque ajouté !', 'success');
}

function updateLayersUI() {
    const container = document.getElementById('layersContainer');
    container.innerHTML = '';
    
    layers.forEach(layer => {
        const layerElement = createLayerElement(layer);
        container.appendChild(layerElement);
    });
}

function createLayerElement(layer) {
    const div = document.createElement('div');
    div.className = `layer-item ${layer.id === currentLayer ? 'active' : ''}`;
    div.innerHTML = `
        <div class="layer-preview"></div>
        <div class="layer-info">
            <span class="layer-name">${layer.name}</span>
            <div class="layer-controls">
                <button class="layer-btn" title="Visibilité">
                    <i class="fas fa-${layer.visible ? 'eye' : 'eye-slash'}"></i>
                </button>
                <button class="layer-btn" title="Verrouiller">
                    <i class="fas fa-${layer.locked ? 'lock' : 'lock-open'}"></i>
                </button>
            </div>
        </div>
    `;
    
    return div;
}

// Animation IA
function animateSketch() {
    document.getElementById('aiModal').style.display = 'flex';
}

function closeAiModal() {
    document.getElementById('aiModal').style.display = 'none';
}

function generateAnimation() {
    const style = document.querySelector('.animation-style-btn.active')?.dataset.style || 'smooth';
    const intensity = document.getElementById('animationIntensity').value;
    const duration = document.getElementById('animationDuration').value;
    
    // Simuler la génération d'animation IA
    showNotification('Génération de l\'animation en cours...', 'info');
    
    setTimeout(() => {
        showNotification('Animation générée avec succès !', 'success');
        closeAiModal();
        
        // Appliquer l'animation au canvas
        applyCanvasAnimation(style, intensity, duration);
    }, 3000);
}

function applyCanvasAnimation(style, intensity, duration) {
    const canvas = document.getElementById('drawingCanvas');
    
    switch (style) {
        case 'smooth':
            canvas.style.animation = `smoothAnimation ${duration}s ease-in-out infinite`;
            break;
        case 'bouncy':
            canvas.style.animation = `bouncyAnimation ${duration}s ease-in-out infinite`;
            break;
        case 'glitch':
            canvas.style.animation = `glitchAnimation ${duration}s steps(10) infinite`;
            break;
        case 'neon':
            canvas.style.animation = `neonAnimation ${duration}s ease-in-out infinite`;
            break;
    }
}

// Utilitaires UI
function setActiveButton(button, selector) {
    document.querySelectorAll(selector).forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
}

function updateSizeDisplay() {
    document.getElementById('sizeDisplay').textContent = brushSize + 'px';
}

function updateCursor() {
    const size = Math.min(brushSize, 50);
    canvas.style.cursor = currentTool === 'text' ? 'text' : 
                         currentTool === 'fill' ? 'crosshair' : 'crosshair';
}

function updateUI() {
    updateSizeDisplay();
    document.getElementById('thicknessDisplay').textContent = brushThickness + 'px';
    updateCursor();
    updateRecentColors();
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--bg-panel);
        color: var(--text-white);
        padding: 1rem 1.5rem;
        border-radius: 10px;
        border: 1px solid var(--primary-neon);
        box-shadow: var(--shadow-glow);
        z-index: 2000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-size: 0.9rem;
    `;
    
    // Icône selon le type
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span style="margin-left: 0.5rem;">${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Animation de bienvenue
function showWelcomeAnimation() {
    const tools = document.querySelectorAll('.tool-section');
    
    tools.forEach((tool, index) => {
        setTimeout(() => {
            tool.style.transform = 'translateY(0)';
            tool.style.opacity = '1';
        }, index * 200);
    });
    
    // Message de bienvenue
    setTimeout(() => {
        showNotification('Bienvenue dans Sketra Studio ! 🎨', 'success');
    }, 1000);
}

// Styles CSS pour les animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    @keyframes smoothAnimation {
        0%, 100% { transform: scale(1) rotate(0deg); }
        50% { transform: scale(1.05) rotate(2deg); }
    }
    
    @keyframes bouncyAnimation {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
    }
    
    @keyframes glitchAnimation {
        0%, 100% { transform: translateX(0); filter: hue-rotate(0deg); }
        20% { transform: translateX(-5px); filter: hue-rotate(90deg); }
        40% { transform: translateX(5px); filter: hue-rotate(180deg); }
        60% { transform: translateX(-3px); filter: hue-rotate(270deg); }
        80% { transform: translateX(3px); filter: hue-rotate(360deg); }
    }
    
    @keyframes neonAnimation {
        0%, 100% { 
            filter: drop-shadow(0 0 5px #00f5ff) brightness(1);
        }
        50% { 
            filter: drop-shadow(0 0 20px #00f5ff) drop-shadow(0 0 30px #ff0080) brightness(1.5);
        }
    }
    
    .tool-section {
        transform: translateY(30px);
        opacity: 0;
        transition: all 0.5s ease;
    }
`;
document.head.appendChild(animationStyles);

console.log('🎨 Sketra Studio initialisé avec succès ! 🚀');