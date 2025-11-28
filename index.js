const container = document.getElementById("container");
const btn = document.getElementById("btn");

btn.onclick = () => {
    let size = prompt("Enter grid size (e.g., 16 for 16x16):");

    if (size > 100) {
        alert("Maximum size is 100.");
        return;
    }

     //emove old grid
    const oldGrid = document.getElementById("grid");
        if (oldGrid) oldGrid.remove();

    // Create new grid wrapper
    const grid = document.createElement("div");
    grid.id = "grid";
    container.appendChild(grid);

    // Create squares
    grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    let total = size * size;
    for (let i = 0; i < total; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        // hover color
    cell.addEventListener("mouseover", () => {
    cell.style.backgroundColor = getRandomColor();
});
    function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}


      


        grid.appendChild(cell);
    }
};


