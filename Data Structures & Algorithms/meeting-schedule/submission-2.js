/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @return {boolean}
     */
    canAttendMeetings(intervals) {
        const SortedIntervals = intervals.sort((a, b) => a.start - b.start); 

        for(let i = 0; i < SortedIntervals.length - 1; i++){
            if(SortedIntervals[i].end > SortedIntervals[i+1].start){
                return false;
            }
        }

        return true;

    }
}
