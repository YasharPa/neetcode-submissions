class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    find132pattern(nums) {
    let minLeft = [];
    for(let i = 1; i < nums.length; i++){
        if(i === 1){
            minLeft[i] = nums[i - 1];
        } else if(nums[i -1] < minLeft[i - 1]) {
            minLeft[i] = nums[i - 1];
        }else {
            minLeft[i] = minLeft[i - 1];
        }
    }
    let stack = [];
    for (let j = nums.length - 1; j > 0; j--) {
        while (stack.length > 0 && stack[stack.length - 1] <= minLeft[j]) {
            stack.pop();
        }
        if ( stack[stack.length - 1] < nums[j]) {
            return true;
        }
        stack.push(nums[j]);
    }
    return false;
    }
}
