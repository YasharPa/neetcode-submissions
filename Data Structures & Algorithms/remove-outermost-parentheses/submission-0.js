class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    removeOuterParentheses(s) {
        let flag = false;
        let secondStack = [];
        let result = "";
     
        for(let i = 0; i < s.length; i++) {
            if(flag == false && s[i] === "(") {
                flag = true;
            } else if(flag == true  && s[i] === "(") {
                result = result.concat(s[i]);
                secondStack.push(s[i]);
            } else if (secondStack.length > 0 && s[i] === ")" ) {
                result = result.concat(s[i]);
                secondStack.pop();
            } else {
                flag = false; 
            }
        }
        return result;
    }
}
