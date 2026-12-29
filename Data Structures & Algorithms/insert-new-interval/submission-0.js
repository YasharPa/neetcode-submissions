class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        // intervals.push(newInterval);
        // intervals.sort((a,b) => {a - b});
        let stack = [newInterval];
        let newItem;
        for(let i = 0; i < intervals.length; i++){
            if(stack[stack.length - 1][1] === intervals[i][0]){
                newItem = [stack[stack.length - 1][0], intervals[i][1]];
                stack.pop();
                stack.push(newItem);
            } else if(stack[stack.length - 1][0] > intervals[i][1]) {
                newItem= stack.pop();
                stack.push(intervals[i]);
                stack.push(newItem)
            }else if(stack[stack.length -1][1] > intervals[i][0]){
                newItem = stack.pop();
                stack.push([Math.min(newItem[0], intervals[i][0]), Math.max(intervals[i][1], newInterval[1])]);
            }else{
                stack.push(intervals[i]);
            }
        }
        return stack;
    }   
}
