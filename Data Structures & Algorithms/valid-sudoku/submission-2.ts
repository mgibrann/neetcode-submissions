class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
     isValidSudoku(board: string[][]): boolean {
      const rows = Array.from({ length: 9 }, () => new Set<string>())
      const cols = Array.from({ length: 9 }, () => new Set<string>())
      const groups =  new Set<string>()

      for (let r = 0; r < 9; r++) {
          for (let c = 0; c < 9; c++) {
          const value = board[r][c]
          const gr = Math.floor(r/3)
          const gc = Math.floor(c/3)
          const groupKey = `${gr},${gc},${value}`

          if(value === '.') continue;

          if(rows[r].has(value)) return false

          if(cols[c].has(value)) return false

          if(groups.has(groupKey)) return false

          rows[r].add(value);
          cols[c].add(value);
          groups.add(groupKey);
        }
      }

      return true
    }

}
