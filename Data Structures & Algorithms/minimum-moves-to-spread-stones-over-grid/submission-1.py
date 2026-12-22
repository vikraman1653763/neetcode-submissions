
class Solution:
    def minimumMoves(self, grid: list[list[int]]) -> int:
        empty = []
        extra = []

        # 1. Collect empty cells and surplus stones
        for i in range(3):
            for j in range(3):
                if grid[i][j] == 0:
                    empty.append((i, j))
                elif grid[i][j] > 1:
                    for _ in range(grid[i][j] - 1):
                        extra.append((i, j))

        # 2. Manhattan distance
        def distance(a, b):
            return abs(a[0] - b[0]) + abs(a[1] - b[1])

        visited = [False] * len(extra)
        min_moves = float('inf')

        # 3. Backtracking
        def dfs(index, moves):
            nonlocal min_moves

            # All empty cells filled
            if index == len(empty):
                min_moves = min(min_moves, moves)
                return

            # Try every available extra stone
            for i in range(len(extra)):
                if visited[i]:
                    continue

                cost = distance(empty[index], extra[i])

                visited[i] = True

                dfs(index + 1, moves + cost)

                # Backtrack
                visited[i] = False

        dfs(0, 0)

        return min_moves
