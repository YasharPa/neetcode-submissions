class MaxHeap {
    constructor() {
        this.heap = []; // [dist, point]
    }

    size() {
        return this.heap.length;
    }

    push(item) {
        this.heap.push(item);
        this.bubbleUp(this.heap.length - 1);
    }

    pop() {
        if (this.heap.length === 0) return null;
        const max = this.heap[0];
        const last = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.bubbleDown(0);
        }
        return max;
    }

    bubbleUp(i) {
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.heap[parent][0] >= this.heap[i][0]) break;
            this.swap(i, parent);
            i = parent;
        }
    }

    bubbleDown(i) {
        const n = this.heap.length;
        while (true) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let largest = i;

            if (left < n && this.heap[left][0] > this.heap[largest][0]) {
                largest = left;
            }
            if (right < n && this.heap[right][0] > this.heap[largest][0]) {
                largest = right;
            }
            if (largest === i) break;

            this.swap(i, largest);
            i = largest;
        }
    }

    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
}

class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        const maxHeap = new MaxHeap();

        for (const point of points) {
            maxHeap.push([this.calcDist(point), point]);
            if (maxHeap.size() > k) {
                maxHeap.pop();
            }
        }

        return maxHeap.heap.map(([dist, point]) => point);
    }

    calcDist([x, y]) {
        return x * x + y * y;
    }
}