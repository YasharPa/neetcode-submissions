class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let minutes = 0;
        let rottens = [];
        let fresh = 0;

        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                if (grid[i][j] === 2) {
                    rottens.push([i, j]);
                }
                if (grid[i][j] === 1) {
                    fresh++;
                }
            }
        }

        while (rottens.length > 0 && fresh > 0) {
            const size = rottens.length;

            for (let k = 0; k < size; k++) {
                const [x, y] = rottens.shift();

                if (grid[x][y + 1] === 1) {
                    grid[x][y + 1] = 2;
                    rottens.push([x, y + 1]);
                    fresh--;
                }
                if (grid[x][y - 1] === 1) {
                    grid[x][y - 1] = 2;
                    rottens.push([x, y - 1]);
                    fresh--;
                }
                if (x + 1 < grid.length && grid[x + 1][y] === 1) {
                    grid[x + 1][y] = 2;
                    rottens.push([x + 1, y]);
                    fresh--;
                }
                if (x - 1 >= 0 && grid[x - 1][y] === 1) {
                    grid[x - 1][y] = 2;
                    rottens.push([x - 1, y]);
                    fresh--;
                }
            }

            minutes++;
        }

        return fresh > 0 ? -1 : minutes;
    }
}