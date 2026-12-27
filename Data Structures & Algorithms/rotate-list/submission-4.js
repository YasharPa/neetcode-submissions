/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */
class Solution {
    /**
     * @param {ListNode} head
     * @param {number} k
     * @return {ListNode}
     */
    rotateRight(head, k) {
        
        if( head == null || head.next == null) return head;
        let lastTail = head;
        let tail = head;
        let length = 1;
        let temp = head;
        
        while(temp.next != null){
            length++;
            temp = temp.next;
        }
        
        length = length < k ? k % length : k;
        
        for(let i = 0; i < length; i++){
            while(tail.next.next != null){
                tail = tail.next;
            }
            lastTail = tail;    
            tail = tail.next;
   
            tail.next = head;
            lastTail.next = null;
            head = tail;
        }
        return head;
    }
}
