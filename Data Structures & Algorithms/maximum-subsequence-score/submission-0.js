class Heap {
    constructor(compare) {
        this.data = [];
        this.compare = compare;
    }

    size() { return this.data.length; }
    peek() { return this.data[0]; }

    push(val) {
        const d = this.data;
        d.push(val);
        let i = d.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (this.compare(d[i], d[p]) >= 0) break;
            [d[i], d[p]] = [d[p], d[i]];
            i = p;
        }
    }

    pop() {
        const d = this.data;
        if (d.length === 0) return undefined;
        const top = d[0];
        const last = d.pop();
        if (d.length > 0) {
            d[0] = last;
            let i = 0;
            while (true) {
                const l = 2 * i + 1, r = l + 1;
                let best = i;
                if (l < d.length && this.compare(d[l], d[best]) < 0) best = l;
                if (r < d.length && this.compare(d[r], d[best]) < 0) best = r;
                if (best === i) break;
                [d[i], d[best]] = [d[best], d[i]];
                i = best;
            }
        }
        return top;
    }
}

class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @param {number} k
     * @return {number}
     */


    maxScore(nums1, nums2, k) {
        let maxScore = 0;
        let sum = 0;
        let twoLists = [];
        let minheap = new Heap((a, b) => a - b);

        for(let i = 0; i < nums1.length; i++){
            twoLists.push([nums1[i], nums2[i]]);
        }
        twoLists = twoLists.sort((a,b)=> b[1] - a[1]);
        
        for(let i = 0; i < twoLists.length; i++){
            const power = twoLists[i][0];
            const multiplier = twoLists[i][1];

            // step 1: everyone enters
            minheap.push(power);
            sum += power;
            // step 2: too many? remove the weakest
            if(minheap.size() > k){
                sum -= minheap.pop();
            }

            // step 3: exactly k? check the score
            if(minheap.size() === k){
                maxScore = Math.max(maxScore, sum * multiplier);
            }
        }        
        return maxScore;
    }
}
