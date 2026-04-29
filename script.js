let puzzle = [
    [5,3,'', '',7,'', '', '', ''],
    [6,'', '', 1,9,5, '', '', ''],
    ['',9,8, '', '', '', '',6,''],
    [8,'', '', '',6,'', '', '',3],
    [4,'', '', 8,'',3, '', '',1],
    [7,'', '', '',2,'', '', '',6],
    ['',6,'', '', '', '', 2,8,''],
    ['', '', '', 4,1,9, '', '',5],
    ['', '', '', '',8,'', '',7,9]
];

function createGrid() {
    const grid = document.getElementById("grid");
    grid.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            const cell = document.createElement("input");
            cell.type = "text";
            cell.maxLength = 1;

            if (puzzle[i][j] !== '') {
                cell.value = puzzle[i][j];
                cell.disabled = true;
            }

            if (i % 3 === 0) cell.classList.add("bold");
            if (j % 3 === 0) cell.classList.add("bold");

            grid.appendChild(cell);
        }
    }
}

function checkSolution() {
    const cells = document.querySelectorAll("input");

    cells.forEach(cell => cell.classList.remove("error"));

    let valid = true;

    cells.forEach(cell => {
        let val = cell.value;

        if (val === '' || val < 1 || val > 9) {
            cell.classList.add("error");
            valid = false;
        }
    });

    if (valid) {
        alert("✅ Looks good! (Basic check passed)");
    } else {
        alert("❌ Some cells are incorrect!");
    }
}

function resetGrid() {
    createGrid();
}

function generateSudoku() {
    location.reload(); // simple reload for new game
}

// Load game
createGrid();