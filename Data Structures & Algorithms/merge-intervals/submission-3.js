class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        
        
        intervals.sort((a,b) => a[0] - b[0]);
        let result = [intervals[0]];

        if(intervals.length == 1) return intervals;
        
        for(let i = 1; i <intervals.length; i++) {
            let lastMerge = result[result.length -1];
            
            if(lastMerge[0] === intervals[i][0]){
                result.pop();
                let temp = [intervals[i][0], Math.max(lastMerge[1], intervals[i][1])];
                result.push(temp);
            }else if(intervals[i][0] <= lastMerge[1]){
                result.pop();
                result.push([lastMerge[0],Math.max(lastMerge[1], intervals[i][1])]);
            }else{
                result.push(intervals[i]);
            }



        }
        return result;
    }
}
