class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {boolean}
     */
    checkAlmostEquivalent(word1, word2) {
        let map1 = new Map();
        let map2 = new Map();
        for(let letter of word1) {
                map1.set(letter, (map1.get(letter) || 0) + 1);
        }
        
        for (let letter of word2) {
            map2.set(letter, (map2.get(letter) || 0) + 1);
        }

        for(let letter of word1 + word2) {
            let count1 = map1.get(letter) || 0;
            let count2 = map2.get(letter) || 0;
            if(Math.abs(count1 - count2) > 3){
                return false;
            }
        }

        return true;
    }
}
