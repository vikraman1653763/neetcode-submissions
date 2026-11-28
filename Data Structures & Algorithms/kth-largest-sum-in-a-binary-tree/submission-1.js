/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthLargestLevelSum(root, k) {
        let res = [];
        let queue = [root];
        let head = 0
        while (head<queue.length ) {
            let size = queue.length - head;
            let sum = 0
            for (let i = 0; i < size; i++) {
                let node = queue[head++];
                sum+=node.val
                if(i === size-1){
                    res.push(sum)
                    sum=0
                }
                
                if(node.left) queue.push(node.left)
                if(node.right) queue.push(node.right)

            }
        }
        if(res.length<k) return -1
        res.sort((a,b)=>b-a)
        return res[k-1]
    }
}
