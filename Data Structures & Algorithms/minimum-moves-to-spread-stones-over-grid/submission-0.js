class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    minimumMoves(grid) {
        let empty = [];
    let extra = [];

    // 1. Collect empty cells and surplus stones
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (grid[i][j] === 0) {
                empty.push([i, j]);
            } else if (grid[i][j] > 1) {
                for (let k = 1; k < grid[i][j]; k++) {
                    extra.push([i, j]);
                }
            }
        }
    }

    // 2. Manhattan distance
    const distance = (a, b) => {
        return Math.abs(a[0] - b[0]) +
               Math.abs(a[1] - b[1]);
    };

    let minMoves = Infinity;
    let visited = new Array(extra.length).fill(false);

    // 3. Backtracking
    const dfs = (index, moves) => {

        // All empty cells have received a stone
        if (index === empty.length) {
            minMoves = Math.min(minMoves, moves);
            return;
        }

        // Try every available extra stone
        for (let i = 0; i < extra.length; i++) {

            if (visited[i]) continue;

            let cost = distance(empty[index], extra[i]);

            visited[i] = true;

            dfs(index + 1, moves + cost);

            // Backtrack
            visited[i] = false;
        }
    };

    dfs(0, 0);

    return minMoves;
    }
}
