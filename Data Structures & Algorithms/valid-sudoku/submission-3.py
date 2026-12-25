class Solution:
    def isValidSudoku(self, board: List[List[str]]) -> bool:
        rows = [set() for _ in range(9)]
        cols = [set() for _ in range(9)]
        groups = set()

        for r in range(9):
            for c in range(9):
                value = board[r][c]

                if value == ".":
                    continue

                gr = r // 3
                gc = c // 3
                group_key = f"{gr},{gc},{value}"

                if value in rows[r]:
                    return False

                if value in cols[c]:
                    return False

                if group_key in groups:
                    return False

                rows[r].add(value)
                cols[c].add(value)
                groups.add(group_key)

        return True
        