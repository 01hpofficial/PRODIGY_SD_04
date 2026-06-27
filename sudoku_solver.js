// Sudoku Solver using Backtracking

function printGrid(grid) {
    for (let r = 0; r < 9; r++) {
        let rowStr = "";
        for (let d = 0; d < 9; d++) {
            rowStr += grid[r][d] === 0 ? "." : grid[r][d];
            rowStr += " ";
            if ((d + 1) % 3 === 0 && d !== 8) {
                rowStr += "| ";
            }
        }
        console.log(rowStr);
        if ((r + 1) % 3 === 0 && r !== 8) {
            console.log("---------------------");
        }
    }
    console.log();
}

function isSafe(grid, row, col, num) {
    // Check if we find the same num in the similar row
    for (let x = 0; x < 9; x++) {
        if (grid[row][x] === num) {
            return false;
        }
    }

    // Check if we find the same num in the similar column
    for (let x = 0; x < 9; x++) {
        if (grid[x][col] === num) {
            return false;
        }
    }

    // Check if we find the same num in the particular 3x3 matrix
    let startRow = row - (row % 3);
    let startCol = col - (col % 3);

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (grid[i + startRow][j + startCol] === num) {
                return false;
            }
        }
    }

    return true;
}

function solveSudoku(grid) {
    let row = -1;
    let col = -1;
    let isEmpty = true;

    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            if (grid[i][j] === 0) {
                row = i;
                col = j;
                isEmpty = false;
                break;
            }
        }
        if (!isEmpty) {
            break;
        }
    }

    // No empty space left
    if (isEmpty) {
        return true;
    }

    // Else for each-row backtrack
    for (let num = 1; num <= 9; num++) {
        if (isSafe(grid, row, col, num)) {
            grid[row][col] = num;
            if (solveSudoku(grid)) {
                return true;
            }
            // Backtrack
            grid[row][col] = 0;
        }
    }
    return false;
}

// 0 means unassigned cells (blanks)
let grid = [
    [3, 0, 6, 5, 0, 8, 4, 0, 0],
    [5, 2, 0, 0, 0, 0, 0, 0, 0],
    [0, 8, 7, 0, 0, 0, 0, 3, 1],
    [0, 0, 3, 0, 1, 0, 0, 8, 0],
    [9, 0, 0, 8, 6, 3, 0, 0, 5],
    [0, 5, 0, 0, 9, 0, 6, 0, 0],
    [1, 3, 0, 0, 0, 0, 2, 5, 0],
    [0, 0, 0, 0, 0, 0, 0, 7, 4],
    [0, 0, 5, 2, 0, 6, 3, 0, 0]
];

console.log("Unsolved Sudoku Grid:");
printGrid(grid);

if (solveSudoku(grid)) {
    console.log("Solved Sudoku Grid:");
    printGrid(grid);
} else {
    console.log("No solution exists");
}
