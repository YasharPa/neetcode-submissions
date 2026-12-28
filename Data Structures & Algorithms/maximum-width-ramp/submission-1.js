class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxWidthRamp(nums) {

        let rightMax = new Array(nums.length);
        rightMax[nums.length - 1] = nums[nums.length - 1];
        for(let i = nums.length - 2; i >=0; i--){
            rightMax[i] = Math.max(nums[i], rightMax[i + 1]);
        }

        let left = 0;
        let res = 0;
        for(let right = 0; right < nums.length; right++){
            while(nums[left] > rightMax[right]){
                left++;
            }
            res = Math.max(res, right - left);

        } 
        return res;       
    }
}
