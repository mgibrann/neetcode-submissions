class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
      const formatedString = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()
        for(let i=0; i < formatedString.length / 2; i++){
            const charLeft = formatedString[i]
            const charRight = formatedString[formatedString.length - 1 - i]

            if(charLeft !== charRight) return false
        }

        return true
    }
}
