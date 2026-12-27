class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    numberOfSubarrays(nums, k) {
        let result = 0;
        let oddCounter = 0;
        
        let windowStart = 0;

        for (let windowEnd = 0; windowEnd < nums.length; windowEnd++) {
            if(nums[windowEnd] % 2 === 1){
                oddCounter++;        
            }
            while(oddCounter > k) {
                if(nums[windowStart] % 2 === 1){
                    oddCounter--;
                }
                windowStart++;
            }
            if (oddCounter == k) {
                let evenCounter = 0;
                let p = windowStart;
                while(nums[p] % 2 === 0){
                    evenCounter++;
                    p++;
                }
                    result += evenCounter + 1;
            }
        }

        return result
    }
}
