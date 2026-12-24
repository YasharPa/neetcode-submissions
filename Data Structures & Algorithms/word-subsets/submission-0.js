class Solution {
    /**
     * @param {string[]} words1
     * @param {string[]} words2
     * @return {string[]}
     */
    wordSubsets(words1, words2) {
        const count2 = new Array(26).fill(0);
        for (let w of words2) {
            const countW = new Array(26).fill(0);
            for (let c of w) {
                countW[c.charCodeAt(0) - 97]++;
            }
            for (let i = 0; i < 26; i++) {
                count2[i] = Math.max(count2[i], countW[i]);
            }
        }

        const res = [];
        for (let w of words1) {
            const countW = new Array(26).fill(0);
            for (let c of w) {
                countW[c.charCodeAt(0) - 97]++;
            }

            let flag = true;
            for (let i = 0; i < 26; i++) {
                if (countW[i] < count2[i]) {
                    flag = false;
                    break;
                }
            }

            if (flag) res.push(w);
        }

        return res;
    }
}