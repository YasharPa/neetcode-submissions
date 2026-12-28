class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    longestOnes(nums, k) {

        let maxOnes = 0;
        let counter = 0;
        let left = 0;
        let right = 0;
        
        while(right < nums.length) {
            while(nums[right] === 1){
                counter++;
                right++;
            }
            
            while(nums[right] === 0 && k > 0){
                counter++;
                right++;
                k--;
            }
            
            if(counter > maxOnes) {
                maxOnes = counter;
            }
            while(nums[right] === 0 && k === 0 && nums[left] === 1){
                counter--;
                left++;
            }

            if(nums[right] === 0 && k === 0){
                counter--
                left++;
                k++;
            }


        }
        return maxOnes;
    }
}
