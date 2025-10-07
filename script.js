// script.js
const containerVisual = document.getElementById('container-visual');
const codeDisplay = document.getElementById('code-display');
const spacingSlider = document.getElementById('spacing');
const spacingValue = document.getElementById('spacing-value');
const methodButtons = document.querySelectorAll('.method-btn');
const layoutButtons = document.querySelectorAll('.layout-btn');
const gapGuide = document.getElementById('gap-guide');
const marginGuide = document.getElementById('margin-guide');

let currentMethod = 'gap';
let currentLayout = 'flex';
let currentSpacing = 20;

// Inicialização
function init() {
    updateSpacingDisplay();
    updateVisualization();
    updateCodeDisplay();
}

// Atualiza o valor exibido do slider
spacingSlider.addEventListener('input', function() {
    currentSpacing = parseInt(this.value);
    updateSpacingDisplay();
    updateVisualization();
    updateCodeDisplay();
});

// Configura botões de método
methodButtons.forEach(button => {
    button.addEventListener('click', function() {
        methodButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        currentMethod = this.id.replace('method-', '');
        updateVisualization();
        updateCodeDisplay();
    });
});

// Configura botões de layout
layoutButtons.forEach(button => {
    button.addEventListener('click', function() {
        layoutButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        currentLayout = this.id.replace('layout-', '');
        
        // Atualiza classe do container
        containerVisual.classList.remove('flex-layout', 'grid-layout');
        containerVisual.classList.add(currentLayout + '-layout');
        
        updateVisualization();
        updateCodeDisplay();
    });
});

function updateSpacingDisplay() {
    spacingValue.textContent = currentSpacing + 'px';
}

function updateVisualization() {
    // Reseta estilos
    containerVisual.style.gap = '';
    const items = document.querySelectorAll('.item');
    items.forEach(item => {
        item.style.margin = '';
    });
    
    // Aplica o método selecionado
    if (currentMethod === 'gap') {
        containerVisual.style.gap = currentSpacing + 'px';
        gapGuide.classList.add('active');
        marginGuide.classList.remove('active');
    } else if (currentMethod === 'margin') {
        items.forEach(item => {
            if (currentLayout === 'flex') {
                item.style.marginRight = currentSpacing + 'px';
            } else {
                item.style.margin = '0 ' + (currentSpacing / 2) + 'px';
            }
        });
        gapGuide.classList.remove('active');
        marginGuide.classList.add('active');
    } else if (currentMethod === 'both') {
        containerVisual.style.gap = currentSpacing + 'px';
        items.forEach(item => {
            item.style.margin = '10px';
        });
        gapGuide.classList.add('active');
        marginGuide.classList.add('active');
    }
    
    updateMeasurementGuides();
}

function updateMeasurementGuides() {
    // Atualiza guias visuais baseadas no método atual
    const items = document.querySelectorAll('.item');
    
    if (currentMethod === 'gap' && items.length > 1) {
        const rect1 = items[0].getBoundingClientRect();
        const rect2 = items[1].getBoundingClientRect();
        
        if (currentLayout === 'flex') {
            gapGuide.style.left = rect1.right + 'px';
            gapGuide.style.top = rect1.top + 'px';
            gapGuide.style.width = (rect2.left - rect1.right) + 'px';
            gapGuide.style.height = rect1.height + 'px';
        } else {
            // Para grid, mostra gap vertical também
        }
    }
}

function updateCodeDisplay() {
    let code = '';
    
    if (currentLayout === 'flex') {
        code += `.container {\n    display: flex;\n`;
    } else {
        code += `.container {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n`;
    }
    
    if (currentMethod === 'gap') {
        code += `    gap: ${currentSpacing}px;\n    /* Espaço ENTRE os itens */\n}`;
    } else if (currentMethod === 'margin') {
        code += `}\n\n.item {\n    margin: ${currentLayout === 'flex' ? `0 ${currentSpacing}px 0 0` : `${currentSpacing/2}px`};\n    /* Espaço AO REDOR de cada item */\n}`;
    } else {
        code += `    gap: ${currentSpacing}px;\n}\n\n.item {\n    margin: 10px;\n    /* Usando ambas as propriedades */\n}`;
    }
    
    codeDisplay.textContent = code;
}

// Inicializa a aplicação
init();