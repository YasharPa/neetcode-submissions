class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    pivotIndex(nums) {

        let leftSum = 0;
        let total = 0;
        for (let num of nums) {
            total += num;
        }
        for(let i = 0; i < nums.length; i++) {
            if(leftSum == total - leftSum - nums[i]){
                return i;
            }
            leftSum += nums[i];

        }

        return -1;
    }
}
