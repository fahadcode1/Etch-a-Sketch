function createGrid(size) {
    const gridContainer = document.getElementById('gridContainer');
    
    // Clear existing grid
    gridContainer.innerHTML = '';
    
    // Set grid template
    gridContainer.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    gridContainer.style.gridTemplateRows = `repeat(${size}, 1fr)`;
    
    // Create grid items
    for (let i = 0; i < size * size; i++) {
        const gridItem = document.createElement('div');
        gridItem.className = 'grid-item';
        gridContainer.appendChild(gridItem);
    }
}

function changeGridSize() {
    let newSize = prompt('Enter grid size (e.g., 80, 90, 100):');
    
    if (newSize === null) return; 
    newSize = parseInt(newSize);
    
    if (isNaN(newSize) || newSize < 1) {
        alert('Please enter a valid number.');
        return;
    }
    
    if (newSize > 100) {
        alert('Maximum size is 100.');
        return;
    }
    
    createGrid(newSize);
}

document.getElementById('gridSizeBtn').addEventListener('click', changeGridSize);


createGrid(16);