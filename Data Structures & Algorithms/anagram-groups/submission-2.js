class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = new Map();
        let result = [];
        for(let i = 0; i < strs.length; i++) {
            if(map.has(this.getKey(strs[i]))){
                map.get(this.getKey(strs[i])).push(strs[i]);
            }else{
                map.set(this.getKey(strs[i]), [strs[i]]);
            }
        }
        
        return [...map.values()];
    }
    getKey(word) {
        let count = new Array(26).fill(0);
        for (const char of word) {
            const index = char.charCodeAt(0) - 'a'.charCodeAt(0); 
            count[index]++;
        }
        return count.join(",");
    }
    
}

