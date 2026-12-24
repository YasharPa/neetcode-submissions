class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLastWord(s) {
        let splited = s.trim().split(" ");
        return splited[splited.length -1].length;



    }
}
